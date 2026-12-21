import { addDoc, collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { Address, CartItem, Order, Review, UserProfile } from '~/types/commerce'
import { readJson, writeJson } from '~/utils/localDb'

interface DemoUserRecord {
  profile: UserProfile
  password: string
}

const KEYS = {
  users: 'pz_demo_users',
  session: 'pz_demo_session',
  carts: 'pz_demo_carts',
  favorites: 'pz_demo_favorites',
  addresses: 'pz_demo_addresses',
  orders: 'pz_demo_orders',
  reviews: 'pz_demo_reviews',
}

function firebaseDb() {
  return useNuxtApp().$firebaseDb
}

export function useUserData() {
  function listDemoUsers() {
    return readJson<DemoUserRecord[]>(KEYS.users, [])
  }

  function findDemoUser(email: string) {
    return listDemoUsers().find((item) => item.profile.email.toLocaleLowerCase('tr-TR') === email.toLocaleLowerCase('tr-TR')) || null
  }

  function saveDemoUser(record: DemoUserRecord) {
    const users = listDemoUsers().filter((item) => item.profile.uid !== record.profile.uid)
    users.push(record)
    writeJson(KEYS.users, users)
  }

  function readSessionUid() {
    return readJson<string | null>(KEYS.session, null)
  }

  function writeSessionUid(uid: string | null) {
    if (!uid) {
      if (import.meta.client) localStorage.removeItem(KEYS.session)
      return
    }
    writeJson(KEYS.session, uid)
  }

  async function loadProfile(uid: string): Promise<UserProfile | null> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDoc(doc(db, 'users', uid))
      return snap.exists() ? (snap.data() as UserProfile) : null
    }
    return listDemoUsers().find((item) => item.profile.uid === uid)?.profile || null
  }

  async function saveProfile(profile: UserProfile) {
    const db = firebaseDb()
    if (db) {
      await setDoc(doc(db, 'users', profile.uid), profile)
      return
    }
    const existing = listDemoUsers().find((item) => item.profile.uid === profile.uid)
    saveDemoUser({ profile, password: existing?.password || '' })
  }

  async function loadCart(uid: string): Promise<CartItem[]> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDoc(doc(db, 'carts', uid))
      return snap.exists() ? ((snap.data().items as CartItem[]) || []) : []
    }
    return readJson<Record<string, CartItem[]>>(KEYS.carts, {})[uid] || []
  }

  async function saveCart(uid: string, items: CartItem[]) {
    const db = firebaseDb()
    if (db) {
      await setDoc(doc(db, 'carts', uid), { items })
      return
    }
    const carts = readJson<Record<string, CartItem[]>>(KEYS.carts, {})
    carts[uid] = items
    writeJson(KEYS.carts, carts)
  }

  async function loadFavoriteIds(uid: string): Promise<string[]> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDoc(doc(db, 'favorites', uid))
      return snap.exists() ? ((snap.data().ids as string[]) || []) : []
    }
    return readJson<Record<string, string[]>>(KEYS.favorites, {})[uid] || []
  }

  async function saveFavoriteIds(uid: string, ids: string[]) {
    const db = firebaseDb()
    if (db) {
      await setDoc(doc(db, 'favorites', uid), { ids })
      return
    }
    const favorites = readJson<Record<string, string[]>>(KEYS.favorites, {})
    favorites[uid] = ids
    writeJson(KEYS.favorites, favorites)
  }

  async function loadAddresses(uid: string): Promise<Address[]> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDoc(doc(db, 'addresses', uid))
      return snap.exists() ? ((snap.data().items as Address[]) || []) : []
    }
    return readJson<Record<string, Address[]>>(KEYS.addresses, {})[uid] || []
  }

  async function saveAddresses(uid: string, items: Address[]) {
    const db = firebaseDb()
    if (db) {
      await setDoc(doc(db, 'addresses', uid), { items })
      return
    }
    const addresses = readJson<Record<string, Address[]>>(KEYS.addresses, {})
    addresses[uid] = items
    writeJson(KEYS.addresses, addresses)
  }

  async function listOrders(uid: string): Promise<Order[]> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
      return snap.docs.map((item) => ({ id: item.id, ...item.data() } as Order))
    }
    return readJson<Order[]>(KEYS.orders, []).filter((item) => item.userId === uid)
  }

  async function getOrder(uid: string, orderNumber: string): Promise<Order | null> {
    const orders = await listOrders(uid)
    return orders.find((item) => item.orderNumber === orderNumber) || null
  }

  async function createOrder(payload: Omit<Order, 'id'>): Promise<Order> {
    const db = firebaseDb()
    if (db) {
      const created = await addDoc(collection(db, 'orders'), payload)
      return { id: created.id, ...payload }
    }
    const order: Order = { id: `local-${Date.now()}`, ...payload }
    writeJson(KEYS.orders, [...readJson<Order[]>(KEYS.orders, []), order])
    return order
  }

  async function listReviewsByUser(uid: string): Promise<Review[]> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDocs(query(collection(db, 'reviews'), where('userId', '==', uid)))
      return snap.docs.map((item) => ({ id: item.id, ...item.data() } as Review))
    }
    return readJson<Review[]>(KEYS.reviews, []).filter((item) => item.userId === uid)
  }

  async function listReviewsByProduct(productId: string): Promise<Review[]> {
    const db = firebaseDb()
    if (db) {
      const snap = await getDocs(query(collection(db, 'reviews'), where('productId', '==', productId)))
      return snap.docs.map((item) => ({ id: item.id, ...item.data() } as Review))
    }
    return readJson<Review[]>(KEYS.reviews, []).filter((item) => item.productId === productId)
  }

  async function createReview(payload: Omit<Review, 'id'>): Promise<Review> {
    const db = firebaseDb()
    if (db) {
      const created = await addDoc(collection(db, 'reviews'), payload)
      return { id: created.id, ...payload }
    }
    const review: Review = { id: `local-${Date.now()}`, ...payload }
    writeJson(KEYS.reviews, [...readJson<Review[]>(KEYS.reviews, []), review])
    return review
  }

  return {
    findDemoUser,
    saveDemoUser,
    readSessionUid,
    writeSessionUid,
    loadProfile,
    saveProfile,
    loadCart,
    saveCart,
    loadFavoriteIds,
    saveFavoriteIds,
    loadAddresses,
    saveAddresses,
    listOrders,
    getOrder,
    createOrder,
    listReviewsByUser,
    listReviewsByProduct,
    createReview,
  }
}
