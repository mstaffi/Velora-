import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://velora.example.com"),
  title: {
    default: "VELORA — The Art of Luxury Gifting",
    template: "%s · VELORA",
  },
  description:
    "VELORA — The Art of Luxury Gifting. Thoughtfully curated candy arrangements and personalized gifts designed to make every occasion unforgettable. Ontario, Canada.",
  openGraph: {
    title: "VELORA — The Art of Luxury Gifting",
    description:
      "The art of giving, beautifully reimagined — candy arrangements, chocolate gifts, and corporate programs.",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-warm-ivory focus:px-4 focus:py-2 focus:text-deep-espresso"
          >
            Skip to content
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
