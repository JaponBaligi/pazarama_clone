import { defineStore } from 'pinia'
import type { Banner, Brand, Category, Product } from '~/types/catalog'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const banners = ref<Banner[]>([])
  const featured = ref<Product[]>([])
  const loaded = ref(false)
  const heroBanners = computed(() => banners.value.filter((item) => item.placement !== 'shortcut' && item.placement !== 'side' && item.placement !== 'side-promo' && item.placement !== 'popular-store' && item.placement !== 'sponsored' && item.placement !== 'sponsored-brand'))
  const shortcuts = computed(() => banners.value.filter((item) => item.placement === 'shortcut'))
  const sideBanners = computed(() => banners.value.filter((item) => item.placement === 'side'))
  const sidePromos = computed(() => banners.value.filter((item) => item.placement === 'side-promo'))
  const popularStores = computed(() => banners.value.filter((item) => item.placement === 'popular-store'))
  const sponsoredShelves = computed(() => banners.value.filter((item) => item.placement === 'sponsored'))
  const sponsoredBanner = computed(() => sponsoredShelves.value[0] || null)

  function sponsoredBrands(group: string) {
    return banners.value.filter((item) => item.placement === 'sponsored-brand' && item.group === group)
  }

  async function hydrateHome() {
    const api = useApi()
    const [categoryList, brandList, bannerList, productList] = await Promise.all([
      api.get<Category[]>('/api/categories'),
      api.get<Brand[]>('/api/brands'),
      api.get<Banner[]>('/api/banners'),
      api.get<{ items: Product[] }>('/api/products?pageSize=12&sort=rating'),
    ])
    categories.value = categoryList
    brands.value = brandList
    banners.value = bannerList
    featured.value = productList.items
    loaded.value = true
    return { categories: categoryList, brands: brandList, banners: bannerList, featured: productList.items }
  }

  return { categories, brands, banners, heroBanners, shortcuts, sideBanners, sidePromos, popularStores, sponsoredShelves, sponsoredBanner, sponsoredBrands, featured, loaded, hydrateHome }
})
