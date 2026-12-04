import type { Metadata } from "next";
import BuildYourOwnClient from "@/components/BuildYourOwnClient";

export const metadata: Metadata = {
  title: "Build Your Own Gift Box",
  description:
    "Compose a personalized VELORA luxury gift box — choose size, colour, treats, florals, ribbon, and message with live pricing in CAD.",
};

export default function BuildYourOwnPage() {
  return <BuildYourOwnClient />;
}
