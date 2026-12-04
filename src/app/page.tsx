import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/data/products";

const personalLinks = [
  {
    href: "/shop?collection=classic-candy-arrangements",
    label: "Candy Arrangements",
    copy: "Petite to Grand compositions of wrapped sweets and ribbons.",
  },
  {
    href: "/shop?collection=personalized-candy-bouquets",
    label: "Candy Bouquets",
    copy: "Bouquet-style candy stems with colour themes and name cards.",
  },
  {
    href: "/shop?collection=custom-gift-boxes",
    label: "Personalized Gift Boxes",
    copy: "Ivory and espresso boxes ready for names, notes, and logos.",
  },
  {
    href: "/shop?collection=chocolate-gift-arrangements",
    label: "Chocolate Arrangements",
    copy: "Truffles, bars, and cocoa-forward presentations.",
  },
  {
    href: "/shop?collection=luxury-gift-hampers",
    label: "Luxury Gift Hampers",
    copy: "Abundant candy and chocolate hampers for VIP moments.",
  },
  {
    href: "/build-your-own",
    label: "Build Your Own Gift",
    copy: "Compose size, sweets, colour, packaging, and message — live priced.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=2400&q=85"
          alt="Luxury candy and chocolate gift arrangements with ribbons and cellophane"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#493632]/72 via-[#493632]/45 to-[#E8C9C9]/15"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#493632]/45 via-transparent to-[#EADFD9]/15" aria-hidden />

        <div className="container-page relative flex min-h-[88vh] flex-col justify-end pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-20">
          <div className="max-w-xl animate-fade-up text-warm-ivory">
            <p className="font-display text-4xl tracking-[0.32em] sm:text-5xl md:text-6xl">
              VELORA
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-champagne-gold">
              The Art of Luxury Gifting
            </p>
            <h1 className="mt-8 font-display text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
              The Art of Giving, Beautifully Reimagined.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-warm-ivory/85 sm:text-lg">
              Thoughtfully curated gifts and personalized arrangements designed to make every
              occasion unforgettable.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/shop" className="btn-gold">
                Shop Personal Gifts
              </Link>
              <Link
                href="/corporate"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-warm-ivory/40 bg-transparent px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-warm-ivory transition duration-300 hover:border-champagne-gold hover:bg-warm-ivory/10"
              >
                Explore Corporate Gifting
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center animate-fade-up">
          <div className="gold-rule mx-auto mb-6" />
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Personal</p>
          <h2 className="section-heading mt-2">Make Their Moment Special.</h2>
          <p className="section-sub mx-auto">
            Candy arrangements, bouquets, chocolate compositions, and custom boxes — composed in
            blush, ivory, and champagne gold.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {personalLinks.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="group border-t border-champagne-gold/45 pt-5 transition duration-300 hover:-translate-y-0.5"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <h3 className="font-display text-2xl text-deep-espresso transition group-hover:text-[#5a433d]">
                {item.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-espresso/65">{item.copy}</p>
              <span className="mt-4 inline-block text-[11px] uppercase tracking-[0.16em] text-champagne-gold transition group-hover:tracking-[0.22em]">
                Explore
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-deep-espresso/8 bg-white/35 py-20 sm:py-24">
        <div className="container-page">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
                Featured
              </p>
              <h2 className="section-heading mt-2">Sample arrangements</h2>
              <p className="mt-2 text-sm text-deep-espresso/60">
                Sample CAD pricing — Petite $39 · Classic $65 · Signature $95 · Grand $135
              </p>
            </div>
            <Link href="/shop" className="btn-secondary">
              Shop personal gifts
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[5/4] lg:aspect-[4/5]">
          <Image
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=80"
            alt="Ribbon-tied luxury gift box with candy and chocolate accents"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
            Concierge studio
          </p>
          <h2 className="section-heading mt-3">Compose a gift that feels unmistakably theirs.</h2>
          <p className="section-sub">
            Choose size, candy and chocolate, colour theme, packaging, accessories, and a personal
            message — with a live preview and CAD price as you build.
          </p>
          <Link href="/build-your-own" className="btn-primary mt-8">
            Build Your Own Gift
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-deep-espresso/8 bg-deep-espresso py-20 text-warm-ivory">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, rgba(197,160,120,0.35), transparent 50%)",
          }}
          aria-hidden
        />
        <div className="container-page relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-gold">
              Corporate
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Thoughtful Gifts. Lasting Impressions.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-warm-ivory/70">
              Employee appreciation, client thank-yous, events, and holiday programs — composed
              with the same editorial care as our personal candy collections.
            </p>
          </div>
          <div className="lg:text-right">
            <Link href="/corporate" className="btn-gold">
              Explore Corporate Gifting
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
