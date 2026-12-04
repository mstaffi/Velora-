import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about VELORA candy arrangements, customization, delivery, pickup, and corporate gifting.",
};

const faqs = [
  {
    q: "What does VELORA make?",
    a: "Luxury candy arrangements, candy bouquets, chocolate gift arrangements, custom gift boxes, and gift hampers — for personal and corporate occasions.",
  },
  {
    q: "What are your sample personal prices?",
    a: "Sample CAD pricing: Petite $39, Classic $65, Signature $95, Grand $135. Build Your Own and featured products may vary with add-ons.",
  },
  {
    q: "Can I personalize a gift?",
    a: "Yes. Most products support messages, colour themes, ribbon choices, and name or logo-ready cards. Build Your Own lets you compose every detail with a live CAD price.",
  },
  {
    q: "Do you offer corporate / bulk gifts?",
    a: "Yes. Visit Corporate Gifting for Employee, Client, Events, and Holiday collections, then request a quote. Sample ranges: Mini $35–45, Classic $65–85, Premium $100–125, Executive $150–200+.",
  },
  {
    q: "Do you deliver or offer pickup?",
    a: "Checkout supports delivery or pickup preferences and preferred dates. Live shipping rates and studio pickup details connect once fulfilment is integrated.",
  },
  {
    q: "Is payment live?",
    a: "Checkout validates your details and discount codes, and is Stripe/Shopify-ready. Successful charges are not faked — live payment processing is required before launch.",
  },
];

export default function FaqsPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Help</p>
        <h1 className="section-heading mt-2">FAQs</h1>
        <p className="section-sub">
          Quick answers about our candy arrangements, personalization, and corporate programs.
        </p>
      </div>

      <dl className="mx-auto mt-12 max-w-3xl space-y-6">
        {faqs.map((item) => (
          <div key={item.q} className="border-t border-deep-espresso/10 pt-5">
            <dt className="font-display text-2xl text-deep-espresso">{item.q}</dt>
            <dd className="mt-3 text-sm leading-relaxed text-deep-espresso/70">{item.a}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-12 text-sm text-deep-espresso/65">
        Still need help?{" "}
        <Link href="/contact" className="text-antique-rose underline underline-offset-2">
          Contact us
        </Link>
        .
      </p>
    </div>
  );
}
