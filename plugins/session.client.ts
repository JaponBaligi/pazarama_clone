export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', async () => {
    const auth = useAuthStore()
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    await auth.init()
    await cart.hydrate()
    await favorites.hydrate()
  })
})
