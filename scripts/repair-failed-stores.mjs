import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const root = 'c:/Users/panko/Desktop/web_programlama_odev_clone/210101069_pazarama_clone'
const dataDir = join(root, 'server-api', 'data')
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const sources = {
  adidas: 'https://www.pazarama.com/arama?q=Adidas',
  carrefoursa: 'https://www.pazarama.com/arama?q=CarrefourSA',
  einhell: 'https://www.pazarama.com/arama?q=Einhell',
  'gekas-kuyumculuk': 'https://www.pazarama.com/arama?q=Gekas',
  haus: 'https://www.pazarama.com/arama?q=Haus',
  'karaca-home': 'https://www.pazarama.com/arama?q=Karaca%20Home',
  karcher: 'https://www.pazarama.com/magaza/karcher-turkiye',
  ninja: 'https://www.pazarama.com/arama?q=Ninja',
  'samsung-turkiye': 'https://www.pazarama.com/arama?q=Samsung',
  shark: 'https://www.pazarama.com/arama?q=Shark',
}

function load(name) {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8'))
}
function save(name, value) {
  writeFileSync(join(dataDir, name), `${JSON.stringify(value, null, 2)}\n`)
}
function decode(value) {
  return String(value || '').replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
}
function slugify(value) {
  return decode(value).toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i').replaceAll('ğ', 'g').replaceAll('ü', 'u').replaceAll('ş', 's').replaceAll('ö', 'o').replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'marka'
}
function parsePrice(text) {
  const value = Number(text.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, ''))
  return Number.isFinite(value) ? Math.round(value * 100) : 0
}
function curl(url, outFile, accept) {
  spawnSync('curl.exe', ['-sL', '-A', ua, '-H', 'Referer: https://www.pazarama.com/', '-H', `Accept: ${accept}`, url, '-o', outFile])
}
function isImage(buf) {
  const jpeg = buf[0] === 0xff && buf[1] === 0xd8
  const png = buf[0] === 0x89 && buf[1] === 0x50
  const avif = buf.toString('ascii', 4, 8) === 'ftyp'
  const webp = buf.toString('ascii', 0, 4) === 'RIFF'
  return (jpeg || png || avif || webp) && buf.length > 1000
}
function parseCards(html, limit = 12) {
  const chunks = html.split('data-testid="listing-product-card-grid"').slice(1)
  const items = []
  const seen = new Set()
  for (const chunk of chunks) {
    const href = chunk.match(/href="(\/[^"]+-p-[^"?]+)/)?.[1]
    const name = decode(chunk.match(/displayName="([^"]+)"/)?.[1] || chunk.match(/title="([^"]+)"/)?.[1] || '')
    const brand = decode(chunk.match(/\sbrand="([^"]*)"/)?.[1] || '')
    const img = chunk.match(/src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
      || chunk.match(/data-src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
    const prices = [...chunk.matchAll(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*TL/g)].map((m) => parsePrice(m[1])).filter(Boolean)
    if (!href || !name || !img || seen.has(href) || !prices.length) continue
    seen.add(href)
    const sale = Math.min(...prices)
    const list = prices.length > 1 ? Math.max(...prices) : null
    items.push({ href: href.replace(/^\//, ''), sku: href.match(/p-(\d+)/)?.[1] || href, name, brand, img, sale, list: list && list > sale ? list : null })
    if (items.length >= limit) break
  }
  return items
}

const products = load('products.json')
const brands = load('brands.json')
const sellers = load('sellers.json')
const banners = load('banners.json')
const tmp = join(process.env.TEMP, 'pz-stores')
mkdirSync(tmp, { recursive: true })

for (const [store, url] of Object.entries(sources)) {
  const htmlFile = join(tmp, `${store}.html`)
  curl(url, htmlFile, 'text/html')
  const html = readFileSync(htmlFile, 'utf8')
  const title = html.match(/<title>([^<]+)/)?.[1] || ''
  const cards = parseCards(html, 12)
  console.log(store, title, 'cards', cards.length)
  if (!cards.length) continue

  const seller = sellers.find((item) => item.slug === store)
  const storeName = seller?.name || store
  const banner = banners.find((item) => item.placement === 'popular-store' && item.title && slugify(item.title) === slugify(storeName) || item.href === `/magaza/${store}`)
  if (banner) banner.href = `/magaza/${store}`
  if (!seller) sellers.push({ id: store, slug: store, name: storeName })

  const dir = join(root, 'public', 'images', 'stores', store)
  mkdirSync(dir, { recursive: true })

  for (let i = products.length - 1; i >= 0; i -= 1) {
    const item = products[i]
    if (item.sellerId === store && new RegExp(`^${store}-live-`).test(item.id)) products.splice(i, 1)
  }

  cards.forEach((card, index) => {
    const n = String(index + 1).padStart(2, '0')
    const id = `${store}-live-${n}`
    const imageFile = join(dir, `${n}.jpg`)
    curl(card.img, imageFile, 'image/jpeg,image/png,image/avif,image/webp,*/*;q=0.1')
    const buf = existsSync(imageFile) ? readFileSync(imageFile) : Buffer.alloc(0)
    if (!isImage(buf)) console.log('bad-image', store, n, buf.length)
    const brandSlug = slugify(card.brand || storeName)
    let brand = brands.find((item) => item.slug === brandSlug)
    if (!brand) {
      brand = { id: brandSlug, slug: brandSlug, name: card.brand || storeName }
      brands.push(brand)
    }
    products.push({
      id,
      sku: card.sku,
      slug: card.href,
      name: card.name,
      description: `${card.name}, ${storeName} vitrininden alınmış üründür.`,
      brandId: brand.id,
      categoryId: store.includes('samsung') ? 'elektronik' : store.includes('carrefour') ? 'supermarket' : 'moda',
      sellerId: store,
      priceKurus: card.sale,
      compareAtKurus: card.list,
      rating: 4.6,
      reviewCount: 20 + index,
      isDeal: Boolean(card.list),
      isNew: index < 2,
      imageUrl: `/images/stores/${store}/${n}.jpg`,
      images: [`/images/stores/${store}/${n}.jpg`],
      variants: [{ id: `${id}-standart`, color: 'Standart', size: 'Standart', stock: 8 }],
    })
  })
}

save('products.json', products)
save('brands.json', brands)
save('sellers.json', sellers)
save('banners.json', banners)
console.log('done', products.length)
