# 🌸 Grace Fashion Store

> *Premium feminine fashion inspired by 90s Bollywood, British-era workwear, and ancient Indian aesthetics.*

![Grace Banner](https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80)

---

## ✨ Features

- **6 Complete Pages** — Home, Shop, Product Detail, About, Contact, Cart, Checkout
- **18 Premium Products** across 3 collections (Ethnic, Workwear, Body Sculpt)
- **Cart System** with Zustand (persistent across sessions)
- **Cart Drawer** with quantity update, size selection, remove
- **Product Detail** with image gallery, accordion, size picker, add to cart
- **Basic Checkout** with multi-step form (no real payment)
- **WhatsApp Integration** — floating button + order via WhatsApp
- **Mobile-First** responsive design
- **Smooth animations** — hover, fade-in, scroll reveals
- **SEO Ready** — Open Graph, Twitter cards, meta tags

---

## 🎨 Brand Identity

| Token | Value |
|-------|-------|
| Primary Pink | `#F6C1CC` |
| Deep Rose | `#C97A8A` |
| Ivory | `#FAF7F4` |
| Charcoal | `#2E2E2E` |
| Font Display | Cormorant Garamond (serif) |
| Font Body | Jost (sans-serif) |

---

## 📁 Folder Structure

```
grace-fashion-store/
├── app/
│   ├── layout.tsx           # Root layout (Navbar, Footer, CartDrawer, WhatsApp)
│   ├── globals.css          # Global styles + Tailwind
│   ├── page.tsx             # Homepage (Hero, Collections, Products, Story, Testimonials)
│   ├── shop/
│   │   ├── layout.tsx       # Suspense wrapper for useSearchParams
│   │   └── page.tsx         # Shop page with filters + sort
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx     # Product detail page
│   ├── about/
│   │   └── page.tsx         # Brand story
│   ├── contact/
│   │   └── page.tsx         # Contact form + WhatsApp/email
│   ├── cart/
│   │   └── page.tsx         # Full cart page
│   └── checkout/
│       └── page.tsx         # Multi-step checkout
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with mobile menu + cart icon
│   │   └── Footer.tsx       # Full footer with newsletter
│   ├── shop/
│   │   ├── ProductCard.tsx  # Product card with hover, quick add
│   │   └── CartDrawer.tsx   # Sliding cart drawer
│   └── ui/
│       ├── GraceLogo.tsx    # SVG lotus logo + icon component
│       └── WhatsAppButton.tsx # Floating WhatsApp CTA
│
├── lib/
│   └── products.ts          # All 18 products + testimonials + helper functions
│
├── store/
│   └── cartStore.ts         # Zustand cart state (persisted to localStorage)
│
├── types/
│   └── index.ts             # TypeScript interfaces
│
├── public/
│   └── favicon.svg          # Lotus favicon
│
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Local Setup — Step by Step

### Prerequisites
- **Node.js 18+** → [Download](https://nodejs.org)
- **npm 9+** (comes with Node)
- **Git** → [Download](https://git-scm.com)

### Step 1 — Clone / Download
```bash
# If you have the zip, unzip it. Or if you've already cloned:
cd grace-fashion-store
```

### Step 2 — Install Dependencies
```bash
npm install
```

### Step 3 — Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 4 — Build for Production
```bash
npm run build
npm start
```

---

## 📦 GitHub — Upload Your Code

### Step 1 — Create the Repository

1. Go to [github.com](https://github.com) and log in as **Gareema-passi**
2. Click the **+** button (top right) → **New repository**
3. Repository name: `grace-fashion-store`
4. Description: `Grace — Premium Indian Fashion E-commerce`
5. Set to **Public** (or Private — your choice)
6. **Do NOT** check "Add a README file" (we already have one)
7. Click **Create repository**

### Step 2 — Initialize Git Locally

Open your terminal inside the `grace-fashion-store` folder:

```bash
# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "🌸 Initial commit — Grace Fashion Store"
```

### Step 3 — Connect & Push to GitHub

```bash
# Add your GitHub repo as remote origin
git remote add origin https://github.com/Gareema-passi/grace-fashion-store.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4 — Verify
Go to `https://github.com/Gareema-passi/grace-fashion-store` — you should see all your files.

### Future Updates
```bash
# After making changes:
git add .
git commit -m "feat: update product descriptions"
git push
```

---

## 🌐 Vercel Deployment — Go Live

### Method A: Via Vercel Website (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import **grace-fashion-store** from your GitHub
4. Vercel auto-detects Next.js — leave all settings as default
5. Click **"Deploy"**
6. Your site will be live at: `https://grace-fashion-store.vercel.app`

### Method B: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from your project folder
cd grace-fashion-store
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your Vercel account)
# - Link to existing project? N
# - Project name: grace-fashion-store
# - In which directory? ./
# - Override settings? N

# For production deployment:
vercel --prod
```

### Custom Domain (Optional)
1. In Vercel dashboard → your project → **Settings → Domains**
2. Add your domain (e.g., `gracefashion.in`)
3. Update DNS records at your domain registrar as instructed

---

## 🔍 SEO Meta Tags

Already configured in `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: 'Grace — Soft Luxury Indian Fashion',
  description: 'Premium feminine fashion...',
  keywords: ['Indian fashion', 'ethnic wear', 'women workwear', ...],
  openGraph: { ... },    // Facebook, WhatsApp preview
  twitter: { ... },       // Twitter card
  robots: { index: true, follow: true },
}
```

**Additional SEO tips:**
- Add `sitemap.xml` using Next.js route handlers
- Add `robots.txt` in `/public`
- Use descriptive alt text on all images (already done)
- Set up Google Search Console after going live
- Add Google Analytics via `next/script`

---

## 📸 Instagram Integration Strategy

### Phase 1 (Now — Free)
- Post product photos 4–5x per week with relevant hashtags
- Use Reels for outfit reveals and behind-the-scenes
- Pin WhatsApp link in bio for direct orders
- Use Instagram Shopping tags (requires Facebook Business account)
- Hashtags: `#IndianFashion #EthnicWear #WomenWorkwear #SlowFashion #GraceFashion #KurtaSet #IndianDesigner`

### Phase 2 (Growth)
- Add Instagram Feed widget to homepage using [Curator.io](https://curator.io) (free tier)
- Run Instagram Shopping directly from posts
- Use Instagram Stories for flash sales with countdown timer

### Phase 3 (Scale)
- Meta Business Suite for unified management
- Instagram Ads retargeting past site visitors
- Influencer collaborations with micro-influencers (10k–100k followers)

---

## 🚀 Future Scalability

### Immediate Next Steps
| Feature | Tool | Effort |
|---------|------|--------|
| Real Payments | Razorpay / PhonePe | 1–2 days |
| User Accounts | NextAuth.js | 2–3 days |
| Wishlist | Zustand + localStorage | 1 day |
| Search | Algolia / Fuse.js | 1–2 days |
| Email Marketing | Mailchimp / Klaviyo | 1 day |

### Shopify Migration (When Revenue Grows)
- Export products from `lib/products.ts` as CSV → import to Shopify
- Keep Next.js frontend as headless store using Shopify Storefront API
- Benefits: Built-in payments, inventory, analytics, apps ecosystem

### Payment Gateways
```bash
# Razorpay (most popular in India)
npm install razorpay

# PhonePe (UPI-first)
# Stripe (international cards)
```

### Database (When Needed)
- **Supabase** (free tier, PostgreSQL) — for orders, user accounts
- **PlanetScale** — MySQL-compatible, scales infinitely
- Both integrate cleanly with Next.js API routes

---

## 🎯 Performance Checklist

- [x] Next.js Image optimization (`next/image`)
- [x] Google Fonts with `display: swap`
- [x] Tailwind CSS purging (automatic)
- [x] Persistent cart (localStorage via Zustand)
- [x] Mobile-first responsive design
- [ ] Add `next/script` for analytics (after launch)
- [ ] Enable ISR for product pages (after adding DB)
- [ ] Add Redis caching (at scale)

---

## 📞 Support

- **WhatsApp**: wa.me/919876543210
- **Email**: hello@gracefashion.in
- **Instagram**: @gracefashionin

---

*Made with 🌸 in India — Grace Fashion, 2025*
