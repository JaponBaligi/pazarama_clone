import { Router } from 'express'
import { query } from '../db/pool.js'
import { requireAuth } from '../middleware/auth.js'
import { mapProduct } from '../utils/money.js'

const router = Router()

router.use(requireAuth)

router.get('/', async (req, res) => {
  try {
    const { rows } = await query(
      `SELECT p.*,
        b.name AS brand_name, b.slug AS brand_slug,
        c.name AS category_name, c.slug AS category_slug,
        s.name AS seller_name, s.slug AS seller_slug
       FROM wishlists w
       JOIN products p ON p.id = w.product_id
       JOIN brands b ON b.id = p.brand_id
       JOIN categories c ON c.id = p.category_id
       LEFT JOIN sellers s ON s.id = p.seller_id
       WHERE w.user_id = $1
       ORDER BY w.created_at DESC`,
      [req.user.id]
    )
    res.json(rows.map(mapProduct))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.post('/:productId', async (req, res) => {
  try {
    await query(
      `INSERT INTO wishlists (user_id, product_id) VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [req.user.id, Number(req.params.productId)]
    )
    res.status(201).json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.delete('/:productId', async (req, res) => {
  try {
    await query('DELETE FROM wishlists WHERE user_id = $1 AND product_id = $2', [
      req.user.id,
      Number(req.params.productId),
    ])
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
