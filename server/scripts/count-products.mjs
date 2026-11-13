import pg from 'pg'

const url = process.env.DATABASE_URL || 'postgresql://pazarama:pazarama@127.0.0.1:5432/pazarama'
const c = new pg.Client({ connectionString: url })
await c.connect()
const r = await c.query(`
  SELECT
    COUNT(*)::int AS n,
    COUNT(*) FILTER (WHERE image_url ILIKE '%logo.jpg%' OR image_url ILIKE '%placeholder%')::int AS bad
  FROM products
`)
console.log(JSON.stringify(r.rows[0]))
await c.end()
