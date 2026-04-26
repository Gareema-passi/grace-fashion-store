import { Suspense } from 'react'

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-lotus-rose border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-cormorant text-xl italic text-charcoal-muted">Loading collections...</p>
        </div>
      </div>
    }>
      {children}
    </Suspense>
  )
}
