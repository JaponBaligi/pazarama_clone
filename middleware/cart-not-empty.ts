export default defineNuxtRouteMiddleware(async () => {
  const cart = useCartStore()
  if (!cart.loaded && import.meta.client) await cart.hydrate()
  if (!cart.items.length) return navigateTo('/sepet')
})
