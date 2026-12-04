# VELORA — The Art of Luxury Gifting

Premium e-commerce experience for VELORA, a luxury personalized gifting company based in Ontario, Canada.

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
| `/` | Homepage |
| `/shop` | Gift collections (filter + search) |
| `/shop/[slug]` | Product detail |
| `/build-your-own` | Interactive custom gift box |
| `/cart` | Bag |
| `/checkout` | Checkout UI (validates; no fake orders) |
| `/corporate` | Corporate gifting + inquiry form |
| `/our-story` | Brand story |
| `/contact` | Contact, FAQ, delivery info |
| `/account` | Account placeholder |
| `/privacy` `/terms` | Legal placeholders |

## Before launch

Stripe/Shopify Payments, shipping rates, tax, order emails, form backends, auth, and inventory are required — see in-app notices.

