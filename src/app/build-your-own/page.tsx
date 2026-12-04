import type { Metadata } from "next";
import BuildYourOwnClient from "@/components/BuildYourOwnClient";

export const metadata: Metadata = {
  title: "Build Your Own",
  description:
    "Compose a personalized VELORA candy arrangement — size, colour theme, candies and chocolates, ribbon, wrapping, message, and add-ons with live CAD pricing.",
};

export default function BuildYourOwnPage() {
  return <BuildYourOwnClient />;
}
