import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { query } from '../db/pool.js'
import { requireAuth, signToken } from '../middleware/auth.js'

const router = Router()

function publicUser(row) {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    phone: row.phone,
  }
}

router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body || {}
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'Zorunlu alanlar eksik.' })
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Şifre en az 6 karakter olmalı.' })
    }
    const existing = await query('SELECT id FROM users WHERE email = $1', [String(email).toLowerCase()])
    if (existing.rows[0]) return res.status(409).json({ error: 'Bu e-posta zaten kayıtlı.' })

    const passwordHash = await bcrypt.hash(password, 10)
    const inserted = await query(
      `INSERT INTO users (email, password_hash, first_name, last_name, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, email, first_name, last_name, phone`,
      [String(email).toLowerCase(), passwordHash, firstName, lastName, phone || null]
    )
    const user = inserted.rows[0]
    res.status(201).json({ token: signToken(user), user: publicUser(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) return res.status(400).json({ error: 'E-posta ve şifre gerekli.' })

    const { rows } = await query('SELECT * FROM users WHERE email = $1', [String(email).toLowerCase()])
    const user = rows[0]
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'E-posta veya şifre hatalı.' })
    }
    res.json({ token: signToken(user), user: publicUser(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

router.get('/me', requireAuth, async (req, res) => {
  res.json({ user: publicUser(req.user) })
})

router.put('/me', requireAuth, async (req, res) => {
  try {
    const { firstName, lastName, phone } = req.body || {}
    await query(
      `UPDATE users SET first_name = COALESCE($1, first_name),
        last_name = COALESCE($2, last_name),
        phone = COALESCE($3, phone)
       WHERE id = $4`,
      [firstName || null, lastName || null, phone || null, req.user.id]
    )
    const { rows } = await query(
      'SELECT id, email, first_name, last_name, phone FROM users WHERE id = $1',
      [req.user.id]
    )
    res.json({ user: publicUser(rows[0]) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
