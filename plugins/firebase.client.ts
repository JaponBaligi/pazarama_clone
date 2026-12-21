import { initializeApp, getApps } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const ready = Boolean(
    config.public.firebaseApiKey &&
      config.public.firebaseAuthDomain &&
      config.public.firebaseProjectId &&
      config.public.firebaseAppId
  )

  let auth: Auth | null = null
  let db: Firestore | null = null

  if (ready) {
    const app = getApps()[0] || initializeApp({
      apiKey: String(config.public.firebaseApiKey),
      authDomain: String(config.public.firebaseAuthDomain),
      projectId: String(config.public.firebaseProjectId),
      storageBucket: String(config.public.firebaseStorageBucket),
      messagingSenderId: String(config.public.firebaseMessagingSenderId),
      appId: String(config.public.firebaseAppId),
    })
    auth = getAuth(app)
    db = getFirestore(app)
  }

  return {
    provide: {
      firebaseReady: ready,
      firebaseAuth: auth,
      firebaseDb: db,
    },
  }
})
