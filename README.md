# VELORA — The Art of Luxury Gifting

Premium e-commerce experience for VELORA: thoughtfully curated candy arrangements and personalized gifts for personal and corporate occasions. Based in Ontario, Canada.

Live (after Vercel redeploy from `main`): https://velora-gifting.vercel.app/

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Client-side cart (`localStorage` key `velora-cart-v1`)
- Fonts: Cormorant Garamond (display) + Outfit (body)
- Inquiry delivery via `/api/inquiry` (Resend preferred, Formspree alternative)

## Develop

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Signature personal pricing (CAD)

| Arrangement | Price |
|-------------|-------|
| The Blush Edit | $85 |
| The Blue Edit | $85 |
| The Colour Pop | $95 |
| The Chocolate Edit | $110 |
| The VELORA Grand | $155 |

## Required secrets (inquiry forms)

Corporate, contact, and newsletter forms **do not fake success**. They POST to `/api/inquiry`. Configure **one** delivery path on Vercel (or your host), then redeploy:

### Preferred — Resend

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key |
| `INQUIRY_TO_EMAIL` | Owner inbox that receives inquiries (alias: `CONTACT_TO_EMAIL`) |
| `RESEND_FROM_EMAIL` | Optional verified from address (defaults to Resend onboarding sender) |

### Alternative — Formspree

| Variable | Purpose |
|----------|---------|
| `FORMSPREE_ENDPOINT` | Full Formspree endpoint URL **or** form id via `FORMSPREE_FORM_ID` |

`GET /api/inquiry` returns whether delivery is configured. If secrets are missing, POST returns **503** with a clear error and the UI shows failure — nothing is marked sent.

## Routes

| Path | Purpose |
|------|---------|
| `/` | Homepage — candy-first signature showcase |
| `/shop` | Personal shop (themes + occasions) |
| `/shop/[slug]` | Product detail with upgrades |
| `/build-your-own` | Candy arrangement builder |
| `/cart` | Bag |
| `/checkout` | Checkout UI (validates; **no fake payments**) |
| `/corporate` | Corporate programs + quote form |
| `/our-story` | Our Story |
| `/contact` | Contact |
| `/faqs` `/shipping` `/returns` | Help pages |
| `/account` | Account placeholder |
| `/privacy` `/terms` | Legal placeholders |
| `/api/inquiry` | Inquiry email / Formspree bridge |

## Before launch

- Set inquiry secrets above and redeploy
- Stripe or Shopify Payments (checkout will not fake a charge)
- Shipping rates, tax, order emails, auth, inventory
- Real business email + Instagram handle
- Counsel-reviewed Privacy/Terms
