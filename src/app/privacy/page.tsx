import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VELORA privacy policy placeholder for Ontario customers.",
};

export default function PrivacyPage() {
  return (
    <div className="container-page prose-velora max-w-3xl py-14 sm:py-20">
      <h1 className="section-heading">Privacy Policy</h1>
      <p className="section-sub">
        This is a launch-ready placeholder. Replace with counsel-reviewed policy before collecting
        personal information in production.
      </p>
      <div className="mt-10 space-y-4 text-sm leading-relaxed text-deep-espresso/75">
        <p>
          VELORA (“we”) respects your privacy. Information you share through forms, checkout
          previews, or newsletter sign-up on this site is used to respond to inquiries and improve
          our gifting experience.
        </p>
        <p>
          Cart contents are stored in your browser’s localStorage on this device and are not sent
          to a server until a backend is connected.
        </p>
        <p>
          We do not sell personal information. Payment data should only be handled by a certified
          processor (e.g. Stripe or Shopify Payments) once integrated — this preview does not
          transmit card details.
        </p>
        <p>
          For privacy requests, contact{" "}
          <a href="mailto:hello@velora.example" className="text-antique-rose hover:underline">
            hello@velora.example
          </a>
          .
        </p>
      </div>
    </div>
  );
}
