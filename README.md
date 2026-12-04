# VELORA — The Art of Luxury Gifting

Premium e-commerce experience for VELORA: thoughtfully curated candy arrangements, chocolate gifts, and personalized boxes for personal and corporate occasions. Based in Ontario, Canada.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Client-side cart (localStorage)
- Fonts: Cormorant Garamond (display) + Outfit (body)

## Develop

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Routes

| Path | Purpose |
|------|---------|
| `/` | Homepage — personal + corporate CTAs |
| `/shop` | Personal shop (categories + colour themes) |
| `/shop/[slug]` | Product detail |
| `/build-your-own` | Interactive custom arrangement |
| `/cart` | Bag |
| `/checkout` | Checkout UI (validates; no fake payments) |
| `/corporate` | Corporate collections + quote form |
| `/our-story` | About |
| `/contact` | Contact |
| `/faqs` `/shipping` `/returns` | Help pages |
| `/account` | Account placeholder |
| `/privacy` `/terms` | Legal placeholders |

## Sample personal pricing (CAD)

Petite $39 · Classic $65 · Signature $95 · Grand $135 (editable samples)

## Before launch

Stripe/Shopify Payments, shipping rates, tax, order emails, form backends, auth, and inventory are required — see in-app notices.
