import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'server-api', 'data')
const publicDir = join(root, 'public', 'images', 'stores')
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

function load(name) {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8'))
}

function save(name, value) {
  writeFileSync(join(dataDir, name), `${JSON.stringify(value, null, 2)}\n`)
}

function decode(value) {
  return String(value || '')
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
}

function slugify(value) {
  return decode(value)
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'marka'
}

function parsePrice(text) {
  const cleaned = text.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')
  const value = Number(cleaned)
  return Number.isFinite(value) ? Math.round(value * 100) : 0
}

function curl(url, outFile) {
  const result = spawnSync('curl.exe', [
    '-sL',
    '-A', ua,
    '-H', 'Referer: https://www.pazarama.com/',
    '-H', 'Accept: image/jpeg,image/png,image/avif,image/webp,text/html,*/*;q=0.1',
    url,
    '-o', outFile,
  ], { encoding: 'utf8' })
  return result.status === 0 && existsSync(outFile)
}

function inferCategory(name, store) {
  const text = `${name} ${store}`.toLocaleLowerCase('tr-TR')
  if (/ayakkab|bot|sneaker|terlik|çanta|canta/.test(text)) return 'ayakkabi'
  if (/telefon|iphone|samsung galaxy|kulaklık|kulaklik/.test(text)) return 'cep-telefonu'
  if (/bebek|bezi|mama|çocuk arab/.test(text)) return 'anne-bebek'
  if (/kitap|defter|kalem/.test(text)) return 'kitap'
  if (/krem|serum|şampuan|sampuan|parfüm|parfum|maskara|ruj|deodorant/.test(text)) return 'kozmetik'
  if (/lastik|yağ|oto|motosiklet/.test(text)) return 'otomotiv'
  if (/oyun|konsol|playstation|xbox/.test(text)) return 'oyun-konsol'
  if (/spor|outdoor|koşu|kosu/.test(text)) return 'spor'
  if (/mama|kedi|köpek|pet/.test(text)) return 'petshop'
  if (/süt|un|makarna|pirinç|pirinc|çay|cay|kahve|market/.test(text)) return 'supermarket'
  if (/tv|laptop|tablet|monitör|monitor|süpürge|supurge|klima/.test(text)) return 'elektronik'
  if (/tencere|tabak|bardak|nevresim|halı|hali|mobilya|ütü|utu/.test(text)) return 'ev-yasam'
  const storeMap = {
    'ayakkabi-dunyasi': 'ayakkabi',
    'is-kultur': 'kitap',
    bkmkitap: 'kitap',
    bioxcin: 'kozmetik',
    nutraxin: 'kozmetik',
    bioblas: 'kozmetik',
    ebebek: 'anne-bebek',
    civil: 'anne-bebek',
    'wee-baby': 'anne-bebek',
    'samsung-turkiye': 'elektronik',
    mediamarkt: 'elektronik',
    teknosa: 'elektronik',
    'xiaomi-turkiye': 'elektronik',
    'gurgencler-apple': 'elektronik',
    'fly-technology': 'elektronik',
    '70mai-turkiye': 'otomotiv',
    'goodyear-car-accessories': 'otomotiv',
    carrefoursa: 'supermarket',
    'zuber-market': 'supermarket',
    cityshop: 'supermarket',
    evidea: 'ev-yasam',
    pasabahce: 'ev-yasam',
    'bella-maison': 'ev-yasam',
    karaca: 'ev-yasam',
    'karaca-home': 'ev-yasam',
    haus: 'ev-yasam',
    tefal: 'ev-yasam',
    homend: 'ev-yasam',
    tchibo: 'ev-yasam',
    'saatvesaat': 'moda',
  }
  return storeMap[store] || 'moda'
}

function parseCards(html, store, limit = 12) {
  const grid = html.split('data-testid="listing-product-card-grid"').slice(1)
  const row = html.split('data-testid="listing-product-card-row"').slice(1)
  const chunks = grid.length ? grid : row
  const items = []
  const seen = new Set()
  for (const chunk of chunks) {
    const magaza = chunk.match(/magaza=([a-z0-9-]+)/)?.[1]
    if (store && magaza && magaza !== store) continue
    const href = chunk.match(/href="(\/[^"]+-p-[^"?]+)/)?.[1]
    const name = decode(chunk.match(/displayName="([^"]+)"/)?.[1] || chunk.match(/title="([^"]+)"/)?.[1] || '')
    const brand = decode(chunk.match(/\sbrand="([^"]*)"/)?.[1] || store)
    const img = chunk.match(/src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
      || chunk.match(/data-src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
    const prices = [...chunk.matchAll(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*TL/g)].map((m) => parsePrice(m[1])).filter(Boolean)
    const ratingRaw = chunk.match(/product-card-rate"[^>]*>\s*([0-9]+(?:[.,][0-9]+)?)/)?.[1]
    const rating = Number(String(ratingRaw || '4.6').replace(',', '.'))
    if (!href || !name || !img || seen.has(href) || !prices.length) continue
    seen.add(href)
    const sale = Math.min(...prices)
    const list = prices.length > 1 ? Math.max(...prices) : null
    items.push({
      href: href.replace(/^\//, ''),
      sku: href.match(/p-(\d+)/)?.[1] || href,
      name,
      brand,
      img,
      sale,
      list: list && list > sale ? list : null,
      rating: Number.isFinite(rating) ? rating : 4.6,
    })
    if (items.length >= limit) break
  }
  return items
}

function ensureBrand(brands, name) {
  const slug = slugify(name)
  let brand = brands.find((item) => item.slug === slug || item.name.toLocaleLowerCase('tr-TR') === name.toLocaleLowerCase('tr-TR'))
  if (!brand) {
    brand = { id: slug, slug, name }
    brands.push(brand)
  }
  return brand
}

const banners = load('banners.json')
const sellers = load('sellers.json')
const brands = load('brands.json')
let products = load('products.json')

const stores = banners
  .filter((item) => item.placement === 'popular-store')
  .map((item) => {
    if (item.href.startsWith('/magaza/')) return { title: item.title, slug: item.href.replace('/magaza/', ''), banner: item }
    return { title: item.title, slug: slugify(item.title), banner: item, search: item.href }
  })

mkdirSync(publicDir, { recursive: true })
const tmpDir = join(process.env.TEMP || '/tmp', 'pz-stores')
mkdirSync(tmpDir, { recursive: true })

const report = []

for (const store of stores) {
  if (store.slug === 'mavi' || store.slug === 'xint') {
    report.push({ store: store.slug, skipped: 'already-live' })
    continue
  }

  const htmlFile = join(tmpDir, `${store.slug}.html`)
  const urls = [
    `https://www.pazarama.com/magaza/${store.slug}`,
  ]
  if (store.search?.startsWith('/arama')) {
    urls.push(`https://www.pazarama.com/arama?q=${encodeURIComponent(store.title)}`)
  }
  if (['adidas', 'shark', 'ninja', 'einhell', 'karcher'].includes(store.slug)) {
    urls.push(`https://www.pazarama.com/arama?q=${encodeURIComponent(store.title)}`)
  }

  let cards = []
  let usedUrl = ''
  for (const url of urls) {
    if (!curl(url, htmlFile)) continue
    const html = readFileSync(htmlFile, 'utf8')
    if (html.includes('<title>Pazarama</title>') && html.length < 200000) continue
    cards = parseCards(html, store.slug)
    if (cards.length < 8) {
      const extra = parseCards(html, '', 12).filter((item) => !cards.some((card) => card.href === item.href))
      cards = [...cards, ...extra].slice(0, 12)
    }
    if (cards.length) {
      usedUrl = url
      break
    }
  }

  if (!cards.length) {
    report.push({ store: store.slug, error: 'no-products', usedUrl })
    continue
  }

  if (!sellers.some((item) => item.slug === store.slug || item.id === store.slug)) {
    sellers.push({ id: store.slug, slug: store.slug, name: store.title })
  }
  store.banner.href = `/magaza/${store.slug}`

  const storeDir = join(publicDir, store.slug)
  mkdirSync(storeDir, { recursive: true })

  products = products.filter((item) => {
    if (item.sellerId !== store.slug) return true
    if (new RegExp(`^${store.slug}-p\\d{3}$`).test(item.id)) return false
    if (new RegExp(`^${store.slug}-live-`).test(item.id)) return false
    return true
  })

  const added = []
  cards.forEach((card, index) => {
    const n = String(index + 1).padStart(2, '0')
    const id = `${store.slug}-live-${n}`
    const imagePath = `/images/stores/${store.slug}/${n}.jpg`
    const imageFile = join(storeDir, `${n}.jpg`)
    curl(card.img, imageFile)
    const brand = ensureBrand(brands, card.brand || store.title)
    const product = {
      id,
      sku: card.sku,
      slug: card.href,
      name: card.name,
      description: `${card.name}, ${store.title} mağazasının Pazarama vitrininden alınmış üründür.`,
      brandId: brand.id,
      categoryId: inferCategory(card.name, store.slug),
      sellerId: store.slug,
      priceKurus: card.sale,
      compareAtKurus: card.list,
      rating: card.rating,
      reviewCount: 24 + index,
      isDeal: Boolean(card.list),
      isNew: index < 2,
      imageUrl: imagePath,
      images: [imagePath],
      variants: [{ id: `${id}-standart`, color: 'Standart', size: 'Standart', stock: 8 }],
    }
    products.push(product)
    added.push(id)
  })

  report.push({ store: store.slug, usedUrl, count: added.length })
  console.log(`${store.slug}: ${added.length} products from ${usedUrl}`)
}

save('products.json', products)
save('brands.json', brands)
save('sellers.json', sellers)
save('banners.json', banners)
writeFileSync(join(tmpDir, 'report.json'), `${JSON.stringify(report, null, 2)}\n`)
console.log(JSON.stringify({ products: products.length, brands: brands.length, sellers: sellers.length, report }, null, 2))
