import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { occasions } from "@/data/collections";
import { getBestSellers, getFeaturedProducts, products } from "@/data/products";

const whyItems = [
  {
    title: "Candy, composed",
    copy: "Arrangements of wrapped sweets and chocolate — never fruit baskets or generic fillers.",
  },
  {
    title: "Editorial presentation",
    copy: "Cellophane, tissue, and champagne ribbon finished with the same care as fine floristry.",
  },
  {
    title: "Personal & corporate",
    copy: "One studio language for birthdays, thank-yous, client gifts, and bulk programs.",
  },
  {
    title: "Thoughtful customization",
    copy: "Colour themes, messages, name cards, and upgrades — priced clearly before you add to cart.",
  },
];

const testimonials = [
  {
    quote:
      "The Blush Edit arrived looking like a boutique flower delivery — but better. Everyone asked where we ordered.",
    name: "Amelia R.",
    detail: "Birthday gift · Toronto",
  },
  {
    quote:
      "We used The Chocolate Edit for client thank-yous. Polished, on-brand, and easy to scale for our team.",
    name: "Jordan K.",
    detail: "Corporate program · Ottawa",
  },
  {
    quote:
      "The VELORA Grand made our anniversary feel intentional. The presentation alone was worth it.",
    name: "Priya & Daniel",
    detail: "Milestone · Mississauga",
  },
];

const instagramFrames = [
  {
    src: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=80",
    alt: "Pink ribbon candy arrangement detail",
  },
  {
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    alt: "Chocolate arrangement with gold accents",
  },
  {
    src: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=900&q=80",
    alt: "Multicolour candy composition",
  },
  {
    src: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80",
    alt: "Grand gift presentation with ribbons",
  },
  {
    src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80",
    alt: "Luxury gift wrap and candy accents",
  },
  {
    src: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80",
    alt: "Chocolate truffles and cocoa tones",
  },
];

export default function HomePage() {
  const signatures = getFeaturedProducts();
  const bestSellers = getBestSellers().slice(0, 4);
  const personalized = products.filter((p) =>
    ["the-blush-edit", "the-colour-pop", "the-velora-grand"].includes(p.slug)
  );

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=2400&q=85"
          alt="Luxury candy arrangement with ribbons and cellophane"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] animate-fade-in"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#493632]/75 via-[#493632]/48 to-[#E8C9C9]/18"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#493632]/50 via-transparent to-[#EADFD9]/12" aria-hidden />

        <div className="container-page relative flex min-h-[88vh] flex-col justify-end pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-20">
          <div className="max-w-xl animate-fade-up text-warm-ivory">
            <p className="font-display text-4xl tracking-[0.32em] sm:text-5xl md:text-6xl">
              VELORA
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-champagne-gold">
              The Art of Luxury Gifting
            </p>
            <h1 className="mt-8 font-display text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
              Make Every Moment Unforgettable.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-warm-ivory/85 sm:text-lg">
              Thoughtfully curated candy arrangements and personalized gifts, beautifully presented
              for every occasion.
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
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
            Signature arrangements
          </p>
          <h2 className="section-heading mt-2">Five edits. One language of luxury.</h2>
          <p className="section-sub mx-auto">
            Candy arrangements composed in blush, blue, multicolour, chocolate, and grand statement
            scale — each with its own photograph and CAD price.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((product, i) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className={`group relative block overflow-hidden rounded-sm ${
                i === signatures.length - 1 && signatures.length % 3 === 2
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              } ${i === 0 || i === 3 ? "lg:row-span-1" : ""}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-rose-beige">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#493632]/75 via-[#493632]/15 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-warm-ivory">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-champagne-gold">
                    From CAD
                  </p>
                  <h3 className="mt-1 font-display text-3xl">{product.name}</h3>
                  <p className="mt-2 text-sm text-warm-ivory/80">{product.shortDescription}</p>
                  <span className="mt-4 inline-block text-[11px] uppercase tracking-[0.18em] text-champagne-gold transition group-hover:tracking-[0.24em]">
                    View arrangement
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-deep-espresso/8 bg-white/35 py-20 sm:py-24">
        <div className="container-page">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
                Best Sellers
              </p>
              <h2 className="section-heading mt-2">Most-loved candy gifts</h2>
              <p className="mt-2 text-sm text-deep-espresso/60">
                Signature edits from $85 CAD — including The VELORA Grand at $155.
              </p>
            </div>
            <Link href="/shop" className="btn-secondary">
              Shop Personal Gifts
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
            Shop by Occasion
          </p>
          <h2 className="section-heading mt-2">Gifts for the moment that matters.</h2>
          <p className="section-sub mx-auto">
            Browse by birthday, thank-you, romance, new baby, milestones, and more.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {occasions
            .filter((o) => o.id !== "corporate")
            .map((occasion) => (
              <Link
                key={occasion.id}
                href={occasion.href}
                className="rounded-sm border border-deep-espresso/15 bg-white/45 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-deep-espresso transition hover:border-champagne-gold hover:bg-rose-beige/60"
              >
                {occasion.name}
              </Link>
            ))}
        </div>
      </section>

      <section className="border-y border-deep-espresso/8 bg-white/30 py-20 sm:py-24">
        <div className="container-page">
          <div className="mb-12 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
              Personalized Gifts
            </p>
            <h2 className="section-heading mt-2">Make it unmistakably theirs.</h2>
            <p className="section-sub">
              Colour themes, recipient names, gift messages, and upgrades — or compose from scratch
              in Build Your Own.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {personalized.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-10">
            <Link href="/build-your-own" className="btn-primary">
              Build Your Own Arrangement
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep-espresso py-20 text-warm-ivory">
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
              Corporate Gifting
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Thoughtful gifts. Lasting impressions.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-warm-ivory/70">
              Employee appreciation, client thank-yous, welcome gifts, real estate closings, events,
              holidays, bulk orders, and branded programs — composed with the same editorial care as
              our personal candy collections.
            </p>
          </div>
          <div className="lg:text-right">
            <Link href="/corporate" className="btn-gold">
              Explore Corporate Gifting
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="gold-rule mx-auto mb-6" />
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Why VELORA?</p>
          <h2 className="section-heading mt-2">Luxury you can feel in the unwrapping.</h2>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyItems.map((item) => (
            <div key={item.title} className="border-t border-champagne-gold/45 pt-5">
              <h3 className="font-display text-2xl text-deep-espresso">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-espresso/65">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-deep-espresso/8 bg-white/35 py-20 sm:py-24">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
              Testimonials
            </p>
            <h2 className="section-heading mt-2">Words from those who gave — and received.</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="border-l border-champagne-gold/50 pl-6"
              >
                <p className="font-display text-xl leading-relaxed text-deep-espresso">
                  “{t.quote}”
                </p>
                <footer className="mt-5 text-sm text-deep-espresso/60">
                  <span className="font-medium text-deep-espresso">{t.name}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] text-antique-rose">
                    {t.detail}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
              Instagram
            </p>
            <h2 className="section-heading mt-2">Follow the studio.</h2>
            <p className="mt-2 text-sm text-deep-espresso/60">
              Arrangement details, ribbon finishes, and seasonal colour stories.
            </p>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            @velora
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
          {instagramFrames.map((frame) => (
            <a
              key={frame.src}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm bg-rose-beige"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-[1.06]"
              />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
