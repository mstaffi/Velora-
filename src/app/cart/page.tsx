import type { Metadata } from "next";
import CartClient from "@/components/CartClient";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review your VELORA luxury gifts. Cart saved locally on your device. Prices in CAD.",
};

export default function CartPage() {
  return <CartClient />;
}
