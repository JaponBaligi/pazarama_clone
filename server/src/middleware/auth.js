import jwt from 'jsonwebtoken'
import { query } from '../db/pool.js'

const JWT_SECRET = process.env.JWT_SECRET || 'pazarama-clone-local-dev-secret'

export function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
}

export async function optionalAuth(req, _res, next) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    req.user = null
    return next()
  }
  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET)
    const { rows } = await query(
      'SELECT id, email, first_name, last_name, phone FROM users WHERE id = $1',
      [payload.sub]
    )
    req.user = rows[0] || null
  } catch {
    req.user = null
  }
  next()
}

export async function requireAuth(req, res, next) {
  await optionalAuth(req, res, () => {
    if (!req.user) {
      return res.status(401).json({ error: 'Giriş yapmanız gerekiyor.' })
    }
    next()
  })
}
