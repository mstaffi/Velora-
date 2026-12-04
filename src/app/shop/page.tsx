import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop Gift Collections",
  description:
    "Browse VELORA luxury gift collections — birthday, romance, corporate-ready hampers, and more. Prices in CAD.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-20 text-deep-espresso/60">Loading collection…</div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
