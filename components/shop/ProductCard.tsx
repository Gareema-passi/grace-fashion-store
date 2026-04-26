'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Product } from '@/types'
import { useCartStore } from '@/store/cartStore'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [hovering, setHovering] = useState(false)
  const [selectedSize, setSelectedSize] = useState('')
  const [added, setAdded] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const size = selectedSize || product.sizes[1] || product.sizes[0]
    addItem(product, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div
      className="card-product"
      style={{ animationDelay: `${index * 100}ms` }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Image */}
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-lotus-mist">
          <Image
            src={hovering && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700"
            style={{ transform: hovering ? 'scale(1.06)' : 'scale(1)' }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-lotus-rose text-white font-jost text-[10px] tracking-[0.15em] uppercase px-2.5 py-1">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-charcoal text-white font-jost text-[10px] tracking-[0.15em] uppercase px-2.5 py-1">
                Bestseller
              </span>
            )}
            {discount && (
              <span className="bg-lotus-blush text-charcoal font-jost text-[10px] tracking-[0.1em] uppercase px-2.5 py-1">
                -{discount}%
              </span>
            )}
          </div>

          {/* Quick add overlay */}
          <div className={`absolute bottom-0 left-0 right-0 bg-ivory/95 backdrop-blur-sm transition-all duration-400 ${hovering ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
            {/* Size selector */}
            <div className="flex items-center gap-1 px-3 pt-3 pb-1 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedSize(size) }}
                  className={`w-8 h-8 text-[10px] font-jost font-medium border transition-all duration-150 ${
                    selectedSize === size
                      ? 'bg-lotus-rose text-white border-lotus-rose'
                      : 'border-lotus-pink/60 text-charcoal-light hover:border-lotus-rose hover:text-lotus-rose'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 font-jost text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                added
                  ? 'bg-charcoal text-white'
                  : 'bg-lotus-rose text-white hover:bg-lotus-deep'
              }`}
            >
              {added ? '✓ Added to bag' : 'Add to Bag'}
            </button>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-lotus-rose mb-1.5">
            {product.category === 'ethnic' ? 'Signature Ethnic' : product.category === 'workwear' ? 'Grace Workwear' : 'Body Sculpt'}
          </p>
          <h3 className="font-cormorant text-xl font-medium text-charcoal leading-tight mb-1.5 hover:text-lotus-rose transition-colors">
            {product.name}
          </h3>
          <p className="font-jost text-xs text-charcoal-muted leading-relaxed mb-3 line-clamp-2">
            {product.shortDesc}
          </p>
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-cormorant text-xl font-medium text-charcoal">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="font-jost text-sm text-charcoal-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
