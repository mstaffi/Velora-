import type { Metadata } from "next";
import Image from "next/image";
import CorporateForm from "@/components/CorporateForm";

export const metadata: Metadata = {
  title: "Corporate Gifting",
  description:
    "VELORA corporate gifting for employee appreciation, client gifts, events, holidays, milestones, and VIP moments across Ontario.",
};

const occasions = [
  {
    title: "Employee appreciation",
    copy: "Quiet luxury that says thank you without saying too much.",
  },
  {
    title: "Client gifts",
    copy: "Refined compositions that reflect your brand’s care.",
  },
  {
    title: "Events & holidays",
    copy: "Scaled programs with consistent presentation and personal notes.",
  },
  {
    title: "Milestones & VIP",
    copy: "Bespoke hampers and keepsakes for the moments that matter most.",
  },
];

export default function CorporatePage() {
  return (
    <>
      <section className="relative min-h-[52vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=2000&q=80"
          alt="Elegant gift arrangement suitable for corporate presentation"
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
              Gifts that honour relationships.
            </h1>
            <p className="mt-4 max-w-lg text-base text-warm-ivory/80">
              From employee appreciation to VIP milestones — VELORA composes corporate gifts with
              the same editorial care as our personal collections.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((o) => (
            <div key={o.title} className="border-t border-champagne-gold/50 pt-5">
              <h2 className="font-display text-2xl text-deep-espresso">{o.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-deep-espresso/65">{o.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page grid gap-10 pb-20 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="section-heading">Tell us about your program</h2>
          <p className="section-sub">
            Share quantities, timing, and tone. We’ll reply with curated options and a clear path
            to production. Form submission validation works now; email routing needs a backend
            before launch.
          </p>
        </div>
        <CorporateForm />
      </section>
    </>
  );
}
