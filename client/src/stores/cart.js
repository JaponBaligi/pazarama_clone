import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api, setGuestToken } from '@/services/api'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const itemCount = ref(0)
  const subtotalLabel = ref('₺0,00')
  const subtotalKurus = ref(0)

  const count = computed(() => itemCount.value)

  async function refresh() {
    const data = await api.get('/cart')
    items.value = data.items
    itemCount.value = data.itemCount
    subtotalLabel.value = data.subtotalLabel
    subtotalKurus.value = data.subtotalKurus
    if (data.guestToken) setGuestToken(data.guestToken)
    return data
  }

  async function addItem(variantId, quantity = 1) {
    const data = await api.post('/cart/items', { variantId, quantity })
    items.value = data.items
    itemCount.value = data.itemCount
    subtotalLabel.value = data.subtotalLabel
    subtotalKurus.value = data.subtotalKurus
    if (data.guestToken) setGuestToken(data.guestToken)
    return data
  }

  async function updateQty(id, quantity) {
    const data = await api.patch(`/cart/items/${id}`, { quantity })
    items.value = data.items
    itemCount.value = data.itemCount
    subtotalLabel.value = data.subtotalLabel
    subtotalKurus.value = data.subtotalKurus
    return data
  }

  async function removeItem(id) {
    const data = await api.del(`/cart/items/${id}`)
    items.value = data.items
    itemCount.value = data.itemCount
    subtotalLabel.value = data.subtotalLabel
    subtotalKurus.value = data.subtotalKurus
    return data
  }

  return { items, itemCount, subtotalLabel, subtotalKurus, count, refresh, addItem, updateQty, removeItem }
})
