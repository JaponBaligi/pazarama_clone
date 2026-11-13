import { Router } from 'express'
import { query } from '../db/pool.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth)

router.get('/addresses', async (req, res) => {
  try {
    const { rows } = await query(
      `SELECT id, title, full_name AS "fullName", phone, city, district, line1,
              is_default AS "isDefault"
       FROM addresses WHERE user_id = $1 ORDER BY is_default DESC, id`,
      [req.user.id]
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.post('/addresses', async (req, res) => {
  try {
    const { title, fullName, phone, city, district, line1, isDefault } = req.body || {}
    if (!title || !fullName || !phone || !city || !district || !line1) {
      return res.status(400).json({ error: 'Zorunlu alanlar eksik.' })
    }
    if (isDefault) {
      await query('UPDATE addresses SET is_default = 0 WHERE user_id = $1', [req.user.id])
    }
    const { rows } = await query(
      `INSERT INTO addresses (user_id, title, full_name, phone, city, district, line1, is_default)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, title, full_name AS "fullName", phone, city, district, line1,
                 is_default AS "isDefault"`,
      [req.user.id, title, fullName, phone, city, district, line1, isDefault ? 1 : 0]
    )
    res.status(201).json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
