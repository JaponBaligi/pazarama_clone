import fs from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const scrapePath = process.argv[2]
if (!scrapePath) {
  console.error('Usage: node scripts/normalize-home-sponsored-scrape.mjs <cdp-or-cards.json>')
  process.exit(1)
}

const raw = JSON.parse(fs.readFileSync(scrapePath, 'utf8'))
const cards =
  raw.cards ||
  raw.result?.value?.cards ||
  raw.value?.cards ||
  []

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

function slugFromHref(href) {
  if (!href) return null
  return href.split('?')[0].replace(/^\//, '')
}

function brandFromHref(href) {
  const m = String(href || '').match(/[?&]magaza=([^&]+)/i)
  if (!m) return { brand: null, brandSlug: null }
  const brandSlug = decodeURIComponent(m[1]).toLowerCase()
  const brand = brandSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
  return { brand, brandSlug }
}

function pricesFromTexts(texts, fallbackPrice, fallbackCompare) {
  const list = texts || []
  const sepetteIdx = list.findIndex((t) => /^Sepette$/i.test(t))
  if (sepetteIdx >= 0) {
    const sale = parseKurus(list[sepetteIdx + 1])
    const listPrice = parseKurus(list[sepetteIdx - 1])
    if (sale != null) {
      return {
        priceKurus: sale,
        compareAtKurus: listPrice != null && listPrice > sale ? listPrice : null,
      }
    }
  }
  const a = parseKurus(fallbackPrice)
  const b = parseKurus(fallbackCompare)
  // Live often puts list first, sale second when Sepette missing
  if (a != null && b != null) {
    return a > b
      ? { priceKurus: b, compareAtKurus: a }
      : { priceKurus: a, compareAtKurus: b > a ? b : null }
  }
  return { priceKurus: a, compareAtKurus: b }
}

function isMetaLine(t) {
  const s = String(t || '').trim()
  if (!s) return true
  if (/^Sepette$/i.test(s)) return true
  if (/^Son 10 Günün/i.test(s)) return true
  if (/sepetinde|Tükeniyor|Ücretsiz Teslimat|inceledi|favoriledi/i.test(s)) return true
  if (/^(Plus ile|Reklam|Tümü)\b/i.test(s)) return true
  if (/^\d+%/.test(s)) return true
  // price lines: "660,00 TL" / "₺561,00" — not product titles containing "Atlet"
  if (/^\d{1,3}(\.\d{3})*,\d{2}\s*TL$/i.test(s)) return true
  if (/^₺?\s*\d/.test(s) && /TL|₺/.test(s) && s.length < 24) return true
  return false
}

function productName(card) {
  const texts = card.texts || []
  const fromTexts = texts.find((t) => t.length > 12 && !isMetaLine(t))
  if (fromTexts) return fromTexts
  if (card.name && !isMetaLine(card.name)) return card.name
  return fromTexts || card.name || 'Ürün'
}

const products = cards
  .map((c, i) => {
    const { priceKurus, compareAtKurus } = pricesFromTexts(
      c.texts,
      c.priceLabel,
      c.compareAtLabel
    )
    let plusKurus = parseKurus(c.plusRaw)
    if (plusKurus == null && priceKurus != null) plusKurus = Math.round(priceKurus * 0.95)
    const discountPercent =
      compareAtKurus && priceKurus && compareAtKurus > priceKurus
        ? Math.floor((1 - priceKurus / compareAtKurus) * 100 + 1e-9)
        : null
    const { brand, brandSlug } = brandFromHref(c.href)
    const sku = c.sku ? `LIVE-${c.sku}` : `LIVE-sponsored-${i}`
    return {
      id: `live-sponsored-${c.sku || i}`,
      sku: String(sku).slice(0, 64),
      slug: slugFromHref(c.href),
      name: productName(c),
      brand,
      brandSlug,
      imageUrl: c.imageUrl,
      priceKurus,
      compareAtKurus,
      priceLabel: priceKurus != null ? formatTry(priceKurus) : c.priceLabel || null,
      compareAtLabel: compareAtKurus != null ? formatTry(compareAtKurus) : null,
      plusPriceKurus: plusKurus,
      plusPriceLabel: plusKurus != null ? formatTry(plusKurus) : null,
      discountPercent,
      socialProof:
        (c.texts || []).find((t) => /sepetinde|Tükeniyor|Ücretsiz Teslimat/i.test(t)) ||
        c.socialProof ||
        null,
      isDeal: true,
      freeShipping: /Ücretsiz Teslimat/i.test((c.texts || []).join(' ') + (c.socialProof || '')),
      liveHref: c.href,
      stamps: c.stamps || [],
      defaultVariantId: null,
    }
  })
  .filter((p) => p.name && p.imageUrl && p.slug)

const liveJson = {
  scrapedAt: '2026-11-13',
  shelves: [
    {
      key: 'sponsored-one-cikan-urunler',
      title: 'Öne Çıkan Ürünler',
      tumuTo: '/firsatlar',
      productCount: products.length,
      reklam: true,
    },
  ],
  products: {
    'sponsored-one-cikan-urunler': products,
  },
}

const outLive = join(root, 'client/src/data/homeSponsoredShelfProducts.live.json')
const outJs = join(root, 'client/src/data/homeSponsoredShelfProducts.js')
fs.writeFileSync(outLive, JSON.stringify(liveJson, null, 2))
fs.writeFileSync(
  outJs,
  `/** Auto-generated from live CDP scrape. Re-run scripts/normalize-home-sponsored-scrape.mjs */\nexport const homeSponsoredShelfProducts = ${JSON.stringify(products, null, 2)}\n`
)

console.log(`sponsored: ${products.length}`)
console.log(products.slice(0, 3).map((p) => `${p.priceLabel} / ${p.compareAtLabel} — ${p.name.slice(0, 50)}`).join('\n'))
console.log('...')
console.log(products.slice(-2).map((p) => `${p.priceLabel} — ${p.name.slice(0, 50)}`).join('\n'))
