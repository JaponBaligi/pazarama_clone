import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { query, withTransaction } from '../db/pool.js'
import { optionalAuth, requireAuth } from '../middleware/auth.js'
import { formatTry } from '../utils/money.js'

const router = Router()

async function getCartForRequest(req) {
  if (req.user) {
    const { rows } = await query('SELECT * FROM carts WHERE user_id = $1', [req.user.id])
    return rows[0] || null
  }
  const guestToken = req.headers['x-guest-token']
  if (!guestToken) return null
  const { rows } = await query('SELECT * FROM carts WHERE guest_token = $1', [guestToken])
  return rows[0] || null
}

router.post('/checkout', optionalAuth, async (req, res) => {
  try {
    const cart = await getCartForRequest(req)
    if (!cart) return res.status(400).json({ error: 'Sepet bulunamadı.' })

    const { rows: items } = await query(
      `SELECT ci.*, v.color, v.size, v.stock, v.product_id, p.name, p.price_kurus
       FROM cart_items ci
       JOIN product_variants v ON v.id = ci.variant_id
       JOIN products p ON p.id = v.product_id
       WHERE ci.cart_id = $1`,
      [cart.id]
    )
    if (!items.length) return res.status(400).json({ error: 'Sepet boş.' })

    const { deliveryType = 'home', paymentMethod = 'card', address } = req.body || {}
    if (!['home', 'store'].includes(deliveryType)) {
      return res.status(400).json({ error: 'Geçersiz teslimat tipi.' })
    }
    if (deliveryType === 'home' && !address) {
      return res.status(400).json({ error: 'Adres gerekli.' })
    }

    for (const item of items) {
      if (item.quantity > item.stock) {
        return res.status(400).json({ error: `${item.name} için yetersiz stok.` })
      }
    }

    const subtotalKurus = items.reduce((sum, i) => sum + i.price_kurus * i.quantity, 0)
    const shippingKurus = deliveryType === 'home' ? (subtotalKurus >= 150000 ? 0 : 4990) : 0
    const totalKurus = subtotalKurus + shippingKurus
    const orderNumber = `PZR-${Date.now().toString(36).toUpperCase()}-${randomUUID().slice(0, 4).toUpperCase()}`

    const order = await withTransaction(async (client) => {
      const orderRes = await client.query(
        `INSERT INTO orders (
          user_id, order_number, status, delivery_type, payment_method,
          subtotal_kurus, shipping_kurus, total_kurus, shipping_address_json
        ) VALUES ($1, $2, 'confirmed', $3, $4, $5, $6, $7, $8)
        RETURNING *`,
        [
          req.user?.id || null,
          orderNumber,
          deliveryType,
          paymentMethod,
          subtotalKurus,
          shippingKurus,
          totalKurus,
          address ? JSON.stringify(address) : null,
        ]
      )
      const created = orderRes.rows[0]

      for (const item of items) {
        await client.query(
          `INSERT INTO order_items (
            order_id, product_id, variant_id, product_name, color, size, unit_price_kurus, quantity
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [
            created.id,
            item.product_id,
            item.variant_id,
            item.name,
            item.color,
            item.size,
            item.price_kurus,
            item.quantity,
          ]
        )
        const stockRes = await client.query(
          `UPDATE product_variants SET stock = stock - $1
           WHERE id = $2 AND stock >= $1 RETURNING id`,
          [item.quantity, item.variant_id]
        )
        if (!stockRes.rows[0]) throw new Error('STOCK')
      }

      await client.query('DELETE FROM cart_items WHERE cart_id = $1', [cart.id])
      return created
    })

    res.status(201).json({
      id: order.id,
      orderNumber: order.order_number,
      status: order.status,
      deliveryType: order.delivery_type,
      paymentMethod: order.payment_method,
      subtotalLabel: formatTry(order.subtotal_kurus),
      shippingLabel: formatTry(order.shipping_kurus),
      totalLabel: formatTry(order.total_kurus),
      totalKurus: order.total_kurus,
      createdAt: order.created_at,
    })
  } catch (err) {
    if (err.message === 'STOCK') return res.status(409).json({ error: 'Stok yarışı: tekrar deneyin.' })
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/', requireAuth, async (req, res) => {
  try {
    const { rows } = await query(`SELECT * FROM orders WHERE user_id = $1 ORDER BY id DESC`, [
      req.user.id,
    ])
    res.json(
      rows.map((o) => ({
        id: o.id,
        orderNumber: o.order_number,
        status: o.status,
        deliveryType: o.delivery_type,
        totalLabel: formatTry(o.total_kurus),
        createdAt: o.created_at,
      }))
    )
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/:orderNumber', optionalAuth, async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM orders WHERE order_number = $1', [
      req.params.orderNumber,
    ])
    const order = rows[0]
    if (!order) return res.status(404).json({ error: 'Sipariş bulunamadı.' })
    if (order.user_id && req.user && order.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Yetkisiz.' })
    }

    const items = (
      await query('SELECT * FROM order_items WHERE order_id = $1', [order.id])
    ).rows.map((i) => ({
      productName: i.product_name,
      color: i.color,
      size: i.size,
      quantity: i.quantity,
      unitPriceLabel: formatTry(i.unit_price_kurus),
      lineTotalLabel: formatTry(i.unit_price_kurus * i.quantity),
    }))

    res.json({
      id: order.id,
      orderNumber: order.order_number,
      status: order.status,
      deliveryType: order.delivery_type,
      paymentMethod: order.payment_method,
      subtotalLabel: formatTry(order.subtotal_kurus),
      shippingLabel: formatTry(order.shipping_kurus),
      totalLabel: formatTry(order.total_kurus),
      address: order.shipping_address_json ? JSON.parse(order.shipping_address_json) : null,
      createdAt: order.created_at,
      items,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
