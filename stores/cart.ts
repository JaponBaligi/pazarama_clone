import { defineStore } from 'pinia'
import type { CartItem } from '~/types/commerce'
import type { Product, ProductVariant } from '~/types/catalog'
import { readJson, writeJson } from '~/utils/localDb'

const GUEST_KEY = 'pz_guest_cart'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const loaded = ref(false)
  const loadError = ref('')
  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotalKurus = computed(() => items.value.reduce((sum, item) => sum + item.priceKurus * item.quantity, 0))

  function readGuest(): CartItem[] {
    return readJson<CartItem[]>(GUEST_KEY, [])
  }

  function writeGuest() {
    writeJson(GUEST_KEY, items.value)
  }

  async function persist() {
    const auth = useAuthStore()
    if (auth.profile) {
      await useUserData().saveCart(auth.profile.uid, items.value)
      return
    }
    writeGuest()
  }

  async function hydrate() {
    loadError.value = ''
    try {
      const auth = useAuthStore()
      if (auth.profile) {
        const saved = await useUserData().loadCart(auth.profile.uid)
        const guest = readGuest()
        if (guest.length) {
          const merged = [...saved]
          for (const item of guest) {
            const existing = merged.find((entry) => entry.variantId === item.variantId)
            if (existing) existing.quantity += item.quantity
            else merged.push(item)
          }
          items.value = merged.map((item) => ({ ...item, imageUrl: catalogPhoto(item.imageUrl, item.productId) }))
          writeJson(GUEST_KEY, [])
          await persist()
        } else {
          items.value = saved.map((item) => ({ ...item, imageUrl: catalogPhoto(item.imageUrl, item.productId) }))
          if (saved.some((item, index) => item.imageUrl !== items.value[index]?.imageUrl)) await persist()
        }
      } else {
        const guest = readGuest()
        items.value = guest.map((item) => ({ ...item, imageUrl: catalogPhoto(item.imageUrl, item.productId) }))
        if (guest.some((item, index) => item.imageUrl !== items.value[index]?.imageUrl)) writeGuest()
      }
    } catch (err) {
      loadError.value = err instanceof Error ? err.message : 'Sepet yüklenemedi.'
    } finally {
      loaded.value = true
    }
  }

  async function add(product: Product, variant: ProductVariant, quantity = 1) {
    const existing = items.value.find((item) => item.variantId === variant.id)
    if (existing) {
      existing.quantity += quantity
      existing.imageUrl = catalogPhoto(product.imageUrl, product.id)
    }
    else {
      items.value.push({
        id: variant.id,
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        imageUrl: catalogPhoto(product.imageUrl, product.id),
        color: variant.color,
        size: variant.size,
        quantity,
        priceKurus: product.priceKurus,
        stock: variant.stock,
      })
    }
    await persist()
  }

  async function updateQty(id: string, quantity: number) {
    const item = items.value.find((entry) => entry.id === id)
    if (!item) return
    item.quantity = Math.max(1, quantity)
    await persist()
  }

  async function remove(id: string) {
    items.value = items.value.filter((item) => item.id !== id)
    await persist()
  }

  async function clear() {
    items.value = []
    await persist()
  }

  return { items, loaded, loadError, itemCount, subtotalKurus, hydrate, add, updateQty, remove, clear, persist }
})
