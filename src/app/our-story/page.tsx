import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "VELORA believes gifting is an art — luxury personalized gifts thoughtfully curated in Ontario, Canada.",
};

export default function OurStoryPage() {
  return (
    <>
      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="animate-fade-up">
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Our story</p>
          <h1 className="section-heading mt-3">Gifting is an art.</h1>
          <p className="mt-6 text-lg leading-relaxed text-deep-espresso/75">
            At VELORA, we believe that a gift should feel like a quiet luxury — considered,
            beautiful, and deeply personal. Based in Ontario, Canada, we compose personalized
            gifts that honour life’s milestones with soft textures, champagne accents, and
            messages that sound like you.
          </p>
          <p className="mt-4 text-base leading-relaxed text-deep-espresso/65">
            Inspired by fashion editorial and the intimacy of a private concierge, every box is
            curated to make the ordinary feel ceremonial. Whether you choose a ready collection
            or build your own, our studio is guided by one idea: the art of luxury gifting.
          </p>
          <div className="gold-rule mt-8" />
          <p className="mt-6 font-display text-2xl italic text-deep-espresso/80">
            The Art of Luxury Gifting.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <Image
            src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1400&q=80"
            alt="Soft blush packaging and florals in a calm editorial setting"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      <section className="border-y border-deep-espresso/8 bg-white/35 py-16 sm:py-20">
        <div className="container-page grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Curated",
              copy: "Each piece is chosen for texture, tone, and how it sits beside the others — never cluttered, never loud.",
            },
            {
              title: "Personal",
              copy: "Monograms, messages, ribbons, and inspiration references turn a beautiful box into their box.",
            },
            {
              title: "Ontario-rooted",
              copy: "We design for Canadian celebrations — birthdays, boardrooms, new babies, and quiet Sundays alike.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-2xl text-deep-espresso">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-deep-espresso/65">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16 text-center sm:py-20">
        <h2 className="section-heading">Begin a composition</h2>
        <p className="section-sub mx-auto">
          Explore the collection or build something entirely yours.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/shop" className="btn-primary">
            Shop gifts
          </Link>
          <Link href="/build-your-own" className="btn-secondary">
            Build your own
          </Link>
        </div>
      </section>
    </>
  );
}
