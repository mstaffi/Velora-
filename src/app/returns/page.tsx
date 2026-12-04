import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Returns",
  description:
    "VELORA returns and remake policy for personalized candy arrangements and gift boxes.",
};

export default function ReturnsPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Help</p>
        <h1 className="section-heading mt-2">Returns</h1>
        <p className="section-sub">
          Personalized and perishable gifts are composed to order — please review before purchasing.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-10 text-sm leading-relaxed text-deep-espresso/75">
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Made-to-order gifts</h2>
          <p className="mt-3">
            Because most VELORA arrangements are personalized and include food items, completed
            custom orders are generally final sale. If something arrives damaged or incorrect,{" "}
            <Link href="/contact" className="text-antique-rose underline underline-offset-2">
              contact us
            </Link>{" "}
            within 48 hours with photos so we can arrange a remake or credit where appropriate.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Cancellations</h2>
          <p className="mt-3">
            If you need to cancel before production begins, reach out as soon as possible. Once
            composition has started, we may not be able to cancel without a remake fee.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-deep-espresso">Corporate orders</h2>
          <p className="mt-3">
            Corporate program terms are confirmed on your quote, including lead times, branding
            approvals, and any remake windows.
          </p>
        </section>
      </div>
    </div>
  );
}
