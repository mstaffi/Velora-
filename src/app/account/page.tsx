import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Account",
  description: "VELORA customer account — sign-in will connect once authentication is configured.",
};

export default function AccountPage() {
  return (
    <div className="container-page max-w-xl py-16 sm:py-24">
      <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">Account</p>
      <h1 className="section-heading mt-2">Your VELORA account</h1>
      <p className="section-sub">
        Customer accounts, order history, and saved addresses require authentication and a
        commerce backend (e.g. Shopify Customer Accounts or a custom auth + database) before
        launch.
      </p>
      <div className="surface-panel mt-10 space-y-4 p-8">
        <p className="text-sm text-deep-espresso/70">
          This preview keeps your shopping bag on this device via localStorage. Sign-in is not
          available yet.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className="btn-primary">
            Continue shopping
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact support
          </Link>
        </div>
      </div>
    </div>
  );
}
