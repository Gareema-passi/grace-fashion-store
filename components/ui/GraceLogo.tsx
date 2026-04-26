'use client'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'full' | 'icon'
  animated?: boolean
  className?: string
}

export function GraceLogo({ size = 'md', variant = 'full', animated = false, className = '' }: LogoProps) {
  const iconSizes = { sm: 32, md: 42, lg: 56 }
  const textSizes = { sm: '1.4rem', md: '1.8rem', lg: '2.5rem' }
  const gaps = { sm: 'gap-2', md: 'gap-2.5', lg: 'gap-3' }

  return (
    <Link href="/" className={`flex items-center ${gaps[size]} group ${className}`} aria-label="Grace Home">
      <LotusIcon size={iconSizes[size]} animated={animated} />
      {variant === 'full' && (
        <span className="title-grace" style={{ fontSize: textSizes[size] }}>
          GRACE
        </span>
      )}
    </Link>
  )
}

export function LotusIcon({ size = 42, animated = false, className = '' }: { size?: number; animated?: boolean; className?: string }) {
  const uid = `l${size}`
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      className={`${animated ? 'lotus-animated' : ''} ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="65%" r="60%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="1"/>
          <stop offset="40%" stopColor="#F4A460" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#C97A8A" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id={`p1${uid}`} cx="50%" cy="85%" r="75%">
          <stop offset="0%" stopColor="#FDE8ED"/>
          <stop offset="55%" stopColor="#F6C1CC"/>
          <stop offset="100%" stopColor="#C97A8A"/>
        </radialGradient>
        <radialGradient id={`p2${uid}`} cx="50%" cy="85%" r="75%">
          <stop offset="0%" stopColor="#FBD0D8"/>
          <stop offset="55%" stopColor="#E89AAA"/>
          <stop offset="100%" stopColor="#A85C6E"/>
        </radialGradient>
        <radialGradient id={`p3${uid}`} cx="50%" cy="85%" r="75%">
          <stop offset="0%" stopColor="#FFE8F0"/>
          <stop offset="50%" stopColor="#F0A8B8"/>
          <stop offset="100%" stopColor="#B86878"/>
        </radialGradient>
        <filter id={`gf${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <ellipse cx="100" cy="128" rx="78" ry="60" fill={`url(#h${uid})`} className={animated ? 'lotus-halo-pulse' : ''}/>
      <path d="M100 158 C100 158 50 140 40 108 C34 86 44 64 60 56 C78 50 94 64 98 86 C102 108 100 158 100 158Z" fill={`url(#p3${uid})`} opacity="0.52" className={animated ? 'petal-far-left' : ''}/>
      <path d="M100 158 C100 158 150 140 160 108 C166 86 156 64 140 56 C122 50 106 64 102 86 C98 108 100 158 100 158Z" fill={`url(#p3${uid})`} opacity="0.52" className={animated ? 'petal-far-right' : ''}/>
      <path d="M100 158 C100 158 60 142 50 114 C44 94 54 74 68 68 C84 62 97 76 99 96 C101 118 100 158 100 158Z" fill={`url(#p2${uid})`} opacity="0.78" className={animated ? 'petal-left' : ''}/>
      <path d="M100 158 C100 158 140 142 150 114 C156 94 146 74 132 68 C116 62 103 76 101 96 C99 118 100 158 100 158Z" fill={`url(#p2${uid})`} opacity="0.78" className={animated ? 'petal-right' : ''}/>
      <path d="M100 158 C100 158 76 130 76 98 C76 74 85 52 100 44 C115 52 124 74 124 98 C124 130 100 158 100 158Z" fill={`url(#p1${uid})`} opacity="0.97" filter={animated ? `url(#gf${uid})` : undefined} className={animated ? 'petal-center' : ''}/>
      <circle cx="100" cy="98" r="10" fill="#FFD700" opacity="0.88" className={animated ? 'lotus-stamen' : ''}/>
      <circle cx="100" cy="98" r="6" fill="#FFFACD" opacity="1"/>
      <circle cx="100" cy="98" r="2.5" fill="#FFD700" opacity="1"/>
      <path d="M100 158 Q98 172 100 182" stroke="#C97A8A" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.65"/>
      <path d="M100 172 Q86 164 80 170 Q82 179 93 178 Z" fill="#C97A8A" opacity="0.48"/>
      <path d="M100 172 Q114 164 120 170 Q118 179 107 178 Z" fill="#C97A8A" opacity="0.48"/>
    </svg>
  )
}

export function HeroLotus() {
  const stamens = [0,45,90,135,180,225,270,315].map(angle => {
    const rad = (angle * Math.PI) / 180
    return { x: 200 + Math.cos(rad) * 18, y: 194 + Math.sin(rad) * 18 }
  })

  return (
    <div className="hero-lotus-wrapper" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-lotus-svg">
        <defs>
          <radialGradient id="heroHalo" cx="50%" cy="65%" r="60%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="1"/>
            <stop offset="30%" stopColor="#FFAA00" stopOpacity="0.7"/>
            <stop offset="70%" stopColor="#F4A460" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#C97A8A" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="heroPetal1" cx="50%" cy="85%" r="80%">
            <stop offset="0%" stopColor="#FFF0F4"/>
            <stop offset="45%" stopColor="#F6C1CC"/>
            <stop offset="100%" stopColor="#C97A8A"/>
          </radialGradient>
          <radialGradient id="heroPetal2" cx="50%" cy="85%" r="80%">
            <stop offset="0%" stopColor="#FBD5DC"/>
            <stop offset="50%" stopColor="#E89AAA"/>
            <stop offset="100%" stopColor="#A85C6E"/>
          </radialGradient>
          <radialGradient id="heroPetal3" cx="50%" cy="85%" r="80%">
            <stop offset="0%" stopColor="#FFE8F0"/>
            <stop offset="45%" stopColor="#F0A8B8"/>
            <stop offset="100%" stopColor="#BE7888"/>
          </radialGradient>
          <filter id="heroGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="haloGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <ellipse cx="200" cy="256" rx="155" ry="110" fill="url(#heroHalo)" filter="url(#haloGlow)" className="halo-ring-1"/>
        <ellipse cx="200" cy="256" rx="105" ry="72" fill="#FFD700" opacity="0.18" className="halo-ring-2"/>
        <ellipse cx="200" cy="256" rx="60" ry="40" fill="#FFD700" opacity="0.28" className="halo-ring-3"/>
        <path d="M200 316 C200 316 95 284 72 216 C58 172 82 128 112 112 C148 98 180 122 192 164 C202 202 200 316 200 316Z" fill="url(#heroPetal3)" opacity="0.38" className="petal-far-left"/>
        <path d="M200 316 C200 316 305 284 328 216 C342 172 318 128 288 112 C252 98 220 122 208 164 C198 202 200 316 200 316Z" fill="url(#heroPetal3)" opacity="0.38" className="petal-far-right"/>
        <path d="M200 316 C200 316 108 286 84 222 C70 182 88 142 116 128 C146 116 176 136 188 172 C200 210 200 316 200 316Z" fill="url(#heroPetal3)" opacity="0.58" className="petal-outer-left"/>
        <path d="M200 316 C200 316 292 286 316 222 C330 182 312 142 284 128 C254 116 224 136 212 172 C200 210 200 316 200 316Z" fill="url(#heroPetal3)" opacity="0.58" className="petal-outer-right"/>
        <path d="M200 316 C200 316 120 288 100 228 C88 192 104 156 128 142 C156 130 184 148 194 182 C202 216 200 316 200 316Z" fill="url(#heroPetal2)" opacity="0.80" className="petal-left"/>
        <path d="M200 316 C200 316 280 288 300 228 C312 192 296 156 272 142 C244 130 216 148 206 182 C198 216 200 316 200 316Z" fill="url(#heroPetal2)" opacity="0.80" className="petal-right"/>
        <path d="M200 316 C200 316 152 256 152 196 C152 148 168 100 200 84 C232 100 248 148 248 196 C248 256 200 316 200 316Z" fill="url(#heroPetal1)" opacity="1" filter="url(#heroGlow)" className="petal-center"/>
        <circle cx="200" cy="194" r="22" fill="#FFD700" opacity="0.80" className="lotus-stamen"/>
        <circle cx="200" cy="194" r="14" fill="#FFF8DC" opacity="1"/>
        <circle cx="200" cy="194" r="7" fill="#FFD700" opacity="1"/>
        <circle cx="200" cy="194" r="3" fill="#FFFACD" opacity="1"/>
        {stamens.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r="2.5" fill="#FFD700" opacity="0.7" className="lotus-stamen"/>
        ))}
        <path d="M200 316 Q196 344 200 364" stroke="#C97A8A" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.6"/>
        <path d="M200 342 Q174 326 162 336 Q166 352 182 350 Z" fill="#C97A8A" opacity="0.42"/>
        <path d="M200 342 Q226 326 238 336 Q234 352 218 350 Z" fill="#C97A8A" opacity="0.42"/>
      </svg>
    </div>
  )
}