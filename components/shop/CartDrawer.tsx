'use client'
import { useCartStore } from '@/store/cartStore'
import Image from 'next/image'
import Link from 'next/link'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } = useCartStore()
  const cartTotal = total()
  const count = itemCount()

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price)

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-charcoal/40 z-50 cart-drawer-overlay transition-opacity duration-400 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-ivory-pure z-50 flex flex-col shadow-2xl transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-lotus-pink/20">
          <div>
            <h2 className="font-cormorant text-2xl font-light italic text-charcoal">Your Bag</h2>
            {count > 0 && (
              <p className="font-jost text-xs text-charcoal-muted tracking-wider">{count} {count === 1 ? 'item' : 'items'}</p>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-charcoal-muted hover:text-charcoal transition-colors"
            aria-label="Close cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-20 h-20 rounded-full bg-lotus-light flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C97A8A" strokeWidth="1.2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
              <p className="font-cormorant text-xl italic text-charcoal">Your bag is empty</p>
              <p className="font-jost text-sm text-charcoal-muted">Add something beautiful.</p>
              <button onClick={closeCart} className="btn-outline mt-2">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 py-4 border-b border-lotus-pink/10 last:border-0">
                  <div className="relative w-20 h-28 shrink-0 bg-lotus-mist overflow-hidden">
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.id}`} onClick={closeCart}>
                      <p className="font-jost text-[10px] tracking-[0.2em] uppercase text-lotus-rose mb-0.5">
                        {item.category === 'ethnic' ? 'Ethnic' : item.category === 'workwear' ? 'Workwear' : 'Sculpt'}
                      </p>
                      <h4 className="font-cormorant text-base font-medium text-charcoal leading-tight hover:text-lotus-rose transition-colors truncate">
                        {item.name}
                      </h4>
                    </Link>
                    <p className="font-jost text-xs text-charcoal-muted mt-0.5">Size: {item.selectedSize}</p>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-lotus-pink/40">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-charcoal-light hover:text-lotus-rose transition-colors font-light text-base"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-jost text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-charcoal-light hover:text-lotus-rose transition-colors font-light text-base"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-cormorant text-base font-medium text-charcoal">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => removeItem(item.id, item.selectedSize)}
                          className="font-jost text-[10px] text-charcoal-muted hover:text-lotus-rose transition-colors tracking-wider uppercase"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-lotus-pink/20 px-6 py-6 bg-ivory space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="font-jost text-sm text-charcoal-muted tracking-wide">Subtotal</span>
              <span className="font-cormorant text-2xl font-medium text-charcoal">{formatPrice(cartTotal)}</span>
            </div>
            <p className="font-jost text-xs text-charcoal-muted">Shipping calculated at checkout. Free above ₹2,500.</p>

            <Link href="/checkout" onClick={closeCart} className="btn-primary w-full">
              Proceed to Checkout
            </Link>
            <button onClick={closeCart} className="w-full font-jost text-xs tracking-[0.2em] uppercase text-charcoal-muted hover:text-lotus-rose transition-colors py-2">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
