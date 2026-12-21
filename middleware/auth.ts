export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  if (!auth.ready && import.meta.client) await auth.init()
  if (!auth.isLoggedIn) {
    return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
  }
})
