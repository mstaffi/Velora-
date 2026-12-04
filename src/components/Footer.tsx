import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

const shopLinks = [
  { href: "/shop", label: "All Gifts" },
  { href: "/shop?collection=birthday-gifting", label: "Birthday" },
  { href: "/shop?collection=anniversary-romance", label: "Romance" },
  { href: "/shop?collection=luxury-gift-hampers", label: "Hampers" },
  { href: "/build-your-own", label: "Build Your Own" },
];

const serviceLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/contact#faq", label: "FAQ" },
  { href: "/contact#delivery", label: "Delivery & Pickup" },
  { href: "/account", label: "Account" },
];

const corporateLinks = [
  { href: "/corporate", label: "Corporate Gifting" },
  { href: "/our-story", label: "Our Story" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-deep-espresso/10 bg-deep-espresso text-warm-ivory">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <p className="font-display text-2xl tracking-[0.28em]">VELORA</p>
          <p className="text-sm italic text-warm-ivory/70">The Art of Luxury Gifting.</p>
          <p className="max-w-xs text-sm leading-relaxed text-warm-ivory/60">
            Luxury personalized gifts, thoughtfully curated in Ontario, Canada.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-[11px] uppercase tracking-[0.18em] text-champagne-gold transition hover:text-warm-ivory"
          >
            Instagram
          </a>
        </div>

        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-champagne-gold">
            Shop
          </p>
          <ul className="space-y-2.5">
            {shopLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-warm-ivory/75 transition hover:text-warm-ivory"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-champagne-gold">
            Customer Service
          </p>
          <ul className="space-y-2.5">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-warm-ivory/75 transition hover:text-warm-ivory"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mb-4 mt-8 text-[11px] uppercase tracking-[0.2em] text-champagne-gold">
            Corporate
          </p>
          <ul className="space-y-2.5">
            {corporateLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-warm-ivory/75 transition hover:text-warm-ivory"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-champagne-gold">
            Newsletter
          </p>
          <p className="mb-4 text-sm leading-relaxed text-warm-ivory/65">
            Seasonal collections, gifting inspiration, and quiet exclusives.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-warm-ivory/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-warm-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VELORA. Ontario, Canada. Prices in CAD.</p>
          <p>Personalized luxury gifting — made with care.</p>
        </div>
      </div>
    </footer>
  );
}
