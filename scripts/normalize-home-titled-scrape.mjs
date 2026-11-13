import fs from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cdpPath =
  'C:/Users/panko/.cursor/browser-logs/cdp-response-Runtime.evaluate-2026-11-12T22-59-43-289Z.json'

const raw = JSON.parse(fs.readFileSync(cdpPath, 'utf8'))
const titled = raw.result?.value?.titled || []

function parseKurus(label) {
  if (!label) return null
  const cleaned = String(label)
    .replace(/Plus ile\s*/i, '')
    .replace(/[^0-9,.]/g, '')
  const norm = cleaned.includes(',')
    ? cleaned.replace(/\./g, '').replace(',', '.')
    : cleaned
  const n = Number(norm)
  return Number.isFinite(n) ? Math.round(n * 100) : null
}

function formatTry(kurus) {
  if (kurus == null) return null
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(kurus / 100)
}

function slugFromHref(href, name, sku) {
  if (href) {
    const p = href.split('?')[0].replace(/^\//, '')
    if (p) return p
  }
  const base = String(name || 'urun')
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
  return sku ? `${base}-p-${sku}` : base
}

function keyFromTitle(title) {
  const t = String(title || '').toLowerCase()
  if (t.includes('koton')) return 'koton'
  if (t.includes('öne çıkanlar') || t.includes('one cikanlar')) return 'one-cikanlar'
  return t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
}

const shelvesMeta = []
const productsByKey = {}

for (const s of titled) {
  // Skip tabbed grid — handled by FeaturedCategoriesShelf
  if (s.hasWrapGrid || /kategoriler/i.test(s.title || '')) continue
  if (!s.cards?.length) continue

  const key = keyFromTitle(s.title)
  let tumuTo = s.tumuHref ? s.tumuHref.split('?')[0] : null
  if (key === 'koton') tumuTo = '/magaza/koton'
  if (key === 'one-cikanlar' && !tumuTo) tumuTo = '/firsatlar'

  const products = s.cards
    .map((c, i) => {
      const priceKurus =
        parseKurus(c.priceLabel) || parseKurus((c.texts || []).find((t) => /\d.*TL/.test(t)))
      const compareAtKurus = parseKurus(c.compareAtLabel)
      let plusKurus = parseKurus(c.plusRaw)
      if (plusKurus == null && priceKurus != null) plusKurus = Math.round(priceKurus * 0.95)
      const discountPercent =
        compareAtKurus && priceKurus && compareAtKurus > priceKurus
          ? Math.floor((1 - priceKurus / compareAtKurus) * 100 + 1e-9)
          : null
      return {
        id: `live-${key}-${c.sku || i}`,
        sku: c.sku ? `LIVE-${c.sku}` : `LIVE-${key}-${i}`,
        slug: slugFromHref(c.href, c.name, c.sku),
        name: c.name,
        brand: key === 'koton' ? 'Koton' : null,
        brandSlug: key === 'koton' ? 'koton' : null,
        imageUrl: c.imageUrl,
        priceKurus,
        compareAtKurus,
        priceLabel: priceKurus != null ? formatTry(priceKurus) : c.priceLabel || null,
        compareAtLabel:
          compareAtKurus != null ? formatTry(compareAtKurus) : c.compareAtLabel || null,
        plusPriceKurus: plusKurus,
        plusPriceLabel: plusKurus != null ? formatTry(plusKurus) : null,
        discountPercent,
        socialProof: c.socialProof,
        isDeal: true,
        freeShipping: /Ücretsiz Teslimat/i.test(c.socialProof || ''),
        liveHref: c.href,
        stamps: c.stamps || [],
        defaultVariantId: null,
      }
    })
    .filter((p) => p.name && p.imageUrl)

  productsByKey[key] = products
  shelvesMeta.push({
    key,
    title: s.title,
    tumuTo,
    tumuHrefLive: s.tumuHref,
    productCount: products.length,
    y: s.y,
  })
}

const liveJson = {
  scrapedAt: '2026-11-13',
  shelves: shelvesMeta,
  products: productsByKey,
}

fs.writeFileSync(
  join(root, 'client/src/data/homeTitledShelfProducts.live.json'),
  JSON.stringify(liveJson, null, 2)
)

fs.writeFileSync(
  join(root, 'client/src/data/homeTitledShelfProducts.js'),
  `/** Auto-generated from live CDP titled carousels. Re-run scripts/normalize-home-titled-scrape.mjs */\nexport const homeTitledShelfProducts = ${JSON.stringify(productsByKey, null, 2)}\n`
)

console.log(shelvesMeta.map((m) => `${m.key}: ${m.productCount} — ${m.title}`).join('\n'))
console.log('koton[0]', productsByKey.koton?.[0]?.name)
console.log('one-cikanlar[0]', productsByKey['one-cikanlar']?.[0]?.name)
