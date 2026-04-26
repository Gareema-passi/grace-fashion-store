'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { GraceLogo } from '@/components/ui/GraceLogo'
import { useCartStore } from '@/store/cartStore'

const navLinks = [
  { label: 'Collections', href: '/shop' },
  { label: 'Ethnic', href: '/shop?category=ethnic' },
  { label: 'Workwear', href: '/shop?category=workwear' },
  { label: 'Sculpt', href: '/shop?category=sculpt' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { toggleCart, itemCount } = useCartStore()
  const count = itemCount()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-lotus-rose text-white text-center py-2 text-xs font-jost tracking-[0.2em] uppercase">
        Free shipping on orders above ₹2500 · New arrivals every Thursday
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-lotus border-b border-lotus-pink/20'
            : 'bg-ivory/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* MAIN NAV */}
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-charcoal hover:text-lotus-rose transition-colors"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5 w-6">
                <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>

            {/* LEFT NAV */}
            <nav className="hidden md:flex items-center gap-12">
              {navLinks.slice(0, 3).map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>

            {/* LOGO (FIXED CENTER SPACING) */}
            <div className="flex-shrink-0 px-6 md:px-10">
              <GraceLogo size="md" />
            </div>

            {/* RIGHT NAV */}
            <nav className="hidden md:flex items-center gap-12">
              {navLinks.slice(3).map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>

            {/* CART */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleCart}
                className="relative p-2 text-charcoal hover:text-lotus-rose transition-colors"
                aria-label="Cart"
              >
                <CartIcon />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-lotus-rose text-white text-[10px] font-jost font-medium rounded-full flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-96 border-t border-lotus-pink/20' : 'max-h-0'
          }`}
        >
          <nav className="bg-ivory-pure px-6 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-jost text-sm tracking-[0.2em] uppercase text-charcoal-light hover:text-lotus-rose transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-lotus-pink/20">
              <a
                href="https://instagram.com/stylewithGrace"
                target="_blank"
                rel="noopener noreferrer"
                className="font-jost text-xs tracking-[0.2em] uppercase text-lotus-rose flex items-center gap-2"
              >
                <InstagramIcon size={14} /> @stylewithGrace
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}

/* NAV LINK */
function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="font-jost text-xs tracking-[0.25em] uppercase text-charcoal-light hover:text-lotus-rose transition-colors duration-200 relative group"
    >
      {label}
      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-lotus-rose transition-all duration-300 group-hover:w-full" />
    </Link>
  )
}

/* CART ICON */
function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

/* INSTAGRAM ICON */
function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}