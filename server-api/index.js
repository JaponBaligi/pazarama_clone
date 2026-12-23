import cors from 'cors'
import express from 'express'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dataDir = join(__dirname, 'data')

function load(name) {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8'))
}

const categories = load('categories.json')
const brands = load('brands.json')
const sellers = load('sellers.json')
const products = load('products.json')
const campaigns = load('campaigns.json')
const banners = load('banners.json')
const suggestions = load('suggestions.json')
const cms = load('cms.json')

const brandMap = Object.fromEntries(brands.map((item) => [item.id, item]))
const categoryMap = Object.fromEntries(categories.map((item) => [item.id, item]))
const sellerMap = Object.fromEntries(sellers.map((item) => [item.id, item]))

function decorate(product) {
  return {
    ...product,
    brand: brandMap[product.brandId] || null,
    category: categoryMap[product.categoryId] || null,
    seller: sellerMap[product.sellerId] || null,
  }
}

function fail(res, status, error, code) {
  return res.status(status).json({ error, code })
}

function normalizeLookup(value) {
  const raw = String(value || '')
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

function findProduct(id) {
  const wanted = normalizeLookup(id)
  return products.find((item) => (
    item.id === id
    || item.sku === id
    || item.slug === id
    || normalizeLookup(item.id) === wanted
    || normalizeLookup(item.sku) === wanted
    || normalizeLookup(item.slug) === wanted
  ))
}

function paginate(list, query) {
  const page = Math.max(1, Number(query.page) || 1)
  const pageSize = Math.min(48, Math.max(1, Number(query.pageSize) || 12))
  const start = (page - 1) * pageSize
  return {
    items: list.slice(start, start + pageSize).map(decorate),
    page,
    pageSize,
    total: list.length,
    totalPages: Math.max(1, Math.ceil(list.length / pageSize)),
  }
}

function foldText(value) {
  return String(value || '')
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ş', 's')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
}

function productHaystack(item) {
  return foldText(`${item.name} ${item.description} ${brandMap[item.brandId]?.name || ''} ${sellerMap[item.sellerId]?.name || ''}`)
}

function tokenHits(hay, token) {
  if (hay.includes(token)) return true
  const plural = token.replace(/(ler|lar)$/i, '')
  return plural !== token && plural.length >= 4 && hay.includes(plural)
}

function matchesQuery(item, raw) {
  const q = foldText(raw).trim()
  if (!q) return true
  const hay = productHaystack(item)
  if (hay.includes(q)) return true
  const stop = new Set(['ve', 'veya', 'ile', 'icin', 'urunleri', 'urunler', 'aksesuarlari', 'aksesuar', 'fiyat', 'fiyatlari'])
  const tokens = q.split(/\s+/).filter((token) => token && !stop.has(token))
  if (!tokens.length) return false
  if (tokens.length <= 2) return tokens.every((token) => tokenHits(hay, token))
  return tokens.some((token) => token.length >= 4 && tokenHits(hay, token))
}

function filterProducts(query) {
  let list = [...products]
  const q = String(query.q || '').trim()
  if (q) list = list.filter((item) => matchesQuery(item, q))
  if (query.category) list = list.filter((item) => item.categoryId === query.category || categoryMap[item.categoryId]?.slug === query.category)
  if (query.subcategory) {
    const wanted = String(query.subcategory)
    list = list.filter((item) => (item.subcategoryCodes || []).includes(wanted))
  }
  if (query.brand) {
    const wanted = String(query.brand).split(',').filter(Boolean)
    list = list.filter((item) => wanted.includes(item.brandId) || wanted.includes(brandMap[item.brandId]?.slug))
  }
  if (query.seller) list = list.filter((item) => item.sellerId === query.seller || sellerMap[item.sellerId]?.slug === query.seller)
  if (query.deal === '1' || query.deal === 'true') list = list.filter((item) => item.isDeal)
  if (query.minPrice) list = list.filter((item) => item.priceKurus >= Number(query.minPrice))
  if (query.maxPrice) list = list.filter((item) => item.priceKurus <= Number(query.maxPrice))
  if (query.color) list = list.filter((item) => item.variants.some((variant) => variant.color === query.color))
  if (query.size) list = list.filter((item) => item.variants.some((variant) => variant.size === query.size))

  switch (query.sort) {
    case 'price_asc':
      list.sort((a, b) => a.priceKurus - b.priceKurus)
      break
    case 'price_desc':
      list.sort((a, b) => b.priceKurus - a.priceKurus)
      break
    case 'rating':
      list.sort((a, b) => b.rating - a.rating)
      break
    case 'newest':
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew))
      break
    default:
      list.sort((a, b) => b.reviewCount - a.reviewCount)
  }
  return list
}

const app = express()
app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000'] }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'catalog-api' })
})

app.get('/api/products', (req, res) => {
  res.json(paginate(filterProducts(req.query), req.query))
})

app.get('/api/products/:id', (req, res) => {
  const product = findProduct(req.params.id)
  if (!product) return fail(res, 404, 'Ürün bulunamadı.', 'PRODUCT_NOT_FOUND')
  res.json(decorate(product))
})

app.get('/api/products/:id/related', (req, res) => {
  const product = findProduct(req.params.id)
  if (!product) return fail(res, 404, 'Ürün bulunamadı.', 'PRODUCT_NOT_FOUND')
  const related = products
    .filter((item) => item.id !== product.id && (item.sellerId === product.sellerId || item.brandId === product.brandId || item.categoryId === product.categoryId))
    .sort((a, b) => {
      const score = (item) => (item.sellerId === product.sellerId ? 4 : 0) + (item.brandId === product.brandId ? 2 : 0) + (item.categoryId === product.categoryId ? 1 : 0)
      return score(b) - score(a)
    })
    .slice(0, 8)
  res.json({ items: related.map(decorate) })
})

app.get('/api/categories', (_req, res) => {
  res.json(categories)
})

app.get('/api/categories/:slug', (req, res) => {
  const category = categories.find((item) => item.slug === req.params.slug || item.id === req.params.slug)
  if (!category) return fail(res, 404, 'Kategori bulunamadı.', 'CATEGORY_NOT_FOUND')
  res.json(category)
})

app.get('/api/brands', (_req, res) => {
  res.json(brands)
})

app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((item) => item.slug === req.params.slug || item.id === req.params.slug)
  if (!brand) return fail(res, 404, 'Marka bulunamadı.', 'BRAND_NOT_FOUND')
  res.json(brand)
})

app.get('/api/sellers', (_req, res) => {
  res.json(sellers)
})

app.get('/api/sellers/:slug', (req, res) => {
  const seller = sellers.find((item) => item.slug === req.params.slug || item.id === req.params.slug)
  if (!seller) return fail(res, 404, 'Mağaza bulunamadı.', 'SELLER_NOT_FOUND')
  res.json(seller)
})

app.get('/api/campaigns', (_req, res) => {
  res.json(campaigns)
})

app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((item) => item.slug === req.params.slug || item.id === req.params.slug)
  if (!campaign) return fail(res, 404, 'Kampanya bulunamadı.', 'CAMPAIGN_NOT_FOUND')
  const items = campaign.productIds.map((id) => products.find((item) => item.id === id)).filter(Boolean).map(decorate)
  res.json({ ...campaign, items })
})

app.get('/api/banners', (_req, res) => {
  res.json(banners)
})

app.get('/api/search', (req, res) => {
  res.json(paginate(filterProducts(req.query), req.query))
})

app.get('/api/suggestions', (req, res) => {
  const q = String(req.query.q || '').toLocaleLowerCase('tr-TR')
  const items = suggestions.filter((item) => !q || item.includes(q)).slice(0, 8)
  res.json({ items })
})

app.get('/api/facets', (req, res) => {
  const list = filterProducts({ ...req.query, sort: undefined })
  const countBy = (keyFn) => {
    const map = new Map()
    for (const item of list) {
      const key = keyFn(item)
      if (!key) continue
      map.set(key, (map.get(key) || 0) + 1)
    }
    return [...map.entries()].map(([name, count]) => ({ name, count }))
  }
  res.json({
    brands: brands.map((brand) => ({ slug: brand.slug, name: brand.name, count: list.filter((item) => item.brandId === brand.id).length })).filter((item) => item.count),
    colors: countBy((item) => item.variants[0]?.color).concat(
      [...new Set(list.flatMap((item) => item.variants.map((variant) => variant.color)))].map((name) => ({
        name,
        count: list.filter((item) => item.variants.some((variant) => variant.color === name)).length,
      }))
    ).filter((item, index, arr) => arr.findIndex((other) => other.name === item.name) === index),
    sizes: [...new Set(list.flatMap((item) => item.variants.map((variant) => variant.size)))].map((name) => ({
      name,
      count: list.filter((item) => item.variants.some((variant) => variant.size === name)).length,
    })),
  })
})

app.get('/api/cms/:slug', (req, res) => {
  const page = cms[req.params.slug]
  if (!page) return fail(res, 404, 'Sayfa bulunamadı.', 'CMS_NOT_FOUND')
  res.json(page)
})

app.use((_req, res) => fail(res, 404, 'Uç bulunamadı.', 'NOT_FOUND'))

const port = Number(process.env.API_PORT || process.env.PORT || 3001)

app.listen(port, () => {
  console.log(`Catalog API http://localhost:${port}`)
})
