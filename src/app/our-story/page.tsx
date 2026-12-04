import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "VELORA — The Art of Luxury Gifting. Thoughtfully curated candy arrangements and personalized gifts composed in Ontario, Canada.",
};

export default function OurStoryPage() {
  return (
    <>
      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="animate-fade-up">
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">About</p>
          <h1 className="section-heading mt-3">The Art of Luxury Gifting.</h1>
          <p className="mt-6 text-lg leading-relaxed text-deep-espresso/75">
            VELORA believes that giving should feel beautiful — considered, personal, and
            unforgettable. We compose candy arrangements, chocolate presentations, and custom gift
            boxes that honour life’s occasions with soft blush tones, champagne accents, and
            messages that sound like you.
          </p>
          <p className="mt-4 text-base leading-relaxed text-deep-espresso/65">
            Based in Ontario, Canada, our studio is guided by quiet luxury: wrapped sweets under
            cellophane, ribbons that catch the light, and personalization that turns a beautiful
            gift into theirs. From petite thank-yous to grand showpieces and corporate programs,
            every composition is designed to make the moment linger.
          </p>
          <div className="gold-rule mt-8" />
          <p className="mt-6 font-display text-2xl italic text-deep-espresso/80">
            VELORA — The Art of Luxury Gifting.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <Image
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=80"
            alt="Soft blush packaging, ribbons, and luxury gift presentation"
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
              copy: "Each candy, chocolate, and ribbon is chosen for colour, texture, and how it sits in the arrangement — never cluttered, never loud.",
            },
            {
              title: "Personal",
              copy: "Names, messages, colour themes, and logo-ready cards turn a beautiful gift into one that feels unmistakably theirs.",
            },
            {
              title: "Ontario-rooted",
              copy: "We design for Canadian celebrations — birthdays, boardrooms, holidays, and quiet Sundays alike.",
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
          Explore personal gifts, build your own, or start a corporate inquiry.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/shop" className="btn-primary">
            Shop personal gifts
          </Link>
          <Link href="/build-your-own" className="btn-secondary">
            Build your own
          </Link>
        </div>
      </section>
    </>
  );
}
