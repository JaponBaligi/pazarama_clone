/**
 * Build a card gallery from explicit images or CDN …-N.ext siblings.
 * Returns unique URL strings; caller may prune 404s via <img @error>.
 */
export function expandGalleryUrls(imageUrl, maxCount = 5) {
  if (!imageUrl) return []
  const primary = String(imageUrl)
  const urls = [primary]
  const m = primary.match(/^(.*-)(\d+)(\.[a-zA-Z0-9]+)(\?.*)?$/)
  if (!m) return urls
  const [, stem, startRaw, ext, query = ''] = m
  const start = Number(startRaw)
  if (!Number.isFinite(start) || start < 1) return urls

  // Prefer a contiguous 1..max sequence when the scrape started mid-index (e.g. -2.jpg).
  const from = 1
  const to = Math.max(start, maxCount)
  for (let i = from; i <= to && urls.length < maxCount; i += 1) {
    const next = `${stem}${i}${ext}${query}`
    if (!urls.includes(next)) urls.push(next)
  }
  return urls.slice(0, maxCount)
}

export function resolveProductGallery(product, maxCount = 5) {
  const listed = product?.images
  if (Array.isArray(listed) && listed.length) {
    return listed
      .map((img) => (typeof img === 'string' ? img : img?.url))
      .filter(Boolean)
  }
  return expandGalleryUrls(product?.imageUrl, maxCount)
}
