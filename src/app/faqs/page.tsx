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
    a: "Luxury candy arrangements and personalized gifts — never fruit baskets. Our signature edits are The Blush Edit, The Blue Edit, The Colour Pop, The Chocolate Edit, and The VELORA Grand.",
  },
  {
    q: "What are your personal prices?",
    a: "CAD pricing: The Blush Edit $85, The Blue Edit $85, The Colour Pop $95, The Chocolate Edit $110, The VELORA Grand $155. Build Your Own and upgrades may add to the total.",
  },
  {
    q: "Can I personalize a gift?",
    a: "Yes. Products support colour options, personalization, gift messages, and upgrades (teddy, artificial flowers, plaque, premium ribbon, extra chocolates, custom message card). Build Your Own composes every detail with a live CAD price.",
  },
  {
    q: "Do you offer corporate / bulk gifts?",
    a: "Yes. Visit Corporate Gifting for employee, client, welcome, real estate, events, holiday, bulk, and branded programs, then request a quote.",
  },
  {
    q: "Do you deliver or offer pickup?",
    a: "Checkout supports delivery or pickup preferences and preferred dates. Live shipping rates and studio pickup details connect once fulfilment is integrated.",
  },
  {
    q: "Is payment live?",
    a: "Checkout validates your details and discount codes, and is Stripe/Shopify-ready. Successful charges are not faked — live payment processing is required before launch.",
  },
  {
    q: "How do contact and corporate forms work?",
    a: "Forms post to /api/inquiry. When RESEND_API_KEY + INQUIRY_TO_EMAIL (or FORMSPREE_ENDPOINT) are set on the host, inquiries reach the studio inbox. If secrets are missing, the form fails honestly — no fake success.",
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
