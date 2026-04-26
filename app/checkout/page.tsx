'use client'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import Image from 'next/image'
import Link from 'next/link'
import { LotusIcon } from '@/components/ui/GraceLogo'

type Step = 'details' | 'payment' | 'confirmed'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>('details')
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    paymentMethod: 'upi',
  })

  const cartTotal = total()
  const shipping = cartTotal >= 2500 ? 0 : 199
  const grandTotal = cartTotal + shipping

  const formatPrice = (p: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

  const handlePlaceOrder = () => {
    setStep('confirmed')
    setTimeout(() => clearCart(), 500)
  }

  if (step === 'confirmed') {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-lotus-light rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
            <LotusIcon size={48} color="#C97A8A" />
          </div>
          <h1 className="font-cormorant text-5xl italic text-charcoal mb-3">
            Order Placed!
          </h1>
          <p className="font-cormorant text-xl text-lotus-rose italic mb-4">With grace, always.</p>
          <p className="font-jost text-sm text-charcoal-muted leading-relaxed mb-2">
            Thank you, {form.firstName}. Your order has been received and will be confirmed via email and WhatsApp shortly.
          </p>
          <p className="font-jost text-sm text-charcoal-muted mb-8">
            Estimated delivery: <strong className="text-charcoal">5–7 working days</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/shop" className="btn-primary">Continue Shopping</Link>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-outline">
              Track via WhatsApp
            </a>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0 && step !== 'confirmed') {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <p className="font-cormorant text-3xl italic text-charcoal mb-4">Nothing to checkout yet</p>
          <Link href="/shop" className="btn-primary">Shop Now</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ivory py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="section-subheading mb-2">Almost there</p>
          <h1 className="section-heading">Checkout</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { id: 'details', label: 'Delivery Details' },
            { id: 'payment', label: 'Payment' },
          ].map((s, i) => (
            <div key={s.id} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-jost text-xs font-medium transition-all duration-300 ${step === s.id ? 'bg-lotus-rose text-white' : 'bg-lotus-pink/40 text-charcoal-muted'}`}>
                  {i + 1}
                </div>
                <span className={`font-jost text-xs tracking-wider hidden sm:block ${step === s.id ? 'text-charcoal' : 'text-charcoal-muted'}`}>{s.label}</span>
              </div>
              {i === 0 && <div className="w-12 h-px bg-lotus-pink/40" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <div className="bg-ivory-pure shadow-card p-6 md:p-8 space-y-6">
                <h2 className="font-cormorant text-2xl font-light text-charcoal border-b border-lotus-pink/20 pb-4">Delivery Information</h2>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">First Name *</label>
                    <input type="text" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} className="input-field" placeholder="Aditi" />
                  </div>
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Last Name *</label>
                    <input type="text" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} className="input-field" placeholder="Sharma" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" placeholder="aditi@example.com" />
                  </div>
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Phone *</label>
                    <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div>
                  <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Address *</label>
                  <input type="text" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="input-field" placeholder="Flat / House No, Street, Area" />
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">City *</label>
                    <input type="text" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="input-field" placeholder="Mumbai" />
                  </div>
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">State *</label>
                    <select value={form.state} onChange={e => setForm({...form, state: e.target.value})} className="input-field bg-white">
                      <option value="">Select</option>
                      {['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Rajasthan', 'Gujarat', 'Uttar Pradesh', 'Punjab', 'Kerala'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Pincode *</label>
                    <input type="text" value={form.pincode} onChange={e => setForm({...form, pincode: e.target.value})} className="input-field" placeholder="400001" />
                  </div>
                </div>

                <button onClick={() => setStep('payment')} className="btn-primary w-full justify-center">
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-ivory-pure shadow-card p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep('details')} className="text-charcoal-muted hover:text-lotus-rose transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <h2 className="font-cormorant text-2xl font-light text-charcoal">Payment Method</h2>
                </div>

                <div className="space-y-3">
                  {[
                    { id: 'upi', label: 'UPI / Google Pay / PhonePe', icon: '📱' },
                    { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
                    { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
                    { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
                  ].map(method => (
                    <label key={method.id} className={`flex items-center gap-4 p-4 border cursor-pointer transition-all duration-200 ${form.paymentMethod === method.id ? 'border-lotus-rose bg-lotus-light/30' : 'border-lotus-pink/30 hover:border-lotus-rose/50'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={form.paymentMethod === method.id}
                        onChange={e => setForm({...form, paymentMethod: e.target.value})}
                        className="accent-lotus-rose"
                      />
                      <span className="text-xl">{method.icon}</span>
                      <span className="font-jost text-sm text-charcoal">{method.label}</span>
                    </label>
                  ))}
                </div>

                <div className="bg-lotus-light/40 border border-lotus-pink/20 p-4">
                  <p className="font-jost text-xs text-charcoal-muted leading-relaxed">
                    🔒 This is a demo checkout. No real payment will be processed. In production, integrate Razorpay or PhonePe for secure payments.
                  </p>
                </div>

                <button onClick={handlePlaceOrder} className="btn-primary w-full justify-center">
                  Place Order · {formatPrice(grandTotal)}
                </button>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-ivory-warm p-6 sticky top-28 space-y-4">
              <h2 className="font-cormorant text-xl font-medium text-charcoal border-b border-lotus-pink/20 pb-3">
                Your Order ({items.length} {items.length === 1 ? 'item' : 'items'})
              </h2>

              <div className="space-y-4 max-h-72 overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-3">
                    <div className="relative w-14 h-18 shrink-0 bg-lotus-mist overflow-hidden">
                      <Image src={item.images[0]} alt={item.name} fill sizes="56px" className="object-cover" />
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-lotus-rose text-white text-[9px] rounded-full flex items-center justify-center font-medium">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-cormorant text-sm font-medium text-charcoal leading-tight truncate">{item.name}</p>
                      <p className="font-jost text-xs text-charcoal-muted">Size: {item.selectedSize}</p>
                      <p className="font-cormorant text-sm text-lotus-rose">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-lotus-pink/20 pt-4 space-y-2">
                <div className="flex justify-between font-jost text-xs text-charcoal-light">
                  <span>Subtotal</span><span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between font-jost text-xs text-charcoal-light">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-green-600">Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-cormorant text-lg font-medium text-charcoal pt-2 border-t border-lotus-pink/20">
                  <span>Total</span><span>{formatPrice(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
