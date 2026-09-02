export type CategoryId = 'all' | 'ware' | 'textile' | 'incense'

export type ThumbKind =
  | 'bowl'
  | 'cup'
  | 'bag'
  | 'shirt'
  | 'burner'
  | 'stick'
  | 'plate'
  | 'blanket'

export interface Sku {
  id: string
  label: string
}

export interface Product {
  id: string
  name: string
  price: number
  category: Exclude<CategoryId, 'all'>
  desc: string
  skus: Sku[]
  thumb: ThumbKind
  tint: string
}

export interface CartLine {
  productId: string
  skuId: string
  qty: number
  selected: boolean
}

export interface Address {
  name: string
  phone: string
  region: string
  line: string
}

export type OrderStatus = 'unpaid' | 'shipping' | 'done'

export interface OrderItem {
  productId: string
  skuId: string
  name: string
  skuLabel: string
  price: number
  qty: number
  thumb: ThumbKind
  tint: string
}

export interface LogisticsEvent {
  title: string
  desc: string
  timeLabel: string
}

export interface Order {
  id: string
  createdAt: number
  status: OrderStatus
  items: OrderItem[]
  freight: number
  address: Address
  logistics: LogisticsEvent[]
  trackingNo: string
}

export interface CheckoutLine {
  productId: string
  skuId: string
  qty: number
}
