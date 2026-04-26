'use client'
import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProductById, products } from '@/lib/products'
import { useCartStore } from '@/store/cartStore'
import { ProductCard } from '@/components/shop/ProductCard'

interface Props {
  params: { id: string }
}

export default function ProductPage({ params }: Props) {
  const product = getProductById(params.id)
  if (!product) notFound()

  const [selectedSize, setSelectedSize] = useState('')
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const { addItem } = useCartStore()

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 3000)
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="min-h-screen bg-ivory">
      {/* Breadcrumb */}
      <div className="border-b border-lotus-pink/10 bg-ivory-warm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 font-jost text-xs text-charcoal-muted">
          <Link href="/" className="hover:text-lotus-rose transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-lotus-rose transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-lotus-rose transition-colors capitalize">
            {product.category === 'ethnic' ? 'Signature Ethnic' : product.category === 'workwear' ? 'Workwear' : 'Body Sculpt'}
          </Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Images */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-lotus-mist">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-opacity duration-500"
                priority
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-lotus-rose text-white font-jost text-[10px] tracking-[0.2em] uppercase px-3 py-1.5">
                  New Arrival
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-28 overflow-hidden transition-all duration-200 ${
                      activeImage === i ? 'ring-2 ring-lotus-rose ring-offset-2' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-lotus-rose mb-3">
              {product.category === 'ethnic' ? 'Signature Ethnic' : product.category === 'workwear' ? 'Grace Workwear' : 'Body Sculpt'}
            </p>

            <h1 className="font-cormorant text-4xl md:text-5xl font-light text-charcoal leading-tight mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-cormorant text-3xl font-medium text-charcoal">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="font-jost text-base text-charcoal-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="bg-lotus-blush text-charcoal font-jost text-xs px-2 py-0.5">
                    {discount}% off
                  </span>
                </>
              )}
            </div>

            <p className="font-jost text-sm text-charcoal-light leading-relaxed mb-8 border-l-2 border-lotus-pink pl-4 italic">
              {product.description}
            </p>

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="font-jost text-xs tracking-[0.25em] uppercase text-charcoal">
                  Select Size
                </label>
                <Link href="/size-guide" className="font-jost text-xs text-lotus-rose underline underline-offset-2">
                  Size Guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`h-10 min-w-[2.5rem] px-3 font-jost text-xs font-medium transition-all duration-150 border ${
                      selectedSize === size
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'border-lotus-pink/50 text-charcoal hover:border-lotus-rose hover:text-lotus-rose'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="font-jost text-xs text-lotus-rose mt-2 animate-fade-in">
                  Please select a size to continue.
                </p>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className={`btn-primary w-full justify-center ${added ? 'bg-charcoal hover:bg-charcoal' : ''}`}
              >
                {added ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Added to Bag
                  </>
                ) : 'Add to Bag'}
              </button>
              <a
                href={`https://wa.me/919876543210?text=Hi! I'm interested in the ${product.name} (₹${product.price.toLocaleString('en-IN')}). Size: ${selectedSize || '?'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full justify-center"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#25D366]">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Order via WhatsApp
              </a>
            </div>

            {/* Details accordion */}
            <div className="border-t border-lotus-pink/20 divide-y divide-lotus-pink/10">
              {[
                { title: 'Material & Fabric', content: product.material || 'Premium quality fabric. See product description for details.' },
                { title: 'Care Instructions', content: product.care || 'Please refer to the care label inside the garment.' },
                { title: 'Shipping & Returns', content: 'Free shipping on orders above ₹2,500. Standard delivery in 5–7 working days. Returns accepted within 7 days of delivery on unworn, unaltered items.' },
              ].map((item) => (
                <AccordionItem key={item.title} title={item.title} content={item.content} />
              ))}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-10">
              <p className="section-subheading mb-2">You may also like</p>
              <h2 className="section-heading">Complete the look</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

function AccordionItem({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="font-jost text-xs tracking-[0.2em] uppercase text-charcoal">{title}</span>
        <svg
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
          className={`text-charcoal-muted transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        >
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <p className="font-jost text-sm text-charcoal-light leading-relaxed pb-4">{content}</p>
      )}
    </div>
  )
}
