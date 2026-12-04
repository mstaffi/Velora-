import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact VELORA for custom orders, delivery and pickup questions, and concierge support. Based in Ontario, Canada.",
};

const faqs = [
  {
    q: "Do you deliver across Ontario?",
    a: "We plan local delivery and curated shipping across Ontario. Exact zones, rates, and cut-off times will be confirmed once shipping integrations are live.",
  },
  {
    q: "Can I pick up my order?",
    a: "Yes — pickup will be available at our Ontario studio location. The exact address is shared on order confirmation once fulfilment is connected.",
  },
  {
    q: "How far in advance should I order?",
    a: "For standard gifts, several days’ notice is ideal. Custom builds and corporate programs benefit from more lead time — especially around holidays.",
  },
  {
    q: "Can you accommodate dietary preferences?",
    a: "Often yes. Note allergies or preferences in customization fields, corporate inquiries, or your contact message so we can advise.",
  },
  {
    q: "Do you offer custom corporate branding?",
    a: "Select programs can include cards, seals, or coordinated ribbon stories. Share details via Corporate Gifting.",
  },
];

export default function ContactPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Contact</p>
        <h1 className="section-heading mt-2">We’re here to help.</h1>
        <p className="section-sub">
          Questions about custom orders, delivery, or corporate programs — reach out. We’ll respond
          with care.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div className="surface-panel p-6 sm:p-8">
          <h2 className="font-display text-2xl text-deep-espresso">Send a message</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="font-display text-2xl text-deep-espresso">Studio</h2>
            <ul className="mt-4 space-y-2 text-sm text-deep-espresso/70">
              <li>
                Email:{" "}
                <a className="text-antique-rose hover:underline" href="mailto:hello@velora.example">
                  hello@velora.example
                </a>
              </li>
              <li>
                Instagram:{" "}
                <a
                  className="text-antique-rose hover:underline"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @velora
                </a>{" "}
                (placeholder)
              </li>
              <li>Based in Ontario, Canada</li>
            </ul>
          </div>

          <div id="delivery">
            <h2 className="font-display text-2xl text-deep-espresso">Delivery & pickup</h2>
            <p className="mt-3 text-sm leading-relaxed text-deep-espresso/70">
              Delivery windows and pickup scheduling will sync with live shipping once connected.
              Preferred dates can already be noted at checkout. Custom order inquiries are welcome
              via the form or email.
            </p>
          </div>

          <div id="faq">
            <h2 className="font-display text-2xl text-deep-espresso">FAQ</h2>
            <dl className="mt-5 space-y-5">
              {faqs.map((item) => (
                <div key={item.q} className="border-t border-deep-espresso/10 pt-4">
                  <dt className="font-medium text-deep-espresso">{item.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-deep-espresso/65">{item.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-deep-espresso/65">
              See the full{" "}
              <a href="/faqs" className="text-antique-rose underline underline-offset-2">
                FAQs
              </a>
              ,{" "}
              <a href="/shipping" className="text-antique-rose underline underline-offset-2">
                Shipping
              </a>
              , and{" "}
              <a href="/returns" className="text-antique-rose underline underline-offset-2">
                Returns
              </a>{" "}
              pages.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
