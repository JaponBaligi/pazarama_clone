import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import pg from 'pg'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const url = process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL required')
  process.exit(1)
}

async function hydrate(livePath, outPath, exportName, { flatKey = null } = {}) {
  const live = JSON.parse(readFileSync(livePath, 'utf8'))
  const pool = new pg.Pool({ connectionString: url })
  const out = {}
  try {
    for (const [key, products] of Object.entries(live.products || {})) {
      out[key] = []
      for (const p of products) {
        const { rows } = await pool.query(
          `SELECT p.id, v.id AS variant_id
           FROM products p
           LEFT JOIN product_variants v ON v.product_id = p.id
           WHERE p.sku = $1
           ORDER BY v.id
           LIMIT 1`,
          [p.sku]
        )
        out[key].push({
          ...p,
          id: rows[0]?.id ?? p.id,
          defaultVariantId: rows[0]?.variant_id ?? null,
        })
      }
    }
  } finally {
    await pool.end()
  }

  const header = `/** Auto-generated from live CDP scrape + DB hydrate. Re-run normalize → seed → hydrate. */\n`
  const payload = flatKey ? out[flatKey] || [] : out
  writeFileSync(outPath, `${header}export const ${exportName} = ${JSON.stringify(payload, null, 2)}\n`)

  const lists = flatKey ? [payload] : Object.values(out)
  let withV = 0
  let total = 0
  for (const arr of lists) {
    total += arr.length
    withV += arr.filter((x) => x.defaultVariantId).length
  }
  console.log(exportName, { total, withVariant: withV, keys: flatKey ? [flatKey] : Object.keys(out) })
}

await hydrate(
  join(root, 'client/src/data/homeDynamicShelfProducts.live.json'),
  join(root, 'client/src/data/homeDynamicShelfProducts.js'),
  'homeDynamicShelfProducts'
)
await hydrate(
  join(root, 'client/src/data/homeTitledShelfProducts.live.json'),
  join(root, 'client/src/data/homeTitledShelfProducts.js'),
  'homeTitledShelfProducts'
)
await hydrate(
  join(root, 'client/src/data/homeSponsoredShelfProducts.live.json'),
  join(root, 'client/src/data/homeSponsoredShelfProducts.js'),
  'homeSponsoredShelfProducts',
  { flatKey: 'sponsored-one-cikan-urunler' }
)
