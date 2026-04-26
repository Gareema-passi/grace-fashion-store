export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: 'ethnic' | 'workwear' | 'sculpt'
  description: string
  shortDesc: string
  images: string[]
  sizes: string[]
  tags: string[]
  featured?: boolean
  isNew?: boolean
  isBestseller?: boolean
  material?: string
  care?: string
}

export interface CartItem extends Product {
  quantity: number
  selectedSize: string
}

export interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, size: string) => void
  removeItem: (id: string, size: string) => void
  updateQuantity: (id: string, size: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  total: number
  itemCount: number
}

export type Category = 'all' | 'ethnic' | 'workwear' | 'sculpt'

export interface Testimonial {
  id: string
  name: string
  location: string
  text: string
  rating: number
  avatar?: string
}
