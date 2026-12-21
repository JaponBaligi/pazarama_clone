import { defineStore } from 'pinia'
import type { ToastMessage } from '~/types/commerce'

export const useUiStore = defineStore('ui', () => {
  const miniCartOpen = ref(false)
  const mobileMenuOpen = ref(false)
  const loginModalOpen = ref(false)
  const filterDrawerOpen = ref(false)
  const addressModalOpen = ref(false)
  const editingAddressId = ref<string | null>(null)
  const checkoutStep = ref(1)
  const quickViewProductId = ref<string | null>(null)
  const toasts = ref<ToastMessage[]>([])

  function toast(text: string, tone: ToastMessage['tone'] = 'info') {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    toasts.value.push({ id, text, tone })
    setTimeout(() => {
      toasts.value = toasts.value.filter((item) => item.id !== id)
    }, 2800)
  }

  return {
    miniCartOpen,
    mobileMenuOpen,
    loginModalOpen,
    filterDrawerOpen,
    addressModalOpen,
    editingAddressId,
    checkoutStep,
    quickViewProductId,
    toasts,
    toast,
  }
})
