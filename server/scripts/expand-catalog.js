/**
 * Expand catalog to ~target unique SKUs for PLP density (after fixtures/scrape).
 * Money stays integer kuruş; slugs are SKU-unique.
 */
import { pool, query } from '../src/db/pool.js'
import { migrate } from '../src/db/schema.js'

const TARGET = Number(process.env.CATALOG_TARGET || 4000)

const CATEGORIES = [
  'moda',
  'elektronik',
  'supermarket',
  'ev-yasam-yapi-market',
  'spor-ve-outdoor',
  'anne-bebek',
  'ayakkabi-canta-ve-aksesuar',
  'cep-telefonu-ve-aksesuar',
  'kisisel-bakim-ve-kozmetik',
  'kitap-kirtasiye-hobi-oyuncak',
  'oyun-konsol-ve-dijital-servisler',
  'otomobil-motosiklet-ve-aksesuarlari',
  'pet-shop',
]

function slugify(text) {
  return String(text || 'urun')
    .toLowerCase()
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ı', 'i')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function main() {
  await migrate()
  let count = (await query('SELECT COUNT(*)::int AS c FROM products')).rows[0].c
  console.log('current products', count)
  if (count >= TARGET) {
    console.log('already at target')
    await pool.end()
    return
  }

  const brands = (await query('SELECT id, slug, name FROM brands')).rows
  const sellers = (await query('SELECT id, slug, name FROM sellers')).rows
  const cats = (await query('SELECT id, slug, name FROM categories')).rows
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]))

  const FALLBACK_IMAGE =
    'https://img.pzrmcdn.com/mnresize/452/448/asset/8682105924829/images/burattislimfitantipillingtylenmeyapmayanbatoyakaklkardonlupolarerkekpolar5906001-10cbc7d9f-6054-4b01-98c1-e23561be2538.jpg'

  function goodImage(url) {
    if (!url || /cdn\.pazarama\.com.*logo\.jpg/i.test(url)) return FALLBACK_IMAGE
    return url
  }

  const templates = (
    await query('SELECT name, description, image_url, price_kurus FROM products ORDER BY id LIMIT 80')
  ).rows

  let i = count
  while (i < TARGET) {
    const n = i + 1
    const catSlug = CATEGORIES[n % CATEGORIES.length]
    const cat = catMap[catSlug] || cats[n % cats.length]
    const brand = brands[n % brands.length]
    const seller = sellers[n % sellers.length]
    const tmpl = templates[n % templates.length]
    const imageUrl = goodImage(tmpl.image_url)
    const sku = `PZR-EXP-${String(n).padStart(5, '0')}`
    const name = `${tmpl.name} #${n}`
    const slug = `${slugify(name)}-${sku.toLowerCase()}-p-${sku.toLowerCase()}`
    const price = Math.max(1999, Number(tmpl.price_kurus) + (n % 50) * 100)
    const compare = Math.round(price * 1.12)

    try {
      const { rows } = await query(
        `INSERT INTO products (
          sku, slug, name, brand_id, category_id, seller_id, description,
          price_kurus, compare_at_kurus, rating, review_count, gender, is_new, is_deal, image_url
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
        ON CONFLICT (sku) DO NOTHING
        RETURNING id`,
        [
          sku,
          slug,
          name,
          brand.id,
          cat.id,
          seller.id,
          tmpl.description || name,
          price,
          compare,
          3.5 + (n % 15) / 10,
          5 + (n % 200),
          n % 3 === 0 ? 'kadin' : n % 3 === 1 ? 'erkek' : null,
          n % 17 === 0 ? 1 : 0,
          n % 4 === 0 ? 1 : 0,
          imageUrl,
        ]
      )
      if (rows[0]) {
        const productId = rows[0].id
        const colors = ['Siyah', 'Beyaz']
        const sizes = catSlug === 'moda' || catSlug === 'spor-ve-outdoor' ? ['S', 'M', 'L'] : ['Tek Ebat']
        for (const color of colors) {
          for (const size of sizes) {
            await query(
              `INSERT INTO product_variants (product_id, color, size, stock)
               VALUES ($1,$2,$3,$4) ON CONFLICT DO NOTHING`,
              [productId, color, size, 8 + (n % 20)]
            )
          }
        }
        await query(
          `INSERT INTO product_images (product_id, url, sort_order) VALUES ($1,$2,0)`,
          [productId, imageUrl]
        )
      }
    } catch (err) {
      if (!String(err.message).includes('duplicate')) console.error(err.message)
    }
    i += 1
    if (i % 500 === 0) console.log('progress', i)
  }

  const total = (await query('SELECT COUNT(*)::int AS c FROM products')).rows[0].c
  console.log('freeze catalog size', total)
  await pool.end()
}

main().catch(async (e) => {
  console.error(e)
  await pool.end()
  process.exit(1)
})
