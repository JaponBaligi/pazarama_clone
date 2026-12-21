import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

declare module '#app' {
  interface NuxtApp {
    $firebaseReady: boolean
    $firebaseAuth: Auth | null
    $firebaseDb: Firestore | null
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $firebaseReady: boolean
    $firebaseAuth: Auth | null
    $firebaseDb: Firestore | null
  }
}

export {}
