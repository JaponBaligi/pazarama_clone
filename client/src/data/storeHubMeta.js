import { homePopularStores } from './homeTail.js'

function slugFromHref(href) {
  const path = String(href || '').split('?')[0]
  const magaza = path.match(/^\/magaza\/([^/]+)/i)
  if (magaza) return { mode: 'seller', slug: magaza[1].toLowerCase() }
  const bare = path.match(/^\/([a-z0-9-]+)\/?$/i)
  if (bare) return { mode: 'brand', slug: bare[1].toLowerCase() }
  return null
}

function humanizeSlug(slug) {
  return String(slug || '')
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/** Index popular-store logos by seller/brand slug. */
const bySeller = new Map()
const byBrand = new Map()

for (const store of homePopularStores) {
  const parsed = slugFromHref(store.href)
  if (!parsed) continue
  const entry = {
    name: store.name,
    logoImg: store.img || null,
    bannerImg: store.img || null,
  }
  if (parsed.mode === 'seller') bySeller.set(parsed.slug, entry)
  else byBrand.set(parsed.slug, entry)
  // Also allow brand hubs named after the store (e.g. /mavi)
  byBrand.set(parsed.slug, entry)
}

export function getHubMeta(slug = '', mode = 'seller') {
  const key = String(slug || '').toLowerCase()
  const fromMap = mode === 'seller' ? bySeller.get(key) : byBrand.get(key) || bySeller.get(key)
  if (fromMap) {
    return {
      name: fromMap.name,
      logoImg: fromMap.logoImg,
      bannerImg: fromMap.bannerImg,
      rating: '9.7',
      badge: 'Başarılı Satıcı',
      followersLabel: null,
    }
  }
  return {
    name: humanizeSlug(key),
    logoImg: null,
    bannerImg: null,
    rating: '9.5',
    badge: mode === 'seller' ? 'Başarılı Satıcı' : null,
    followersLabel: null,
  }
}
