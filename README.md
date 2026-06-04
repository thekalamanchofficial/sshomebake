# SS HOME BAKE — Website

Premium Next.js website for **SS HOME BAKE**, Munnekollal / Marathahalli, Bangalore.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Radix UI primitives (shadcn-style components)
- Framer Motion (hero animations)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

```bash
# .env.local (optional)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Key pages

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, stats, gallery preview, testimonials |
| `/about` | Story, philosophy, FSSAI placeholder |
| `/gallery` | Masonry gallery, filters, search, lightbox |
| `/order` | Custom cake form → WhatsApp |
| `/quote` | Configurable price calculator |
| `/corporate` | B2B lead form |
| `/testimonials` | Reviews (magicpin aggregate + placeholders) |
| `/faq` | Customer FAQs |
| `/contact` | Map, phone, hours |

## Research & placeholders

See [RESEARCH.md](./RESEARCH.md) for verified business data vs placeholders.

- Gallery uses Unsplash placeholders until brand photos are added under `public/images/`
- Individual review text: import into `src/data/testimonials.ts`
- FSSAI number: add to `src/data/business.ts`
- Pricing: edit `src/data/pricing.ts`

## Verified contact

- Phone: +91 92431 22271
- Address: Silver Springs Layout, Munnekolala, Bengaluru 560037
- [magicpin listing](https://magicpin.in/Bangalore/Munnekollal/Restaurant/Ss-Home-Bake/store/197615c)

## Build

```bash
npm run build
npm start
```
