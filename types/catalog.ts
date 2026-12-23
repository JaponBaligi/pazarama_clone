export interface Brand {
  id: string
  slug: string
  name: string
}

export interface Category {
  id: string
  slug: string
  name: string
  parentId: string | null
}

export interface Seller {
  id: string
  slug: string
  name: string
}

export interface ProductVariant {
  id: string
  color: string
  size: string
  stock: number
}

export interface Product {
  id: string
  sku: string
  slug: string
  name: string
  description: string
  brandId: string
  categoryId: string
  subcategoryCodes?: string[]
  sellerId: string
  priceKurus: number
  compareAtKurus: number | null
  rating: number
  reviewCount: number
  isDeal: boolean
  isNew: boolean
  imageUrl: string
  images: string[]
  variants: ProductVariant[]
  brand: Brand | null
  category: Category | null
  seller: Seller | null
}

export interface Campaign {
  id: string
  slug: string
  title: string
  description: string
  productIds: string[]
  items?: Product[]
}

export type BannerGroup = 'avantajli' | 'ev-yasam' | 'anne-bebek' | 'elektronik' | 'moda' | 'banka'

export interface Banner {
  id: string
  title: string
  subtitle: string
  href: string
  imageUrl: string
  placement?: 'hero' | 'shortcut' | 'side' | 'side-promo' | 'popular-store' | 'sponsored' | 'sponsored-brand'
  group?: BannerGroup | string
}

export interface FacetOption {
  slug?: string
  name: string
  count: number
}

export interface Facets {
  brands: FacetOption[]
  colors: FacetOption[]
  sizes: FacetOption[]
}

export interface CmsPage {
  slug: string
  title: string
  body: string
}
