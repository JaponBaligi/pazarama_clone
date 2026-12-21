export function useAuth() {
  const auth = useAuthStore()
  return {
    profile: computed(() => auth.profile),
    isLoggedIn: computed(() => auth.isLoggedIn),
    login: auth.login,
    register: auth.register,
    logout: auth.logout,
    resetPassword: auth.resetPassword,
  }
}
