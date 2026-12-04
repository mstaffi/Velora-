import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping",
  description:
    "VELORA delivery and pickup information for candy arrangements and personalized gifts across Ontario, Canada.",
};

export default function ShippingPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Help</p>
        <h1 className="section-heading mt-2">Shipping & delivery</h1>
        <p className="section-sub">
          How VELORA plans to deliver candy arrangements and gift boxes — with pickup as an option.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-10 text-sm leading-relaxed text-deep-espresso/75">
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Delivery</h2>
          <p className="mt-3">
            We plan local delivery and curated shipping across Ontario. Preferred dates can already
            be noted at checkout. Exact zones, rates, and cut-off times will sync once shipping
            integrations are live.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Pickup</h2>
          <p className="mt-3">
            Studio pickup will be available in Ontario. The exact address is shared on order
            confirmation once fulfilment is connected. Select Pickup at checkout or on the product
            page when composing your gift.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Corporate programs</h2>
          <p className="mt-3">
            Multi-address and bulk deliveries are arranged through a{" "}
            <Link href="/corporate#quote" className="text-antique-rose underline underline-offset-2">
              corporate quote
            </Link>
            .
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Candy care</h2>
          <p className="mt-3">
            Arrangements are packed to protect cellophane, ribbons, and chocolate. Warm-weather
            delivery windows may be recommended for chocolate-forward gifts.
          </p>
        </section>
      </div>
    </div>
  );
}
