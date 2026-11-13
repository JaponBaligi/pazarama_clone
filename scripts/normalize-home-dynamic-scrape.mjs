import fs from 'fs'

const raw = JSON.parse(
  fs.readFileSync(
    'C:/Users/panko/.cursor/browser-logs/cdp-response-Runtime.evaluate-2026-11-12T22-52-16-422Z.json',
    'utf8'
  )
)
const shelves = raw.result?.value || raw.result?.result?.value || raw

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

function formatTry(kurus) {
  if (kurus == null) return null
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(kurus / 100)
}

const keyMap = [
  { idx: 0, key: 'bingo-familia', tumuTo: '/supermarket-k-K11' },
  { idx: 1, key: 'lattafa', tumuTo: '/magaza/lattafa-turkiye' },
  { idx: 2, key: 'flormar', tumuTo: '/magaza/flormar' },
  { idx: 4, key: 'yudum', tumuTo: '/supermarket-k-K11' },
  { idx: 5, key: 'einhell', tumuTo: '/elektronik-k-K04' },
]

const productsByKey = {}
const meta = []

for (const m of keyMap) {
  const s = shelves[m.idx]
  if (!s) continue
  const brandHints = [
    'Bingo',
    'Familia',
    'Papia',
    'Lattafa',
    'Flormar',
    'Yudum',
    'Hasata',
    'Einhell',
    'Ameerat',
  ]

  const products = s.cards
    .map((c, i) => {
      const priceKurus =
        parseKurus(c.priceLabel) || parseKurus((c.texts || []).find((t) => /\d.*TL/.test(t)))
      const compareAtKurus = parseKurus(c.compareAtLabel)
      let plusKurus = parseKurus(c.plusRaw || c.plusPriceLabel)
      if (plusKurus == null && priceKurus != null) plusKurus = Math.round(priceKurus * 0.95)
      const slug = slugFromHref(c.href, c.name, c.sku)
      const discountPercent =
        compareAtKurus && priceKurus && compareAtKurus > priceKurus
          ? Math.floor((1 - priceKurus / compareAtKurus) * 100 + 1e-9)
          : null
      const hint =
        brandHints.find((b) => new RegExp(`\\b${b}\\b`, 'i').test(c.name || '')) ||
        s.brands?.[0]?.alt ||
        null
      return {
        id: `live-${m.key}-${c.sku || i}`,
        sku: c.sku ? `LIVE-${c.sku}` : `LIVE-${m.key}-${i}`,
        slug,
        name: c.name,
        brand: hint,
        brandSlug: hint
          ? hint.toLowerCase().replace(/\s+/g, '-')
          : null,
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
        freeShipping:
          /Ücretsiz Teslimat/i.test(c.socialProof || '') || (priceKurus || 0) >= 15000,
        liveHref: c.href,
        stamps: c.stamps || [],
        defaultVariantId: null,
      }
    })
    .filter((p) => p.name && p.imageUrl)

  productsByKey[m.key] = products
  meta.push({
    key: m.key,
    tumuTo: m.tumuTo,
    tumuHrefLive: s.tumuHref,
    bannerImg: s.bgUrl,
    brands: (s.brands || []).map((b) => ({
      alt: b.alt,
      img: b.img,
      to: (b.href || '').replace('https://www.pazarama.com', '') || m.tumuTo,
    })),
    productCount: products.length,
  })
}

const outDir = new URL('../client/src/data/', import.meta.url)
fs.writeFileSync(
  new URL('homeDynamicShelfProducts.live.json', outDir),
  JSON.stringify({ scrapedAt: '2026-11-13', shelves: meta, products: productsByKey }, null, 2)
)

// Also emit a seedable JS module for HomePage import
const js = `/** Auto-generated from live CDP scrape ${new Date().toISOString().slice(0, 10)}. Do not edit by hand — re-run scripts/normalize-home-dynamic-scrape.mjs */
export const homeDynamicShelfProducts = ${JSON.stringify(productsByKey, null, 2)}
`
fs.writeFileSync(new URL('homeDynamicShelfProducts.js', outDir), js)

console.log(meta.map((m) => `${m.key}: ${m.productCount}`).join('\n'))
console.log(
  'bingo[0]',
  productsByKey['bingo-familia'][0]?.name,
  productsByKey['bingo-familia'][0]?.imageUrl?.slice(0, 80)
)
console.log('lattafa[0]', productsByKey.lattafa[0]?.name)
console.log('flormar[0]', productsByKey.flormar[0]?.name)