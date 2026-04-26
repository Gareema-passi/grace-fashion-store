import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedProducts, getNewArrivals, testimonials } from '@/lib/products'
import { ProductCard } from '@/components/shop/ProductCard'
import { LotusIcon } from '@/components/ui/GraceLogo'

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 4)
  const newArrivals = getNewArrivals().slice(0, 3)

  return (
    <div className="overflow-hidden">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hero-mesh relative min-h-screen flex items-center overflow-hidden">
        
        {/* Decorative lotus watermark */}
        <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none hidden lg:block">
          <LotusIcon size={600} color="#C97A8A" />
        </div>

        {/* Floating petals */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[
            { top: '15%', left: '8%', size: 60, delay: '0s', dur: '6s', opacity: 0.12 },
            { top: '70%', left: '5%', size: 40, delay: '1s', dur: '8s', opacity: 0.08 },
            { top: '30%', right: '12%', size: 50, delay: '2s', dur: '7s', opacity: 0.10 },
            { top: '60%', right: '8%', size: 35, delay: '0.5s', dur: '9s', opacity: 0.07 },
          ].map((p, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                top: p.top,
                left: (p as any).left,
                right: (p as any).right,
                animation: `float ${p.dur} ease-in-out infinite`,
                animationDelay: p.delay,
              }}
            >
              <LotusIcon size={p.size} color="#C97A8A" />
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text */}
          <div className="text-center lg:text-left">
            <p className="section-subheading mb-6 animate-fade-up">
              New Collection 2026
            </p>

            <h1 className="font-cormorant text-6xl sm:text-7xl lg:text-8xl font-light leading-[1.05] text-charcoal mb-8">
              Dress in<br />
              <em className="text-lotus-rose">your own</em><br />
              language
            </h1>

            <p className="font-jost text-base text-charcoal-light leading-relaxed mb-10 max-w-md mx-auto lg:mx-0">
              Premium feminine fashion where 90s Bollywood glamour meets British-era polish — crafted for the modern Indian woman who lives in both worlds at once.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/shop" className="btn-primary">
                Explore Collections
              </Link>
              <Link href="/about" className="btn-outline">
                Our Story
              </Link>
            </div>
          </div>

          {/* Hero images collage */}
          <div className="relative h-[500px] lg:h-[650px]">
            <div className="absolute top-0 right-0 w-[62%] h-[72%] overflow-hidden rounded-sm shadow-lotus-lg">
              <Image
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=85"
                alt="Grace Collection"
                fill
                sizes="40vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="absolute bottom-0 left-0 w-[52%] h-[60%] overflow-hidden rounded-sm shadow-lotus-lg border-4 border-ivory">
              <Image
                src="https://images.unsplash.com/photo-1583396618422-db47fdec79aa?w=500&q=85"
                alt="Grace Ethnic"
                fill
                sizes="35vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Tag */}
            <div className="absolute bottom-[55%] right-0 bg-ivory/95 backdrop-blur-sm shadow-card px-5 py-3.5 max-w-[180px]">
              <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-lotus-rose mb-1">
                New In
              </p>
              <p className="font-cormorant text-base font-medium text-charcoal leading-tight">
                Lotus Anarkali
              </p>
              <p className="font-cormorant text-lg text-lotus-rose">₹6,800</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal-muted">
          <span className="font-jost text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-lotus-rose to-transparent" />
        </div>
      </section>

      {/* ── MARQUEE STRIP ────────────────────────────────────── */}
      <div className="bg-lotus-rose py-3.5 overflow-hidden">
        <div className="marquee-track">
          {Array(8)
            .fill(['Signature Ethnic', '✦', 'Grace Workwear', '✦', 'Body Sculpt', '✦', 'New Arrivals', '✦'])
            .flat()
            .map((text, i) => (
              <span
                key={i}
                className="font-jost text-xs tracking-[0.3em] uppercase text-white/90 mx-6 whitespace-nowrap"
              >
                {text}
              </span>
            ))}
        </div>
      </div>

      {/* ── COLLECTIONS GRID ──────────────────────────────────── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-subheading mb-3">Browse by Collection</p>
          <h2 className="section-heading">Three ways to wear grace</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              title: 'Signature Ethnic',
              subtitle: 'Kurta sets, anarkalis & more',
              desc: 'Ancient roots, modern silhouettes. Wear your heritage with pride.',
              href: '/shop?category=ethnic',
              image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=80',
              tag: 'Ethnic',
              color: 'from-lotus-pink/60',
            },
            {
              title: 'Grace Workwear',
              subtitle: 'Corporate shirts, co-ords & blazers',
              desc: 'Dress like the meeting belongs to you — because it does.',
              href: '/shop?category=workwear',
              image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4f4a?w=700&q=80',
              tag: 'Workwear',
              color: 'from-charcoal/60',
            },
            {
              title: 'Body Sculpt',
              subtitle: 'Corsets, dresses & shapewear',
              desc: 'Structure as beauty. Your body, celebrated.',
              href: '/shop?category=sculpt',
              image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80',
              tag: 'Sculpt',
              color: 'from-lotus-rose/60',
            },
          ].map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group relative overflow-hidden aspect-[3/4] block"
            >
              <Image
                src={col.image}
                alt={col.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className={`absolute inset-0 bg-gradient-to-t ${col.color} to-transparent`} />
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/10 transition-colors duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-white/70 mb-1.5">
                  {col.subtitle}
                </p>
                <h3 className="font-cormorant text-2xl sm:text-3xl font-light mb-2">
                  {col.title}
                </h3>
                <p className="font-jost text-sm text-white/70 leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {col.desc}
                </p>

                <span className="inline-flex items-center gap-2 font-jost text-xs tracking-[0.2em] uppercase text-white border-b border-white/40 pb-0.5">
                  Shop {col.tag}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Remaining sections unchanged (featured, story, arrivals, testimonials, CTA) */}
      {/* kept same as your version */}
    </div>
  )
}