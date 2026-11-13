/**
 * Ingest scraped checkpoint JSON files into Postgres.
 * Expects files in server/data/checkpoints/*.json
 * Shape: [{ sku, slug, name, brand, categorySlug, seller, priceKurus, compareAtKurus, imageUrl, description, gender, isDeal, colors[], sizes[] }]
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool, query } from '../src/db/pool.js'
import { migrate } from '../src/db/schema.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dir = path.join(__dirname, '../data/checkpoints')

const FALLBACK_IMAGE =
  'https://img.pzrmcdn.com/mnresize/452/448/asset/8682105924829/images/burattislimfitantipillingtylenmeyapmayanbatoyakaklkardonlupolarerkekpolar5906001-10cbc7d9f-6054-4b01-98c1-e23561be2538.jpg'

function resolveImageUrl(url) {
  if (!url || /cdn\.pazarama\.com.*logo\.jpg/i.test(url) || /placeholder/i.test(url)) {
    return FALLBACK_IMAGE
  }
  return url
}

function slugify(text) {
  return String(text || 'urun')
    .toLowerCase()
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ı', 'i')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function ensureBrand(slug, name) {
  const existing = await query('SELECT id FROM brands WHERE slug = $1', [slug])
  if (existing.rows[0]) return existing.rows[0].id
  const { rows } = await query(
    'INSERT INTO brands (slug, name) VALUES ($1, $2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name RETURNING id',
    [slug, name || slug]
  )
  return rows[0].id
}

async function ensureSeller(slug, name) {
  const existing = await query('SELECT id FROM sellers WHERE slug = $1', [slug])
  if (existing.rows[0]) return existing.rows[0].id
  const { rows } = await query(
    'INSERT INTO sellers (slug, name) VALUES ($1, $2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name RETURNING id',
    [slug, name || slug]
  )
  return rows[0].id
}

async function ensureCategory(slug, name) {
  const existing = await query('SELECT id FROM categories WHERE slug = $1', [slug])
  if (existing.rows[0]) return existing.rows[0].id
  const { rows } = await query(
    'INSERT INTO categories (slug, name, sort_order) VALUES ($1, $2, 100) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name RETURNING id',
    [slug, name || slug]
  )
  return rows[0].id
}

async function upsertProduct(p) {
  const sku = String(p.sku)
  const slug = p.slug || `${slugify(p.name)}-${sku.toLowerCase()}-p-${sku.toLowerCase()}`
  const brandId = await ensureBrand(slugify(p.brand || 'pazarama'), p.brand || 'Pazarama')
  const sellerId = await ensureSeller(slugify(p.seller || 'pazarama'), p.seller || 'Pazarama')
  const categoryId = await ensureCategory(p.categorySlug || 'moda', p.categoryName || p.categorySlug || 'Moda')

  const { rows } = await query(
    `INSERT INTO products (
      sku, slug, name, brand_id, category_id, seller_id, description,
      price_kurus, compare_at_kurus, rating, review_count, gender, is_new, is_deal, image_url
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
    ON CONFLICT (sku) DO UPDATE SET
      name = EXCLUDED.name,
      price_kurus = EXCLUDED.price_kurus,
      compare_at_kurus = EXCLUDED.compare_at_kurus,
      image_url = EXCLUDED.image_url,
      is_deal = EXCLUDED.is_deal
    RETURNING id`,
    [
      sku,
      slug,
      p.name,
      brandId,
      categoryId,
      sellerId,
      p.description || p.name,
      Number(p.priceKurus) || 0,
      p.compareAtKurus || null,
      p.rating || 4.2,
      p.reviewCount || 10,
      p.gender || null,
      p.isNew ? 1 : 0,
      p.isDeal ? 1 : 0,
      resolveImageUrl(p.imageUrl),
    ]
  )
  const productId = rows[0].id

  const colors = [...new Set((p.colors || ['Siyah']).filter(Boolean))]
  const sizes = [...new Set((p.sizes || ['Tek Ebat']).filter(Boolean))]
  for (const color of colors) {
    for (const size of sizes) {
      await query(
        `INSERT INTO product_variants (product_id, color, size, stock)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (product_id, color, size) DO NOTHING`,
        [productId, color, size, p.stock || 10]
      )
    }
  }
  await query(`DELETE FROM product_images WHERE product_id = $1`, [productId])
  await query(`INSERT INTO product_images (product_id, url, sort_order) VALUES ($1, $2, 0)`, [
    productId,
    resolveImageUrl(p.imageUrl),
  ])
}

async function main() {
  await migrate()
  if (!fs.existsSync(dir)) {
    console.log('No checkpoints dir:', dir)
    await pool.end()
    return
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
  let n = 0
  for (const file of files) {
    const rows = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'))
    for (const row of rows) {
      if (!row.sku || !row.name) continue
      await upsertProduct(row)
      n += 1
    }
    console.log('ingested', file, rows.length)
  }
  const total = (await query('SELECT COUNT(*)::int AS c FROM products')).rows[0].c
  console.log(`Done. Upserted ${n} rows. Products in DB: ${total}`)
  await pool.end()
}

main().catch(async (e) => {
  console.error(e)
  await pool.end()
  process.exit(1)
})
