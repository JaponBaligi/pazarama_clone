export interface UserProfile {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
}

export interface CartItem {
  id: string
  productId: string
  variantId: string
  name: string
  imageUrl: string
  color: string
  size: string
  quantity: number
  priceKurus: number
  stock: number
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line1: string
  isDefault: boolean
}

export interface OrderItem {
  productId: string
  name: string
  color: string
  size: string
  quantity: number
  priceKurus: number
}

export interface Order {
  id: string
  userId: string
  orderNumber: string
  status: 'confirmed' | 'shipped' | 'delivered'
  deliveryType: 'home' | 'store'
  paymentMethod: 'card' | 'cod'
  address: Address | null
  items: OrderItem[]
  subtotalKurus: number
  shippingKurus: number
  totalKurus: number
  createdAt: string
}

export interface Review {
  id: string
  userId: string
  productId: string
  productName: string
  rating: number
  comment: string
  createdAt: string
}

export interface ToastMessage {
  id: string
  text: string
  tone: 'info' | 'success' | 'error'
}
