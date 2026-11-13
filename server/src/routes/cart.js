import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { query } from '../db/pool.js'
import { optionalAuth } from '../middleware/auth.js'
import { formatTry, mapProduct } from '../utils/money.js'

const router = Router()

async function getOrCreateCart(req, res) {
  if (req.user) {
    let { rows } = await query('SELECT * FROM carts WHERE user_id = $1', [req.user.id])
    if (!rows[0]) {
      ;({ rows } = await query(
        'INSERT INTO carts (user_id) VALUES ($1) RETURNING *',
        [req.user.id]
      ))
    }
    return rows[0]
  }

  let guestToken = req.headers['x-guest-token'] || req.cookies?.guest_token
  if (!guestToken) {
    guestToken = randomUUID()
    res.setHeader('X-Guest-Token', guestToken)
  }
  let { rows } = await query('SELECT * FROM carts WHERE guest_token = $1', [guestToken])
  if (!rows[0]) {
    ;({ rows } = await query(
      'INSERT INTO carts (guest_token) VALUES ($1) RETURNING *',
      [guestToken]
    ))
  }
  return { ...rows[0], guestToken }
}

async function cartPayload(cartId) {
  const { rows } = await query(
    `SELECT ci.id, ci.quantity, ci.variant_id AS "variantId",
            v.color, v.size, v.stock,
            p.id, p.sku, p.slug, p.name, p.brand_id, p.category_id, p.seller_id,
            p.description, p.price_kurus, p.compare_at_kurus, p.rating, p.review_count,
            p.gender, p.is_new, p.is_deal, p.image_url,
            b.name AS brand_name, b.slug AS brand_slug,
            c.name AS category_name, c.slug AS category_slug,
            s.name AS seller_name, s.slug AS seller_slug
     FROM cart_items ci
     JOIN product_variants v ON v.id = ci.variant_id
     JOIN products p ON p.id = v.product_id
     JOIN brands b ON b.id = p.brand_id
     JOIN categories c ON c.id = p.category_id
     LEFT JOIN sellers s ON s.id = p.seller_id
     WHERE ci.cart_id = $1`,
    [cartId]
  )

  const items = rows.map((row) => {
    const product = mapProduct(row)
    return {
      id: row.id,
      variantId: row.variantId,
      quantity: row.quantity,
      color: row.color,
      size: row.size,
      stock: row.stock,
      lineTotalKurus: product.priceKurus * row.quantity,
      lineTotalLabel: formatTry(product.priceKurus * row.quantity),
      product,
    }
  })

  const subtotalKurus = items.reduce((sum, i) => sum + i.lineTotalKurus, 0)
  return {
    items,
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotalKurus,
    subtotalLabel: formatTry(subtotalKurus),
  }
}

router.use(optionalAuth)

router.get('/', async (req, res) => {
  try {
    const cart = await getOrCreateCart(req, res)
    const payload = await cartPayload(cart.id)
    if (cart.guestToken) payload.guestToken = cart.guestToken
    res.json(payload)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.post('/items', async (req, res) => {
  try {
    const cart = await getOrCreateCart(req, res)
    const { variantId, quantity = 1 } = req.body || {}
    const { rows: variants } = await query('SELECT * FROM product_variants WHERE id = $1', [variantId])
    const variant = variants[0]
    if (!variant) return res.status(404).json({ error: 'Varyant bulunamadı.' })
    if (variant.stock < 1) return res.status(400).json({ error: 'Stokta yok.' })

    const { rows: existingRows } = await query(
      'SELECT * FROM cart_items WHERE cart_id = $1 AND variant_id = $2',
      [cart.id, variantId]
    )
    const existing = existingRows[0]
    const nextQty = (existing?.quantity || 0) + Number(quantity)
    if (nextQty > variant.stock) return res.status(400).json({ error: 'Yetersiz stok.' })

    if (existing) {
      await query('UPDATE cart_items SET quantity = $1 WHERE id = $2', [nextQty, existing.id])
    } else {
      await query(
        'INSERT INTO cart_items (cart_id, variant_id, quantity) VALUES ($1, $2, $3)',
        [cart.id, variantId, Number(quantity)]
      )
    }
    await query('UPDATE carts SET updated_at = NOW() WHERE id = $1', [cart.id])

    const payload = await cartPayload(cart.id)
    if (cart.guestToken) payload.guestToken = cart.guestToken
    res.status(201).json(payload)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.patch('/items/:id', async (req, res) => {
  try {
    const cart = await getOrCreateCart(req, res)
    const { rows } = await query('SELECT * FROM cart_items WHERE id = $1 AND cart_id = $2', [
      req.params.id,
      cart.id,
    ])
    const item = rows[0]
    if (!item) return res.status(404).json({ error: 'Sepet kalemi bulunamadı.' })

    const quantity = Number(req.body?.quantity)
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: 'Geçersiz adet.' })
    }
    const { rows: variants } = await query('SELECT * FROM product_variants WHERE id = $1', [
      item.variant_id,
    ])
    if (quantity > variants[0].stock) return res.status(400).json({ error: 'Yetersiz stok.' })

    await query('UPDATE cart_items SET quantity = $1 WHERE id = $2', [quantity, item.id])
    const payload = await cartPayload(cart.id)
    if (cart.guestToken) payload.guestToken = cart.guestToken
    res.json(payload)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.delete('/items/:id', async (req, res) => {
  try {
    const cart = await getOrCreateCart(req, res)
    await query('DELETE FROM cart_items WHERE id = $1 AND cart_id = $2', [req.params.id, cart.id])
    const payload = await cartPayload(cart.id)
    if (cart.guestToken) payload.guestToken = cart.guestToken
    res.json(payload)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
