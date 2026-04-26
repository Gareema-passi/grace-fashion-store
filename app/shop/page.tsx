'use client'
import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/shop/ProductCard'
import { Category } from '@/types'

const categories = [
  { id: 'all', label: 'All Collections' },
  { id: 'ethnic', label: 'Signature Ethnic' },
  { id: 'workwear', label: 'Grace Workwear' },
  { id: 'sculpt', label: 'Body Sculpt' },
]

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
]

export default function ShopPage() {
  const searchParams = useSearchParams()
  const urlCategory = searchParams.get('category') || 'all'
  const urlFilter = searchParams.get('filter') || ''

  const [activeCategory, setActiveCategory] = useState<Category>(urlCategory as Category)
  const [sortBy, setSortBy] = useState(urlFilter === 'new' ? 'new' : 'featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory)
    }

    switch (sortBy) {
      case 'new': result = result.filter(p => p.isNew).concat(result.filter(p => !p.isNew)); break
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      default: result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [activeCategory, sortBy])

  return (
    <div className="min-h-screen bg-ivory">
      {/* Page header */}
      <div className="bg-hero-gradient border-b border-lotus-pink/20 py-16 text-center">
        <p className="section-subheading mb-3">Grace Collections</p>
        <h1 className="font-cormorant text-5xl md:text-6xl font-light italic text-charcoal">
          Shop the Edit
        </h1>
        <p className="font-jost text-sm text-charcoal-muted mt-4">{products.length} curated pieces</p>
      </div>

      {/* Filter bar */}
      <div className="sticky top-[104px] z-30 bg-ivory/95 backdrop-blur-sm border-b border-lotus-pink/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex items-center gap-1 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as Category)}
                  className={`px-4 py-2 font-jost text-xs tracking-[0.2em] uppercase transition-all duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-lotus-rose text-white'
                      : 'text-charcoal-light hover:text-lotus-rose'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <span className="font-jost text-xs text-charcoal-muted tracking-wider">{filtered.length} items</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="font-jost text-xs text-charcoal border border-lotus-pink/40 bg-transparent px-3 py-2 focus:outline-none focus:border-lotus-rose cursor-pointer"
              >
                {sortOptions.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-cormorant text-3xl italic text-charcoal-muted">No pieces found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
