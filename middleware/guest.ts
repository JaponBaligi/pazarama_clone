export default defineNuxtRouteMiddleware(async () => {
  const auth = useAuthStore()
  if (!auth.ready && import.meta.client) await auth.init()
  if (auth.isLoggedIn) return navigateTo('/hesabim')
})
