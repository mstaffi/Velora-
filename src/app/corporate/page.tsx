import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CorporateForm from "@/components/CorporateForm";

export const metadata: Metadata = {
  title: "Corporate Gifting",
  description:
    "VELORA corporate gifting — elevate employee, client, event, and holiday gifts with candy arrangements and chocolate presentations. Request a corporate quote.",
};

const collections = [
  {
    title: "Employee Appreciation",
    copy: "Thoughtful candy and chocolate gifts that say thank you without saying too much.",
  },
  {
    title: "Client Gifting",
    copy: "Refined arrangements that reflect your brand’s care — logo-ready cards available.",
  },
  {
    title: "Events & Experiences",
    copy: "Scaled programs with consistent presentation for launches, retreats, and milestones.",
  },
  {
    title: "Holiday Programs",
    copy: "Seasonal candy and chocolate collections with coordinated ribbons and cards.",
  },
];

const sampleRanges = [
  { tier: "Mini", range: "$35–45", note: "Petite thank-yous & desk gifts" },
  { tier: "Classic", range: "$65–85", note: "Signature candy arrangements" },
  { tier: "Premium", range: "$100–125", note: "Elevated chocolate & custom boxes" },
  { tier: "Executive", range: "$150–200+", note: "VIP hampers & grand showpieces" },
];

export default function CorporatePage() {
  return (
    <>
      <section className="relative min-h-[52vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=2000&q=80"
          alt="Elegant corporate candy and chocolate gift presentation"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-deep-espresso/55" aria-hidden />
        <div className="container-page relative flex min-h-[52vh] items-end pb-14 pt-24">
          <div className="max-w-2xl animate-fade-up text-warm-ivory">
            <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-gold">
              Corporate gifting
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl">
              Elevate the Way You Give.
            </h1>
            <p className="mt-4 max-w-lg text-base text-warm-ivory/80">
              Thoughtful gifts. Lasting impressions. VELORA composes corporate candy arrangements
              and chocolate presentations with the same editorial care as our personal collections.
            </p>
            <Link href="#quote" className="btn-gold mt-8 inline-flex">
              Request a Corporate Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="section-heading">Collections</h2>
          <p className="section-sub">
            Four programs designed for relationships that matter — employees, clients, events, and
            the holidays.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((o) => (
            <div key={o.title} className="border-t border-champagne-gold/50 pt-5">
              <h3 className="font-display text-2xl text-deep-espresso">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-espresso/65">{o.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-deep-espresso/8 bg-white/35 py-16 sm:py-20">
        <div className="container-page">
          <div className="mb-10 max-w-2xl">
            <h2 className="section-heading">Sample ranges (CAD)</h2>
            <p className="section-sub">
              Guide pricing for planning. Bulk quantities, branding, and delivery are confirmed via
              quote.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sampleRanges.map((tier) => (
              <div key={tier.tier} className="surface-panel p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-antique-rose">
                  {tier.tier}
                </p>
                <p className="mt-3 font-display text-3xl text-deep-espresso">{tier.range}</p>
                <p className="mt-2 text-sm text-deep-espresso/65">{tier.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-deep-espresso/60">
            Bulk and branded programs are quoted individually.{" "}
            <Link href="#quote" className="text-antique-rose underline underline-offset-2">
              Request a corporate quote
            </Link>{" "}
            to begin.
          </p>
        </div>
      </section>

      <section id="quote" className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="section-heading">Request a Corporate Quote</h2>
          <p className="section-sub">
            Share quantities, timing, colour themes, and branding needs. We’ll reply with curated
            options and a clear path to production. Form validation works now; email routing needs
            a backend before launch.
          </p>
        </div>
        <CorporateForm />
      </section>
    </>
  );
}
