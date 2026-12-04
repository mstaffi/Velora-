import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop Personal Gifts",
  description:
    "Browse VELORA candy arrangements, bouquets, chocolate gifts, and custom boxes. Colour themes Pink, Blue, Rainbow, Chocolate, Custom. Prices in CAD.",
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
