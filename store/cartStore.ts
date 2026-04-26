'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product, CartItem } from '@/types'

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, size: string) => void
  removeItem: (id: string, size: string) => void
  updateQuantity: (id: string, size: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product, size: string) => {
        const existing = get().items.find(
          (i) => i.id === product.id && i.selectedSize === size
        )
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.id === product.id && i.selectedSize === size
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
            isOpen: true,
          }))
        } else {
          set((state) => ({
            items: [...state.items, { ...product, quantity: 1, selectedSize: size }],
            isOpen: true,
          }))
        }
      },

      removeItem: (id: string, size: string) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === id && i.selectedSize === size)
          ),
        }))
      },

      updateQuantity: (id: string, size: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(id, size)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id && i.selectedSize === size ? { ...i, quantity } : i
          ),
        }))
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      total: () =>
        get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),

      itemCount: () =>
        get().items.reduce((acc, item) => acc + item.quantity, 0),
    }),
    { name: 'grace-cart' }
  )
)
