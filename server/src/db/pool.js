import pg from 'pg'

const connectionString =
  process.env.DATABASE_URL || 'postgresql://pazarama:pazarama@127.0.0.1:5432/pazarama'

export const pool = new pg.Pool({ connectionString })

export async function query(text, params) {
  return pool.query(text, params)
}

export async function withClient(fn) {
  const client = await pool.connect()
  try {
    return await fn(client)
  } finally {
    client.release()
  }
}

export async function withTransaction(fn) {
  return withClient(async (client) => {
    await client.query('BEGIN')
    try {
      const result = await fn(client)
      await client.query('COMMIT')
      return result
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    }
  })
}
