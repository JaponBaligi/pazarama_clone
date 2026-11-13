export const dealsHubChips = [
  { label: 'Tüm Fırsatlar', to: '/firsatlar', image: null },
  { label: 'Moda İndirimleri', to: '/firsatlar/moda', image: null },
  { label: 'Elektronik', to: '/firsatlar/elektronik', image: null },
  { label: 'Süpermarket', to: '/firsatlar/supermarket', image: null },
  { label: 'Ev Yaşam', to: '/firsatlar/ev-yasam', image: null },
]

/** Known live /firsat/:slug titles (home banners + popular stores). */
const knownTitles = {
  sharkninja: 'SharkNinja Fırsatları',
  'adidas-pazaramada-lansmana-ozel-urunleri-kacirma': 'Adidas Lansmana Özel Ürünler',
  'ciftci-kadin-urunlerinde-15-indirim': 'Çiftçi Kadın Ürünlerinde %15 İndirim',
  'soleyde-indirim-firsati': 'Soley İndirim Fırsatları',
  'madame-coco-ev-yasam-firsatlari': 'Madame Coco Ev Yaşam Fırsatları',
  'tac-secili-urunlerde-indirim-firsati': "Taç Seçili Ürünlerde İndirim Fırsatı",
  'kozmetikte-pazarama-plusa-ozel-firsatlar': "Kozmetikte Pazarama Plus'a Özel Fırsatlar",
  'aradigin-dermokozmetik-urunleri': 'Aradığın Dermokozmetik Ürünleri',
  'kurutma-makinesi-2026': 'Kurutma Makinesi Fırsatları',
  'bulasik-makinesi-2026': 'Bulaşık Makinesi Fırsatları',
  'camasir-makinesi-2026': 'Çamaşır Makinesi Fırsatları',
  'l-yapi-market-firsatlari': 'L Yapı Market Fırsatları',
}

function humanizeSlug(slug) {
  if (!slug) return 'Fırsatlar'
  if (knownTitles[slug]) return knownTitles[slug]
  return String(slug)
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export const dealsPages = {
  '': {
    title: 'Fırsatlar',
    filtersOpen: true,
    chips: dealsHubChips,
    defaults: { deal: '1' },
  },
  moda: {
    title: 'Moda Fırsatları',
    filtersOpen: false,
    chips: dealsHubChips,
    defaults: { deal: '1', category: 'moda' },
  },
  elektronik: {
    title: 'Elektronik Fırsatları',
    filtersOpen: false,
    chips: dealsHubChips,
    defaults: { deal: '1', category: 'elektronik' },
  },
  supermarket: {
    title: 'Süpermarket Fırsatları',
    filtersOpen: false,
    chips: dealsHubChips,
    defaults: { deal: '1', category: 'supermarket' },
  },
  'ev-yasam': {
    title: 'Ev Yaşam Fırsatları',
    filtersOpen: false,
    chips: dealsHubChips,
    defaults: { deal: '1', category: 'ev-yasam-yapi-market' },
  },
}

/** Infer catalog brand filter from a live /firsat/:slug when possible. */
function brandFromFirsatSlug(slug) {
  const s = String(slug || '').toLowerCase()
  const known = [
    ['adidas', 'adidas'],
    ['sharkninja', null], // multi-brand deal rail — keep deal:1
    ['madame-coco', 'madame-coco'],
    ['soley', 'soley'],
    ['tac-', 'tac'],
    ['nike', 'nike'],
  ]
  for (const [needle, brand] of known) {
    if (s.includes(needle)) return brand
  }
  return null
}

export function getDealsPage(slug = '') {
  if (dealsPages[slug]) return dealsPages[slug]
  const brand = brandFromFirsatSlug(slug)
  const defaults = brand ? { brand } : { deal: '1' }
  return {
    title: humanizeSlug(slug),
    filtersOpen: true,
    chips: dealsHubChips,
    defaults,
  }
}
