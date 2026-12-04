import type { Metadata } from "next";
import CheckoutClient from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Secure checkout preview for VELORA luxury gifts. Payment processing requires Stripe or Shopify before launch. Prices in CAD.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
