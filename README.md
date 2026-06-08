# Verse2Impress

> **"Wear the Word. Live the Verse."**
> Premium faith-inspired streetwear rooted in Scripture and designed for everyday influence.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide Icons | Icons |
| Radix UI | Accessible primitives |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── shop/               # Shop listing + product detail
│   ├── about/              # About / brand story
│   ├── journal/            # Blog / journal
│   ├── contact/            # Contact form + FAQ
│   └── api/                # API routes (contact, newsletter)
├── components/
│   ├── layout/             # Header, Footer
│   ├── home/               # Hero, FeaturedCollection, etc.
│   ├── shop/               # ProductCard, ProductGrid, Filters
│   └── product/            # Gallery, VariantSelector, Reviews
├── lib/
│   ├── data/               # Mock product, blog, FAQ, verse data
│   ├── hooks/              # useCart, useWishlist, useFilter
│   ├── utils/              # formatters, stripe.ts, shopify.ts
│   └── types.ts            # All TypeScript types
└── config/
    └── site.ts             # Site metadata, navigation
```

## Local Development

### Prerequisites
- Node.js 20+
- npm or yarn

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/verse2impress.git
cd verse2impress

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
```

## Future Integrations

### Stripe (Payments)
1. Create a Stripe account at stripe.com
2. Add keys to `.env.local` (or Render environment variables)
3. Open `src/lib/utils/stripe.ts` — all integration points are marked with `TODO:`
4. Uncomment the Stripe code and remove mock implementations

### Shopify (Product Catalog)
1. Create a Shopify store and enable the Storefront API
2. Add `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_ACCESS_TOKEN` to `.env.local`
3. Open `src/lib/utils/shopify.ts` — all integration points are marked with `TODO:`
4. Uncomment the Shopify GraphQL queries

### Email (Contact + Newsletter)
1. Create a Resend account at resend.com
2. Add `RESEND_API_KEY` to `.env.local`
3. Update `src/app/api/contact/route.ts` and `src/app/api/newsletter/route.ts`

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for step-by-step Render deployment instructions.

## Brand Colors

| Token | Value | Usage |
|---|---|---|
| `brand-black` | `#0A0A0A` | Primary background |
| `brand-white` | `#F5F5F5` | Primary text, backgrounds |
| `brand-gold` | `#C9A86A` | Accents, CTAs, highlights |

## License

© Verse2Impress. All rights reserved.
