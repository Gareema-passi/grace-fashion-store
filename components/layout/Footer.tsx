import Link from 'next/link'
import { GraceLogo, LotusIcon } from '@/components/ui/GraceLogo'

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/70 relative overflow-hidden">
      {/* Decorative lotus watermark */}
      <div className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none">
        <LotusIcon size={400} color="#F6C1CC" />
      </div>

      {/* Newsletter banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-jost text-xs tracking-[0.3em] uppercase text-lotus-pink mb-2">Stay in Grace</p>
            <h3 className="font-cormorant text-3xl font-light italic text-white">
              Join the inner circle
            </h3>
          </div>
          <div className="flex gap-0 w-full md:w-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-5 py-3.5 bg-white/5 border border-white/20 text-white placeholder-white/30 font-jost text-sm focus:outline-none focus:border-lotus-pink transition-colors"
            />
            <button className="px-6 py-3.5 bg-lotus-rose text-white font-jost text-xs tracking-[0.2em] uppercase hover:bg-lotus-deep transition-colors shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-6">
              <GraceLogo size="md" className="filter brightness-0 invert opacity-90" />
            </div>
            <p className="font-jost text-sm leading-relaxed text-white/50 mb-6">
              Crafted for the woman who moves between boardrooms and family tables, between tradition and tomorrow.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com/stylewithGrace" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-lotus-pink transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://pinterest.com/stylewithGrace" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-lotus-pink transition-colors">
                <PinterestIcon />
              </a>
              <a href="https://wa.me/917717603707" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-lotus-pink transition-colors">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-jost text-xs tracking-[0.3em] uppercase text-white/90 mb-5">Shop</h4>
            <ul className="space-y-3">
              {[
                { label: 'All Collections', href: '/shop' },
                { label: 'Signature Ethnic', href: '/shop?category=ethnic' },
                { label: 'Grace Workwear', href: '/shop?category=workwear' },
                { label: 'Body Sculpt', href: '/shop?category=sculpt' },
                { label: 'New Arrivals', href: '/shop?filter=new' },
                { label: 'Bestsellers', href: '/shop?filter=bestsellers' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-jost text-sm text-white/50 hover:text-lotus-pink transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-jost text-xs tracking-[0.3em] uppercase text-white/90 mb-5">Information</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Grace', href: '/about' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Size Guide', href: '/size-guide' },
                { label: 'Care Instructions', href: '/care' },
                { label: 'Returns & Exchange', href: '/returns' },
                { label: 'Shipping Policy', href: '/shipping' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-jost text-sm text-white/50 hover:text-lotus-pink transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-jost text-xs tracking-[0.3em] uppercase text-white/90 mb-5">Reach Us</h4>
            <ul className="space-y-4 text-sm font-jost text-white/50">
              <li>
                <p className="text-white/30 text-xs uppercase tracking-wider mb-1">WhatsApp</p>
                <a href="https://wa.me/917717603707" className="hover:text-lotus-pink transition-colors">
                  +91 7717603707
                </a>
              </li>
              <li>
                <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:hello@stylewithGrace.com" className="hover:text-lotus-pink transition-colors">
                  hello@stylewithGrace.com
                </a>
              </li>
              <li>
                <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Instagram</p>
                <a href="https://instagram.com/stylewithGrace" target="_blank" rel="noopener noreferrer" className="hover:text-lotus-pink transition-colors">
                  @stylewithGrace
                </a>
              </li>
              <li>
                <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Hours</p>
                <span>Mon–Sat, 10am–7pm IST</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-jost text-xs text-white/30">
            © {new Date().getFullYear()} style with Grace. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="font-jost text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="font-jost text-xs text-white/30 hover:text-white/60 transition-colors">Terms</Link>
          </div>
          <p className="font-jost text-xs text-white/20 italic font-cormorant">Made with grace in India 🌸</p>
        </div>
      </div>
    </footer>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
