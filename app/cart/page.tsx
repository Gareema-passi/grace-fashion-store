'use client'
import { useCartStore } from '@/store/cartStore'
import Image from 'next/image'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCartStore()
  const cartTotal = total()

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price)

  const shipping = cartTotal >= 2500 ? 0 : 199
  const grandTotal = cartTotal + shipping

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div className="w-24 h-24 bg-lotus-light rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C97A8A" strokeWidth="1.2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </div>
          <h1 className="font-cormorant text-4xl italic text-charcoal mb-3">Your bag is empty</h1>
          <p className="font-jost text-sm text-charcoal-muted mb-8">
            Explore our collections and find something you love.
          </p>
          <Link href="/shop" className="btn-primary">
            Discover Collections
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ivory py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="section-subheading mb-2">Review your choices</p>
          <h1 className="section-heading">Shopping Bag</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-0">
            <div className="hidden md:grid grid-cols-12 pb-3 border-b border-lotus-pink/20">
              <p className="col-span-6 font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted">Product</p>
              <p className="col-span-2 text-center font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted">Price</p>
              <p className="col-span-2 text-center font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted">Qty</p>
              <p className="col-span-2 text-right font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted">Total</p>
            </div>

            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="grid grid-cols-12 gap-4 py-6 border-b border-lotus-pink/10 items-center">
                {/* Image + info */}
                <div className="col-span-12 md:col-span-6 flex gap-4 items-start">
                  <div className="relative w-20 h-28 shrink-0 bg-lotus-mist overflow-hidden">
                    <Image src={item.images[0]} alt={item.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-jost text-[10px] tracking-[0.2em] uppercase text-lotus-rose mb-0.5">
                      {item.category === 'ethnic' ? 'Signature Ethnic' : item.category === 'workwear' ? 'Workwear' : 'Body Sculpt'}
                    </p>
                    <Link href={`/product/${item.id}`} className="font-cormorant text-lg font-medium text-charcoal hover:text-lotus-rose transition-colors">
                      {item.name}
                    </Link>
                    <p className="font-jost text-xs text-charcoal-muted mt-0.5">Size: {item.selectedSize}</p>
                    <button
                      onClick={() => removeItem(item.id, item.selectedSize)}
                      className="font-jost text-[10px] text-charcoal-muted hover:text-lotus-rose transition-colors uppercase tracking-wider mt-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-4 md:col-span-2 text-center">
                  <p className="md:hidden font-jost text-[9px] uppercase tracking-wider text-charcoal-muted mb-1">Price</p>
                  <p className="font-cormorant text-lg text-charcoal">{formatPrice(item.price)}</p>
                </div>

                {/* Qty */}
                <div className="col-span-4 md:col-span-2 flex justify-center">
                  <div className="flex items-center border border-lotus-pink/40">
                    <button
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-charcoal-light hover:text-lotus-rose transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-jost text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-charcoal-light hover:text-lotus-rose transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="col-span-4 md:col-span-2 text-right">
                  <p className="font-cormorant text-lg font-medium text-charcoal">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-4">
              <button onClick={clearCart} className="font-jost text-xs tracking-[0.2em] uppercase text-charcoal-muted hover:text-lotus-rose transition-colors">
                Clear Bag
              </button>
              <Link href="/shop" className="font-jost text-xs tracking-[0.2em] uppercase text-charcoal-light hover:text-lotus-rose transition-colors flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-ivory-warm p-6 sticky top-28">
              <h2 className="font-cormorant text-2xl font-medium text-charcoal mb-6">Order Summary</h2>

              <div className="space-y-3 pb-5 border-b border-lotus-pink/20">
                <div className="flex justify-between font-jost text-sm text-charcoal-light">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between font-jost text-sm text-charcoal-light">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-green-600">Free</span> : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="font-jost text-xs text-charcoal-muted">
                    Add {formatPrice(2500 - cartTotal)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between py-5 border-b border-lotus-pink/20">
                <span className="font-jost text-sm font-medium text-charcoal">Total</span>
                <span className="font-cormorant text-2xl font-medium text-charcoal">{formatPrice(grandTotal)}</span>
              </div>

              {/* Coupon */}
              <div className="py-5 border-b border-lotus-pink/20">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="flex-1 input-field text-xs py-2.5"
                  />
                  <button className="px-4 py-2.5 bg-charcoal text-white font-jost text-xs tracking-wider hover:bg-charcoal/80 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <Link href="/checkout" className="btn-primary w-full justify-center mt-5">
                Checkout
              </Link>

              <div className="flex items-center justify-center gap-4 mt-5">
                {['Visa', 'Mastercard', 'UPI', 'Net Banking'].map(p => (
                  <span key={p} className="font-jost text-[9px] tracking-wider text-charcoal-muted uppercase">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
