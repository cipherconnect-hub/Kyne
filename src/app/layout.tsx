import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-utility",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kynehouse — Luxury Real Estate Advisory · Charleston, SC",
    template: "%s | Kynehouse",
  },
  description:
    "A boutique real estate advisory for buyers, sellers, and investors who expect more than a listing search — considered strategy, discreet representation, and results that speak for themselves.",
  keywords: [
    "Charleston luxury real estate",
    "South of Broad homes",
    "Charleston real estate agent",
    "luxury property Charleston SC",
    "Alexis Kyne Advisory",
  ],
  openGraph: {
    title: "Kynehouse — Luxury Real Estate Advisory · Charleston, SC",
    description:
      "Considered strategy, discreet representation, and results that speak for themselves.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body bg-paper text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
