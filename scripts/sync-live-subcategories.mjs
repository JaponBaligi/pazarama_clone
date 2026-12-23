import { mkdirSync, readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'server-api', 'data')
const publicDir = join(root, 'public', 'images', 'subcategories')
const megaPath = join(root, 'data', 'megaMenu.live.json')
const tmpDir = join(process.env.TEMP || '/tmp', 'pz-subcats')
const progressFile = join(tmpDir, 'progress.json')
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const LIMIT = 8
const CONCURRENCY = 3
const DRY_RUN = process.argv.includes('--dry-run')

const parentByMegaKey = {
  elektronik: 'elektronik',
  'ev-yasam-yapi-market': 'ev-yasam',
  'anne-bebek': 'anne-bebek',
  'cep-telefonu-ve-aksesuar': 'cep-telefonu',
  'ayakkabi-canta-ve-aksesuar': 'ayakkabi',
  'kitap-kirtasiye-hobi-oyuncak': 'kitap',
  'kisisel-bakim-ve-kozmetik': 'kozmetik',
  moda: 'moda',
  'otomobil-motosiklet-ve-aksesuarlari': 'otomotiv',
  'oyun-konsol-ve-dijital-servisler': 'oyun-konsol',
  'spor-ve-outdoor': 'spor',
  supermarket: 'supermarket',
  'pet-shop': 'petshop',
}

const footerUrls = [
  '/apple/tabletler-k-K04096',
  '/bosch/sarjli-dikey-supurge-k-K04136',
  '/kombi-k-K04158',
  '/cep-telefonu-k-K03043',
  '/playstation-5-konsol-k-K09018',
  '/kurutma-makinesi-k-K04012',
  '/ankastre-set-k-K04004',
  '/fakir/sarjli-dikey-supurge-k-K04136',
  '/samsung/televizyon-k-K04188',
  '/fabrika/kadin-omuz-cantasi-k-K02084',
  '/dyson/supurge-k-K04134',
  '/bilezik-k-K02126',
  '/arcelik/cay-makineleri-k-K04108',
  '/oto-lastikler-20555r16-k-K12641',
  '/apple/dizustu-bilgisayar-k-K04078',
  '/bulasik-makinesi-k-K04006',
  '/hali-yikama-makineleri-k-K04255',
  '/pet-shop-k-K11228',
]

function load(name) {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8'))
}

function save(name, value, pretty = false) {
  writeFileSync(join(dataDir, name), pretty ? `${JSON.stringify(value, null, 2)}\n` : `${JSON.stringify(value)}\n`)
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

function isImageFile(path) {
  if (!existsSync(path)) return false
  const buf = readFileSync(path)
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return true
  if (buf.length >= 6 && buf.slice(0, 3).toString() === 'GIF') return true
  if (buf.length >= 12 && buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP') return true
  if (buf.length >= 12 && buf.slice(4, 8).toString() === 'ftyp') return true
  return false
}

function curl(url, outFile, accept) {
  return new Promise((resolve) => {
    const child = spawn('curl.exe', [
      '-sL',
      '--max-time', '40',
      '-A', ua,
      '-H', 'Referer: https://www.pazarama.com/',
      '-H', `Accept: ${accept}`,
      url,
      '-o', outFile,
    ])
    child.on('close', (code) => resolve(code === 0 && existsSync(outFile)))
    child.on('error', () => resolve(false))
  })
}

async function downloadImage(url, outFile) {
  if (isImageFile(outFile)) return true
  const downloaded = await curl(url, outFile, 'image/jpeg,image/png,image/avif,image/webp,*/*;q=0.1')
  if (downloaded && isImageFile(outFile)) return true
  if (existsSync(outFile) && !isImageFile(outFile)) unlinkSync(outFile)
  return false
}

function imageSku(value) {
  let raw = String(value || '').replace(/^\/+/, '')
  try {
    raw = decodeURIComponent(raw)
  } catch {
    // keep the original token when the href is not valid URI encoding
  }
  return raw.replace(/[\\/:*?"<>|]/g, '-') || 'urun'
}

function liveCode(path) {
  return path.match(/-k-K(\d+)$/i)?.[1] || null
}

function isParentCode(code) {
  return code.length === 2 || code === '11228'
}

function titleFromPath(path) {
  const slug = path.split('/').filter(Boolean).pop() || path
  return slug
    .replace(/-k-K\d+$/i, '')
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1))
    .join(' ')
}

function parseCards(html, limit = LIMIT) {
  const chunks = html.split('data-testid="listing-product-card-grid"').slice(1)
  const items = []
  const seen = new Set()
  for (const chunk of chunks) {
    const href = chunk.match(/href="(\/[^"]+-p-[^"?]+)"/)?.[1]
    const name = decode(chunk.match(/title="([^"]+)"/)?.[1] || chunk.match(/product-card-title"[^>]*>\s*([^<]+)/)?.[1] || '')
    const img = chunk.match(/src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
      || chunk.match(/data-src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
    const prices = [...chunk.matchAll(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*TL/g)].map((match) => parsePrice(match[1])).filter(Boolean)
    const ratingRaw = chunk.match(/product-card-rate"[^>]*>\s*([0-9]+(?:[.,][0-9]+)?)/)?.[1]
    const reviewsRaw = chunk.match(/product-card-comment-count"[^>]*>\s*\((\d+)\)/)?.[1]
    const rating = Number(String(ratingRaw || '4.6').replace(',', '.'))
    if (!href || !name || !img || seen.has(href) || !prices.length) continue
    seen.add(href)
    const sale = Math.min(...prices)
    const list = prices.length > 1 ? Math.max(...prices) : null
    items.push({
      href: href.replace(/^\//, ''),
      sku: imageSku(href.match(/-p-([^/?#]+)$/i)?.[1] || href),
      name: name.trim(),
      brand: name.trim().split(/\s+/)[0] || 'Marka',
      img,
      sale,
      list: list && list > sale ? list : null,
      rating: Number.isFinite(rating) ? rating : 4.6,
      reviewCount: Number(reviewsRaw || 12),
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

function ensureSeller(sellers, brand) {
  let seller = sellers.find((item) => item.slug === brand.slug || item.id === brand.slug)
  if (!seller) {
    seller = { id: brand.slug, slug: brand.slug, name: brand.name }
    sellers.push(seller)
  }
  return seller
}

function addCode(product, code) {
  const codes = new Set(product.subcategoryCodes || [])
  codes.add(code)
  product.subcategoryCodes = [...codes]
}

function collectTargets() {
  const mega = JSON.parse(readFileSync(megaPath, 'utf8'))
  const targets = new Map()

  function remember(path, parentId, name) {
    const code = liveCode(path)
    if (!code || isParentCode(code)) return
    const current = targets.get(path) || {
      path,
      code,
      parentId,
      name: name || titleFromPath(path),
    }
    if (!current.parentId && parentId) current.parentId = parentId
    targets.set(path, current)
  }

  function walk(node, parentId) {
    if (!node) return
    if (Array.isArray(node)) {
      node.forEach((item) => walk(item, parentId))
      return
    }
    if (typeof node === 'object') {
      if (typeof node.to === 'string') remember(node.to, parentId, node.name || node.title)
      Object.values(node).forEach((value) => walk(value, parentId))
    }
  }

  for (const [key, tree] of Object.entries(mega.tree || {})) {
    walk(tree, parentByMegaKey[key] || 'elektronik')
  }
  const parentByCode = new Map([...targets.values()].map((item) => [item.code, item.parentId]))
  for (const path of footerUrls) {
    const code = liveCode(path)
    remember(path, parentByCode.get(code) || parentFromCode(code), [...targets.values()].find((item) => item.code === code)?.name)
  }
  return [...targets.values()]
}

function parentFromCode(code) {
  if (!code) return 'elektronik'
  if (code === '11228' || code.startsWith('11228')) return 'petshop'
  const map = {
    '01': 'anne-bebek',
    '02': 'ayakkabi',
    '03': 'cep-telefonu',
    '04': 'elektronik',
    '05': 'ev-yasam',
    '06': 'kitap',
    '07': 'kozmetik',
    '08': 'moda',
    '09': 'oyun-konsol',
    '10': 'spor',
    '11': 'supermarket',
    '12': 'otomotiv',
  }
  return map[code.slice(0, 2)] || 'elektronik'
}

let writeChain = Promise.resolve()
function enqueueWrite(task) {
  writeChain = writeChain.then(task, task)
  return writeChain
}

async function mapPool(items, worker, size) {
  const results = []
  let index = 0
  async function run() {
    while (index < items.length) {
      const current = index
      index += 1
      results[current] = await worker(items[current], current)
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, () => run()))
  return results
}

mkdirSync(publicDir, { recursive: true })
mkdirSync(tmpDir, { recursive: true })

const brands = load('brands.json')
const sellers = load('sellers.json')
const products = load('products.json')
const bySku = new Map(products.map((item) => [String(item.sku), item]))
const targets = collectTargets()
const progress = existsSync(progressFile) ? JSON.parse(readFileSync(progressFile, 'utf8')) : { done: {} }
const uniqueCodes = new Set(targets.map((item) => item.code))

console.log(`targets=${targets.length} uniqueCodes=${uniqueCodes.size} resume=${Object.keys(progress.done).length}`)
if (DRY_RUN) {
  console.log(JSON.stringify({
    sample: targets.slice(0, 8),
    kombi: targets.find((item) => item.code === '04158') || null,
    tablet: targets.find((item) => item.code === '04096') || null,
    nested: targets.filter((item) => item.path.split('/').filter(Boolean).length > 1),
  }, null, 2))
  process.exit(0)
}

let completed = 0

async function persist(pretty = false) {
  save('products.json', products, pretty)
  save('brands.json', brands, pretty)
  save('sellers.json', sellers, pretty)
  writeFileSync(progressFile, `${JSON.stringify(progress)}\n`)
}

await mapPool(targets, async (target) => {
  const alreadyTagged = products.some((item) => (item.subcategoryCodes || []).includes(target.code))
  if (progress.done[target.path]?.ok && alreadyTagged) return
  const htmlFile = join(tmpDir, `${slugify(target.path)}.html`)
  const url = `https://www.pazarama.com${target.path}`
  let downloaded = false
  let html = ''
  let cards = []
  for (let attempt = 0; attempt < 3; attempt += 1) {
    downloaded = await curl(url, htmlFile, 'text/html,*/*;q=0.1')
    if (!downloaded && !existsSync(htmlFile)) continue
    html = existsSync(htmlFile) ? readFileSync(htmlFile, 'utf8') : ''
    cards = parseCards(html)
    if (cards.length) break
  }
  if (!downloaded && !html) {
    await enqueueWrite(() => {
      progress.done[target.path] = { ok: false, error: 'download' }
      writeFileSync(progressFile, `${JSON.stringify(progress)}\n`)
    })
    console.log(`fail ${target.path}`)
    return
  }
  const htmlBytes = html.length
  html = ''
  try { unlinkSync(htmlFile) } catch {}
  if (!cards.length) {
    await enqueueWrite(() => {
      progress.done[target.path] = { ok: false, error: 'no-products', bytes: htmlBytes }
      writeFileSync(progressFile, `${JSON.stringify(progress)}\n`)
    })
    console.log(`empty ${target.path}`)
    return
  }

  const prepared = []
  for (const [index, card] of cards.entries()) {
    const existing = bySku.get(String(card.sku))
    if (existing) {
      prepared.push({ card, index, existing: true })
      continue
    }
    const imageFile = join(publicDir, `${card.sku}.jpg`)
    if (!isImageFile(imageFile)) {
      await downloadImage(card.img, imageFile)
    }
    prepared.push({ card, index, existing: false, hasImage: isImageFile(imageFile) })
  }

  await enqueueWrite(async () => {
    for (const item of prepared) {
      const existing = bySku.get(String(item.card.sku))
      if (existing) {
        addCode(existing, target.code)
        if (!existing.categoryId) existing.categoryId = target.parentId
        continue
      }
      const brand = ensureBrand(brands, item.card.brand)
      const seller = ensureSeller(sellers, brand)
      const id = `sub-${target.code}-${item.card.sku}`
      const imageUrl = item.hasImage ? `/images/subcategories/${item.card.sku}.jpg` : '/images/photos/urun-elektronik.jpg'
      const product = {
        id,
        sku: item.card.sku,
        slug: item.card.href,
        name: item.card.name,
        description: `${item.card.name}, Pazarama ${target.name} vitrininden alınmış üründür.`,
        brandId: brand.id,
        categoryId: target.parentId,
        subcategoryCodes: [target.code],
        sellerId: seller.id,
        priceKurus: item.card.sale,
        compareAtKurus: item.card.list,
        rating: item.card.rating,
        reviewCount: item.card.reviewCount || 12 + item.index,
        isDeal: Boolean(item.card.list),
        isNew: item.index < 2,
        imageUrl,
        images: [imageUrl],
        variants: [{ id: `${id}-standart`, color: 'Standart', size: 'Standart', stock: 8 }],
      }
      products.push(product)
      bySku.set(String(item.card.sku), product)
    }
    progress.done[target.path] = { ok: true, count: cards.length, code: target.code }
    completed += 1
    if (completed % 10 === 0) await persist()
    else writeFileSync(progressFile, `${JSON.stringify(progress)}\n`)
    console.log(`${target.code} ${target.path}: ${cards.length}`)
  })
}, CONCURRENCY)

const subcategories = [...new Map(targets.map((item) => [item.code, {
  code: item.code,
  name: item.name,
  parentId: item.parentId,
  path: item.path.startsWith('/') && item.path.split('/').filter(Boolean).length === 1 ? item.path : `/${item.path.split('/').filter(Boolean).pop()}`,
}])).values()]

await persist(true)
save('subcategories.json', subcategories, true)

const petHtml = join(tmpDir, 'pet-shop-parent.html')
if (await curl('https://www.pazarama.com/pet-shop-k-K11228', petHtml, 'text/html,*/*;q=0.1')) {
  const petCards = parseCards(readFileSync(petHtml, 'utf8'), 12)
  for (const [index, card] of petCards.entries()) {
    const existing = bySku.get(String(card.sku))
    if (existing) {
      existing.categoryId = 'petshop'
      continue
    }
    const imageFile = join(publicDir, `${card.sku}.jpg`)
    if (!isImageFile(imageFile)) {
      await downloadImage(card.img, imageFile)
    }
    const brand = ensureBrand(brands, card.brand)
    const seller = ensureSeller(sellers, brand)
    const id = `sub-11228-${card.sku}`
    const imageUrl = isImageFile(imageFile) ? `/images/subcategories/${card.sku}.jpg` : '/images/photos/urun-elektronik.jpg'
    const product = {
      id,
      sku: card.sku,
      slug: card.href,
      name: card.name,
      description: `${card.name}, Pazarama Pet Shop vitrininden alınmış üründür.`,
      brandId: brand.id,
      categoryId: 'petshop',
      subcategoryCodes: [],
      sellerId: seller.id,
      priceKurus: card.sale,
      compareAtKurus: card.list,
      rating: card.rating,
      reviewCount: card.reviewCount || 12 + index,
      isDeal: Boolean(card.list),
      isNew: index < 2,
      imageUrl,
      images: [imageUrl],
      variants: [{ id: `${id}-standart`, color: 'Standart', size: 'Standart', stock: 8 }],
    }
    products.push(product)
    bySku.set(String(card.sku), product)
  }
  save('products.json', products, true)
  save('brands.json', brands, true)
  save('sellers.json', sellers, true)
  console.log(`petshop parent: ${petCards.length}`)
}

const ok = Object.values(progress.done).filter((item) => item.ok).length
const fail = Object.values(progress.done).filter((item) => !item.ok).length
console.log(JSON.stringify({
  products: products.length,
  brands: brands.length,
  sellers: sellers.length,
  subcategories: subcategories.length,
  ok,
  fail,
}, null, 2))
