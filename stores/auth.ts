import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import type { UserProfile } from '~/types/commerce'

export const useAuthStore = defineStore('auth', () => {
  const profile = ref<UserProfile | null>(null)
  const ready = ref(false)
  const firebaseReady = computed(() => Boolean(useNuxtApp().$firebaseReady))
  const demoMode = computed(() => !firebaseReady.value)
  const isLoggedIn = computed(() => Boolean(profile.value))

  function requireFirebase() {
    const nuxt = useNuxtApp()
    if (!nuxt.$firebaseReady || !nuxt.$firebaseAuth || !nuxt.$firebaseDb) {
      throw new Error('Firebase yapılandırması eksik. .env dosyasını doldurun.')
    }
    return { auth: nuxt.$firebaseAuth, db: nuxt.$firebaseDb }
  }

  async function loadFirebaseProfile(user: User) {
    const data = useUserData()
    const existing = await data.loadProfile(user.uid)
    if (existing) {
      profile.value = existing
      return
    }
    const next: UserProfile = {
      uid: user.uid,
      email: user.email || '',
      firstName: '',
      lastName: '',
      phone: '',
    }
    await data.saveProfile(next)
    profile.value = next
  }

  async function afterAuth() {
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    await cart.hydrate()
    await favorites.hydrate()
  }

  async function init() {
    if (!import.meta.client) {
      ready.value = true
      return
    }
    const nuxt = useNuxtApp()
    if (!nuxt.$firebaseReady || !nuxt.$firebaseAuth) {
      const data = useUserData()
      const uid = data.readSessionUid()
      profile.value = uid ? await data.loadProfile(uid) : null
      ready.value = true
      return
    }
    await new Promise<void>((resolve) => {
      onAuthStateChanged(nuxt.$firebaseAuth!, async (user) => {
        if (user) await loadFirebaseProfile(user)
        else profile.value = null
        ready.value = true
        resolve()
      })
    })
  }

  async function login(email: string, password: string) {
    if (!firebaseReady.value) {
      const data = useUserData()
      const user = data.findDemoUser(email)
      if (!user || user.password !== password) throw new Error('E-posta veya şifre hatalı.')
      profile.value = user.profile
      data.writeSessionUid(user.profile.uid)
      await afterAuth()
      return
    }
    const { auth } = requireFirebase()
    const cred = await signInWithEmailAndPassword(auth, email, password)
    await loadFirebaseProfile(cred.user)
    await afterAuth()
  }

  async function register(payload: { email: string; password: string; firstName: string; lastName: string; phone: string }) {
    if (!firebaseReady.value) {
      const data = useUserData()
      if (data.findDemoUser(payload.email)) throw new Error('Bu e-posta zaten kayıtlı.')
      const next: UserProfile = {
        uid: `demo-${Date.now()}`,
        email: payload.email,
        firstName: payload.firstName,
        lastName: payload.lastName,
        phone: payload.phone,
      }
      data.saveDemoUser({ profile: next, password: payload.password })
      data.writeSessionUid(next.uid)
      profile.value = next
      await afterAuth()
      return
    }
    const { auth } = requireFirebase()
    const cred = await createUserWithEmailAndPassword(auth, payload.email, payload.password)
    const next: UserProfile = {
      uid: cred.user.uid,
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      phone: payload.phone,
    }
    await useUserData().saveProfile(next)
    profile.value = next
    await afterAuth()
  }

  async function resetPassword(email: string) {
    if (!firebaseReady.value) {
      const user = useUserData().findDemoUser(email)
      if (!user) throw new Error('Bu e-posta ile kayıtlı hesap yok.')
      return
    }
    const { auth } = requireFirebase()
    await sendPasswordResetEmail(auth, email)
  }

  async function updateProfile(patch: Partial<UserProfile>) {
    if (!profile.value) throw new Error('Oturum yok')
    const next = { ...profile.value, ...patch, uid: profile.value.uid, email: profile.value.email }
    await useUserData().saveProfile(next)
    profile.value = next
  }

  async function logout() {
    const nuxt = useNuxtApp()
    if (nuxt.$firebaseAuth) await signOut(nuxt.$firebaseAuth)
    useUserData().writeSessionUid(null)
    profile.value = null
    await useCartStore().hydrate()
    await useFavoritesStore().hydrate()
  }

  return { profile, ready, firebaseReady, demoMode, isLoggedIn, init, login, register, resetPassword, updateProfile, logout }
})
