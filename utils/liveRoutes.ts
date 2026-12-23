const categoryByPrefix: Record<string, string> = {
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

export const liveBrandFallbacks: Record<string, string> = {
  penti: '/arama?q=Penti',
  'english-home': '/arama?q=English%20Home',
  'jack-jones': '/arama?q=Jack%20%26%20Jones',
  stanley: '/marka/stanley',
  'the-north-face': '/arama?q=The%20North%20Face',
  bellona: '/arama?q=Bellona',
  tefal: '/marka/tefal',
  dyson: '/arama?q=Dyson',
  'loreal-paris': '/marka/loreal-paris',
  lenovo: '/arama?q=Lenovo',
  lumberjack: '/arama?q=Lumberjack',
  salomon: '/arama?q=Salomon',
  arzum: '/marka/arzum',
  suwen: '/arama?q=Suwen',
  nespresso: '/arama?q=Nespresso',
  goodyear: '/marka/goodyear',
  'harem-altin': '/arama?q=Harem%20Alt%C4%B1n',
  nike: '/arama?q=Nike',
  hotic: '/arama?q=Hoti%C3%A7',
  avon: '/arama?q=Avon',
  eti: '/arama?q=Eti',
  sutas: '/arama?q=S%C3%BCta%C5%9F',
  sleepy: '/marka/sleepy',
  philips: '/marka/philips',
  samsung: '/magaza/samsung-turkiye',
  apple: '/magaza/gurgencler-apple',
  xiaomi: '/magaza/xiaomi-turkiye',
  mavi: '/marka/mavi',
  adidas: '/magaza/adidas',
}

export const liveMegaKeyByCategory: Record<string, string> = {
  elektronik: 'elektronik',
  'ev-yasam': 'ev-yasam-yapi-market',
  'anne-bebek': 'anne-bebek',
  'cep-telefonu': 'cep-telefonu-ve-aksesuar',
  ayakkabi: 'ayakkabi-canta-ve-aksesuar',
  kitap: 'kitap-kirtasiye-hobi-oyuncak',
  kozmetik: 'kisisel-bakim-ve-kozmetik',
  moda: 'moda',
  otomotiv: 'otomobil-motosiklet-ve-aksesuarlari',
  'oyun-konsol': 'oyun-konsol-ve-dijital-servisler',
  spor: 'spor-ve-outdoor',
  supermarket: 'supermarket',
  petshop: 'pet-shop',
}

export function categoryFromLiveCode(code: string): string {
  if (code === '11228' || code.startsWith('11228')) return 'petshop'
  return categoryByPrefix[code.slice(0, 2)] || 'elektronik'
}

export function isLiveParentCategory(code: string): boolean {
  return code.length === 2 || code === '11228'
}

export function titleFromLiveSlug(slug: string): string {
  return slug
    .replace(/-k-K\d+$/i, '')
    .replace(/-p-[A-Za-z0-9]+$/, '')
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1))
    .join(' ')
}

export function subcategorySearchQuery(slug: string): string {
  const stop = new Set(['ve', 'veya', 'ile', 'icin', 'urunleri', 'urunler', 'aksesuarlari', 'aksesuar', 'fiyatlari', 'fiyat'])
  return slug
    .replace(/-k-K\d+$/i, '')
    .split('-')
    .filter((word) => word && !stop.has(word))
    .map((word) => word.replace(/(ler|lar)$/i, ''))
    .slice(0, 3)
    .join(' ')
}

export function liveCategoryCode(slug: string): string | null {
  const match = slug.match(/-k-K(\d+)$/i)
  return match?.[1] || null
}

export function liveProductSku(slug: string): string | null {
  const match = slug.match(/-p-([A-Za-z0-9]+)$/)
  return match?.[1] || null
}

export function searchQueryFromLiveSlug(slug: string): string {
  return slug.replace(/-p-[A-Za-z0-9]+$/, '').replaceAll('-', ' ').trim()
}
