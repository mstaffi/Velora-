import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "VELORA terms of service placeholder.",
};

export default function TermsPage() {
  return (
    <div className="container-page max-w-3xl py-14 sm:py-20">
      <h1 className="section-heading">Terms of Service</h1>
      <p className="section-sub">
        Placeholder terms for the VELORA website preview. Have legal counsel finalize before
        accepting paid orders.
      </p>
      <div className="mt-10 space-y-4 text-sm leading-relaxed text-deep-espresso/75">
        <p>
          By using this website you agree to browse sample products and experiences offered by
          VELORA, a luxury personalized gifting company based in Ontario, Canada. Prices shown are
          in Canadian dollars (CAD) and are editable placeholders until commerce is live.
        </p>
        <p>
          Checkout on this preview validates information only. It does not create a binding order
          or process payment. Custom builds and corporate inquiries are subject to confirmation
          of availability, timing, and final quotation.
        </p>
        <p>
          Product imagery is illustrative. Colours and contents may vary slightly for handmade and
          seasonal compositions.
        </p>
        <p>
          Questions:{" "}
          <a href="mailto:hello@velora.example" className="text-antique-rose hover:underline">
            hello@velora.example
          </a>
          .
        </p>
      </div>
    </div>
  );
}
