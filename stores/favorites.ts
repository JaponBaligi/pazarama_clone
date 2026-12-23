import { defineStore } from 'pinia'
import type { Product } from '~/types/catalog'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  const products = ref<Product[]>([])
  const loading = ref(false)
  const loadError = ref('')

  async function hydrate() {
    const auth = useAuthStore()
    if (!auth.profile) {
      ids.value = []
      products.value = []
      loadError.value = ''
      return
    }
    loading.value = true
    loadError.value = ''
    try {
      ids.value = await useUserData().loadFavoriteIds(auth.profile.uid)
      const api = useApi()
      const loaded = await Promise.all(ids.value.map((id) => api.get<Product>(`/api/products/${id}`).catch(() => null)))
      products.value = loaded.filter((item): item is Product => Boolean(item))
    } catch (err) {
      loadError.value = err instanceof Error ? err.message : 'Favoriler yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  async function toggle(product: Product) {
    const auth = useAuthStore()
    const ui = useUiStore()
    if (!auth.profile) {
      ui.loginModalOpen = true
      ui.toast('Favoriler için giriş yapın.', 'info')
      return
    }
    if (ids.value.includes(product.id)) ids.value = ids.value.filter((id) => id !== product.id)
    else ids.value = [...ids.value, product.id]
    await useUserData().saveFavoriteIds(auth.profile.uid, ids.value)
    await hydrate()
  }

  function has(productId: string) {
    return ids.value.includes(productId)
  }

  return { ids, products, loading, loadError, hydrate, toggle, has }
})
