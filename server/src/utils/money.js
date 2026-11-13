/** Prices are stored as integer minor units (kuruş). */
export function kurusToLira(kurus) {
  return Number((kurus / 100).toFixed(2))
}

export function formatTry(kurus) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(kurusToLira(kurus))
}

function socialProofLabel(reviewCount) {
  const n = Number(reviewCount) || 0
  if (n >= 1000) return `24 saatte ${(n / 1000).toFixed(1).replace('.', ',')}B+ kişi inceledi!`
  if (n >= 100) return `24 saatte ${n}+ kişi inceledi!`
  const basket = Math.max(3, Math.floor(n / 8) || 3)
  return `${basket} kişinin sepetinde!`
}

export function mapProduct(row) {
  if (!row) return null
  const plusKurus = Math.round(Number(row.price_kurus) * 0.95)
  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    brand: row.brand_name,
    brandSlug: row.brand_slug,
    categoryId: row.category_id,
    categorySlug: row.category_slug,
    categoryName: row.category_name,
    categoryLiveCode: row.category_live_code || null,
    sellerId: row.seller_id,
    sellerName: row.seller_name,
    sellerSlug: row.seller_slug,
    description: row.description,
    priceKurus: row.price_kurus,
    compareAtKurus: row.compare_at_kurus,
    priceLabel: formatTry(row.price_kurus),
    compareAtLabel: row.compare_at_kurus ? formatTry(row.compare_at_kurus) : null,
    plusPriceKurus: plusKurus,
    plusPriceLabel: formatTry(plusKurus),
    discountPercent:
      row.compare_at_kurus && row.compare_at_kurus > row.price_kurus
        ? Math.floor((1 - row.price_kurus / row.compare_at_kurus) * 100 + 1e-9)
        : null,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    socialProof: socialProofLabel(row.review_count),
    gender: row.gender,
    isNew: Boolean(row.is_new),
    isDeal: Boolean(row.is_deal),
    freeShipping: Number(row.price_kurus) >= 15000,
    imageUrl: row.image_url,
    defaultVariantId: row.default_variant_id ?? null,
  }
}
