import { Router } from 'express'
import { query } from '../db/pool.js'
import { mapProduct } from '../utils/money.js'

const router = Router()

const productSelect = `
  SELECT p.*,
    b.name AS brand_name, b.slug AS brand_slug,
    c.name AS category_name, c.slug AS category_slug, c.live_code AS category_live_code,
    s.name AS seller_name, s.slug AS seller_slug,
    (
      SELECT v.id FROM product_variants v
      WHERE v.product_id = p.id
      ORDER BY v.id
      LIMIT 1
    ) AS default_variant_id
  FROM products p
  JOIN brands b ON b.id = p.brand_id
  JOIN categories c ON c.id = p.category_id
  LEFT JOIN sellers s ON s.id = p.seller_id
`

const COLLECTION_KEYWORDS = {
  firsatlar: ['indirim', 'fırsat', 'kampanya'],
  moda: ['kazak', 'tişört', 'jean', 'ceket', 'pantolon', 'gömlek'],
  elektronik: ['telefon', 'kulaklık', 'laptop', 'tablet', 'tv'],
  supermarket: ['deterjan', 'yağ', 'çay', 'süt', 'temizlik'],
  'ev-yasam': ['mutfak', 'yevmi', 'dekor', 'süpürge'],
}

function buildProductQuery(q) {
  const where = []
  const params = []
  const add = (sql, value) => {
    params.push(value)
    where.push(sql.replace('?', `$${params.length}`))
  }

  if (q.q) {
    params.push(`%${q.q}%`)
    const i = params.length
    where.push(`(p.name ILIKE $${i} OR p.description ILIKE $${i} OR b.name ILIKE $${i})`)
  }
  if (q.collection) {
    const keywords = COLLECTION_KEYWORDS[String(q.collection)] || [String(q.collection).replace(/-/g, ' ')]
    const parts = keywords.map((term) => {
      params.push(`%${term}%`)
      const i = params.length
      return `(p.name ILIKE $${i} OR p.description ILIKE $${i} OR b.name ILIKE $${i})`
    })
    where.push(`(${parts.join(' OR ')})`)
  }
  if (q.category) {
    params.push(q.category)
    const i = params.length
    where.push(`(c.slug = $${i} OR c.live_code = $${i} OR c.id IN (
      SELECT id FROM categories WHERE parent_id = (
        SELECT id FROM categories WHERE slug = $${i} OR live_code = $${i} LIMIT 1
      )
    ))`)
  }
  if (q.brand) {
    const brands = String(q.brand).split(',').filter(Boolean)
    if (brands.length) {
      const idxs = brands.map((b) => {
        params.push(b)
        return `$${params.length}`
      })
      where.push(`b.slug IN (${idxs.join(',')})`)
    }
  }
  if (q.seller) {
    add('s.slug = ?', q.seller)
  }
  if (q.deal === '1' || q.deal === 'true') {
    where.push('p.is_deal = 1')
  }
  if (q.minPrice) add('p.price_kurus >= ?', Number(q.minPrice))
  if (q.maxPrice) add('p.price_kurus <= ?', Number(q.maxPrice))
  if (q.color) {
    params.push(`%${String(q.color).replace(/-/g, ' ')}%`)
    where.push(`EXISTS (
      SELECT 1 FROM product_variants v
      WHERE v.product_id = p.id AND v.stock > 0 AND lower(v.color) LIKE $${params.length}
    )`)
  }
  if (q.size) {
    params.push(String(q.size).replace(/-/g, ' '))
    params.push(String(q.size))
    where.push(`EXISTS (
      SELECT 1 FROM product_variants v
      WHERE v.product_id = p.id AND v.stock > 0 AND (
        lower(v.size) = lower($${params.length - 1})
        OR lower(replace(v.size, ' ', '-')) = lower($${params.length})
      )
    )`)
  }
  if (q.gender) {
    add('p.gender = ?', String(q.gender))
  }

  let orderBy = 'p.review_count DESC'
  switch (q.sort) {
    case 'price_asc':
      orderBy = 'p.price_kurus ASC'
      break
    case 'price_desc':
      orderBy = 'p.price_kurus DESC'
      break
    case 'rating':
      orderBy = 'p.rating DESC'
      break
    case 'newest':
      orderBy = 'p.is_new DESC, p.id DESC'
      break
    default:
      orderBy = 'p.review_count DESC'
  }

  return {
    whereSql: where.length ? `WHERE ${where.join(' AND ')}` : '',
    params,
    orderBy,
  }
}

router.get('/products', async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const pageSize = Math.min(48, Math.max(1, Number(req.query.pageSize) || 24))
    const offset = (page - 1) * pageSize
    const { whereSql, params, orderBy } = buildProductQuery(req.query)

    const countSql = `SELECT COUNT(*)::int AS c FROM products p
      JOIN brands b ON b.id = p.brand_id
      JOIN categories c ON c.id = p.category_id
      LEFT JOIN sellers s ON s.id = p.seller_id
      ${whereSql}`
    const total = (await query(countSql, params)).rows[0].c

    const listParams = [...params, pageSize, offset]
    const rows = (
      await query(
        `${productSelect} ${whereSql} ORDER BY ${orderBy} LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
        listParams
      )
    ).rows

    res.json({
      items: rows.map(mapProduct),
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize) || 1,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/products/:slug', async (req, res) => {
  try {
    const { rows } = await query(`${productSelect} WHERE p.slug = $1 OR p.sku = $1`, [req.params.slug])
    const product = mapProduct(rows[0])
    if (!product) return res.status(404).json({ error: 'Ürün bulunamadı.' })

    const variants = (
      await query(
        `SELECT id, color, size, stock FROM product_variants WHERE product_id = $1 ORDER BY id`,
        [product.id]
      )
    ).rows

    const images = (
      await query(
        `SELECT url, sort_order AS "sortOrder" FROM product_images WHERE product_id = $1 ORDER BY sort_order, id`,
        [product.id]
      )
    ).rows

    const colors = [...new Set(variants.map((v) => v.color))]
    const sizes = [...new Set(variants.map((v) => v.size))]

    res.json({
      ...product,
      variants,
      images: images.length ? images : [{ url: product.imageUrl, sortOrder: 0 }],
      colors,
      sizes,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/categories', async (_req, res) => {
  try {
    const { rows } = await query(
      `SELECT id, slug, name, live_code AS "liveCode", parent_id AS "parentId", sort_order AS "sortOrder"
       FROM categories ORDER BY sort_order, id`
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/brands', async (_req, res) => {
  try {
    const { rows } = await query('SELECT id, slug, name FROM brands ORDER BY name')
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/sellers', async (_req, res) => {
  try {
    const { rows } = await query('SELECT id, slug, name FROM sellers ORDER BY name')
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/facets', async (req, res) => {
  try {
    const { whereSql, params } = buildProductQuery(req.query)
    const joins = `FROM products p
      JOIN brands b ON b.id = p.brand_id
      JOIN categories c ON c.id = p.category_id
      LEFT JOIN sellers s ON s.id = p.seller_id
      ${whereSql}`

    const brands = (
      await query(
        `SELECT b.slug, b.name, COUNT(*)::int AS count ${joins} GROUP BY b.slug, b.name ORDER BY count DESC LIMIT 40`,
        params
      )
    ).rows

    const sellerWhere = whereSql
      ? `${whereSql} AND s.id IS NOT NULL`
      : 'WHERE s.id IS NOT NULL'
    const sellers = (
      await query(
        `SELECT s.slug, s.name, COUNT(*)::int AS count
         FROM products p
         JOIN brands b ON b.id = p.brand_id
         JOIN categories c ON c.id = p.category_id
         JOIN sellers s ON s.id = p.seller_id
         ${sellerWhere}
         GROUP BY s.slug, s.name ORDER BY count DESC LIMIT 40`,
        params
      )
    ).rows

    const variantBase = `FROM products p
      JOIN brands b ON b.id = p.brand_id
      JOIN categories c ON c.id = p.category_id
      LEFT JOIN sellers s ON s.id = p.seller_id
      JOIN product_variants v ON v.product_id = p.id AND v.stock > 0
      ${whereSql}`

    const colors = (
      await query(
        `SELECT v.color AS name, COUNT(DISTINCT p.id)::int AS count
         ${variantBase}
         GROUP BY v.color ORDER BY count DESC LIMIT 30`,
        params
      )
    ).rows

    const sizes = (
      await query(
        `SELECT v.size AS name, COUNT(DISTINCT p.id)::int AS count
         ${variantBase}
         GROUP BY v.size ORDER BY count DESC LIMIT 20`,
        params
      )
    ).rows

    const genderWhere = whereSql
      ? `${whereSql} AND p.gender IS NOT NULL`
      : 'WHERE p.gender IS NOT NULL'
    const genders = (
      await query(
        `SELECT p.gender AS name, COUNT(*)::int AS count
         FROM products p
         JOIN brands b ON b.id = p.brand_id
         JOIN categories c ON c.id = p.category_id
         LEFT JOIN sellers s ON s.id = p.seller_id
         ${genderWhere}
         GROUP BY p.gender ORDER BY count DESC`,
        params
      )
    ).rows

    res.json({ brands, sellers, colors, sizes, genders })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
