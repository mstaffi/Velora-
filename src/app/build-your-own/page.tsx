import type { Metadata } from "next";
import BuildYourOwnClient from "@/components/BuildYourOwnClient";

export const metadata: Metadata = {
  title: "Build Your Own Gift",
  description:
    "Compose a personalized VELORA candy arrangement — choose size, candy and chocolate, colour theme, packaging, message, name or logo, and accessories with live CAD pricing.",
};

export default function BuildYourOwnPage() {
  return <BuildYourOwnClient />;
}
