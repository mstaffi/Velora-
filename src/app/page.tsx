import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { collections } from "@/data/collections";
import { getFeaturedProducts } from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=2400&q=85"
          alt="Luxury blush pink gift boxes with champagne satin ribbons and soft florals"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#493632]/68 via-[#493632]/40 to-[#E8C9C9]/10"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#493632]/40 via-transparent to-[#EADFD9]/20" aria-hidden />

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
              Thoughtfully curated luxury gifts, designed to make life’s special moments even
              more beautiful.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/shop" className="btn-gold">
                Shop the Collection
              </Link>
              <Link
                href="/build-your-own"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-warm-ivory/40 bg-transparent px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-warm-ivory transition duration-300 hover:border-champagne-gold hover:bg-warm-ivory/10"
              >
                Create Your Own
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center animate-fade-up">
          <div className="gold-rule mx-auto mb-6" />
          <h2 className="section-heading">Gifting, elevated.</h2>
          <p className="section-sub mx-auto">
            From intimate gestures to corporate milestones, every VELORA composition is curated
            with quiet luxury — soft textures, considered details, and personalization that feels
            sincere.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.slice(0, 4).map((c, i) => (
            <Link
              key={c.slug}
              href={`/shop?collection=${c.slug}`}
              className="group rounded-sm border border-deep-espresso/8 bg-white/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-champagne-gold/40 hover:shadow-soft"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-antique-rose">
                Collection
              </p>
              <h3 className="mt-3 font-display text-2xl text-deep-espresso">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-espresso/65">{c.description}</p>
              <span className="mt-5 inline-block text-[11px] uppercase tracking-[0.16em] text-champagne-gold transition group-hover:tracking-[0.22em]">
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
              <h2 className="section-heading mt-2">The Collection</h2>
            </div>
            <Link href="/shop" className="btn-secondary">
              View all gifts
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
            alt="Hand-tied champagne ribbon on a luxury gift box"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
            Concierge craft
          </p>
          <h2 className="section-heading mt-3">Compose a gift that feels unmistakably theirs.</h2>
          <p className="section-sub">
            Choose the box, the ribbon, the florals, the treats — and a message in your words.
            Our Build Your Own experience guides you step by step with a live preview and price.
          </p>
          <Link href="/build-your-own" className="btn-primary mt-8">
            Build Your Own Gift Box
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
            <h2 className="font-display text-3xl sm:text-4xl">Corporate gifting, refined.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-warm-ivory/70">
              Employee appreciation, client thank-yous, events, and VIP milestones — composed
              with the same editorial care as our personal collections.
            </p>
          </div>
          <div className="lg:text-right">
            <Link href="/corporate" className="btn-gold">
              Let’s Create Something Exceptional
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
