import { defineStore } from 'pinia'
import type { Banner, Brand, Category, Product } from '~/types/catalog'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const banners = ref<Banner[]>([])
  const featured = ref<Product[]>([])
  const loaded = ref(false)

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

  return { categories, brands, banners, featured, loaded, hydrateHome }
})
