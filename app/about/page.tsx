import Image from 'next/image'
import Link from 'next/link'
import { LotusIcon } from '@/components/ui/GraceLogo'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <section className="relative py-32 bg-hero-gradient overflow-hidden">
        <div className="absolute right-[-60px] bottom-[-60px] opacity-[0.06]">
          <LotusIcon size={500} color="#C97A8A" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="section-subheading mb-4">Our Story</p>
          <h1 className="font-cormorant text-6xl md:text-7xl font-light leading-tight text-charcoal mb-6">
            The woman<br />
            <em className="text-lotus-rose">behind Grace</em>
          </h1>
          <p className="font-jost text-base text-charcoal-light leading-relaxed max-w-2xl mx-auto">
            A brand born from the question every modern Indian woman has asked herself: Why do I have to choose?
          </p>
        </div>
      </section>

      {/* Story sections */}
      <section className="py-24 max-w-6xl mx-auto px-6 space-y-28">
        {/* Origin */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[450px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=700&q=80"
              alt="Grace Origin"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
          </div>
          <div>
            <p className="section-subheading mb-4">How it began</p>
            <h2 className="font-cormorant text-4xl font-light text-charcoal mb-6 leading-tight">
              The woman who had everything,<br /><em className="text-lotus-rose">except the right clothes</em>
            </h2>
            <div className="space-y-4 font-jost text-sm text-charcoal-light leading-relaxed">
              <p>
                It started in a dressing room in 2026. Gareema, our founder, was preparing for a board presentation. She had options — stiff western formals that felt like a costume, or festive ethnic wear that felt out of place in the glass-and-chrome conference room. Nothing in between. Nothing that was both her roots and her ambition.
              </p>
              <p>
                So she made it herself. A soft-structured kurta in a muted silk with clean lines. She wore it to that meeting. Three colleagues asked her where she bought it. &ldquo;I didn&apos;t,&rdquo; she said. &ldquo;I made it.&rdquo;
              </p>
              <p>
                That sentence became Grace.
              </p>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="section-subheading mb-4">Our philosophy</p>
            <h2 className="font-cormorant text-4xl font-light text-charcoal mb-6 leading-tight">
              Rooted. Modern.<br /><em className="text-lotus-rose">Unapologetically both.</em>
            </h2>
            <div className="space-y-4 font-jost text-sm text-charcoal-light leading-relaxed">
              <p>
                We draw from three sources of inspiration, woven together like a fine dupatta. The golden-age Bollywood aesthetic — that irresistible blend of drama and softness. The structured precision of British-era feminine tailoring — nipped waists, clean lines, quiet confidence. And the ancient vocabulary of Indian textiles — hand-block prints, mirror work, temple borders.
              </p>
              <p>
                These are not contradictions. They are your inheritance. And you deserve to wear all of it, all at once.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { icon: '✦', title: 'Craftsmanship', desc: 'Every stitch with intention.' },
                { icon: '✿', title: 'Inclusivity', desc: 'XS to XXL, always.' },
                { icon: '◈', title: 'Sustainability', desc: 'Slow fashion principles.' },
              ].map(v => (
                <div key={v.title} className="text-center">
                  <div className="text-2xl text-lotus-rose mb-2">{v.icon}</div>
                  <p className="font-jost text-xs tracking-[0.2em] uppercase text-charcoal mb-1">{v.title}</p>
                  <p className="font-jost text-xs text-charcoal-muted">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[450px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1548940740-204726a19be3?w=700&q=80"
              alt="Grace Philosophy"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* The lotus */}
        <div className="text-center max-w-3xl mx-auto">
          <LotusIcon size={80} color="#C97A8A" className="mx-auto mb-8" />
          <p className="section-subheading mb-4">The Symbol</p>
          <h2 className="font-cormorant text-4xl font-light text-charcoal mb-6">
            Why the lotus?
          </h2>
          <p className="font-jost text-sm text-charcoal-light leading-relaxed mb-4">
            In Sanskrit, she is Padma. She grows in mud. She blooms above water. She does not ask permission to be beautiful. She does not apologise for where she comes from.
          </p>
          <p className="font-jost text-sm text-charcoal-light leading-relaxed">
            She is every Indian woman who has carried tradition and transformation simultaneously, who has walked into rooms that were not built for her and made them her own. She is Grace.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-20 text-center px-6">
        <p className="font-jost text-xs tracking-[0.3em] uppercase text-lotus-pink mb-4">Wear the story</p>
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-8">
          Your wardrobe, your language
        </h2>
        <Link href="/shop" className="btn-primary">
          Shop the Collection
        </Link>
      </section>
    </div>
  )
}
