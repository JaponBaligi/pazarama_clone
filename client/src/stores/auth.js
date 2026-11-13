import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api, getToken, setToken } from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(getToken())
  const isLoggedIn = computed(() => Boolean(token.value && user.value))

  async function login(email, password) {
    const data = await api.post('/auth/login', { email, password })
    token.value = data.token
    user.value = data.user
    setToken(data.token)
    return data.user
  }

  async function register(payload) {
    const data = await api.post('/auth/register', payload)
    token.value = data.token
    user.value = data.user
    setToken(data.token)
    return data.user
  }

  async function fetchMe() {
    if (!token.value) return null
    try {
      const data = await api.get('/auth/me')
      user.value = data.user
      return data.user
    } catch {
      logout()
      return null
    }
  }

  function logout() {
    user.value = null
    token.value = null
    setToken(null)
  }

  return { user, token, isLoggedIn, login, register, fetchMe, logout }
})
