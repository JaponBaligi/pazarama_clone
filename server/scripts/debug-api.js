import pg from 'pg'
import bcrypt from 'bcryptjs'

const pool = new pg.Pool({
  connectionString: 'postgresql://pazarama:pazarama@127.0.0.1:5432/pazarama',
})

const u = (await pool.query('SELECT * FROM users')).rows[0]
console.log('user', u.email)
console.log('match', await bcrypt.compare('demo1234', u.password_hash))

const c = await pool.query(
  `SELECT COUNT(*)::int AS c FROM products p
   JOIN brands b ON b.id = p.brand_id
   JOIN categories c ON c.id = p.category_id
   LEFT JOIN sellers s ON s.id = p.seller_id
   WHERE (c.slug = $1 OR c.live_code = $1 OR c.id IN (
     SELECT id FROM categories WHERE parent_id = (
       SELECT id FROM categories WHERE slug = $1 OR live_code = $1 LIMIT 1
     )
   ))`,
  ['moda']
)
console.log('sql count', c.rows[0])

const health = await fetch('http://127.0.0.1:3001/api/health').then((r) => r.json())
console.log('health', health)

const login = await fetch('http://127.0.0.1:3001/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'demo@pazarama.local', password: 'demo1234' }),
})
console.log('login', login.status, await login.text())

await pool.end()
