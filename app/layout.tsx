import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/shop/CartDrawer'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GRACE — Uniquely You',
  description:
    'Premium feminine fashion inspired by 90s Bollywood, British-era workwear, and ancient Indian aesthetics.',
  keywords: [
    'Indian fashion',
    'ethnic wear',
    'women workwear',
    'kurta sets',
    'luxury fashion India',
    'Grace brand',
    'feminine fashion',
  ],
  authors: [{ name: 'style with Grace' }],

  openGraph: {
    title: 'GRACE — Uniquely You',
    description: 'Premium feminine fashion for the modern Indian woman.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://stylewithGrace.in',
    siteName: 'GRACE',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GRACE Fashion',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'GRACE — Uniquely You',
    description: 'Premium feminine fashion for the modern Indian woman.',
  },

  icons: {
    icon: [
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="bg-ivory text-charcoal antialiased font-sans">

        {/* Global Layout */}
        <Navbar />

        <main className="min-h-screen">{children}</main>

        <Footer />
        <CartDrawer />
        <WhatsAppButton />
      </body>
    </html>
  )
}