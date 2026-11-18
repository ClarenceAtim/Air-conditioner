import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmartsuppChat from "@/components/SmartsuppChat";
import TawkChat from "@/components/TawkChat";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "air conditioner",
    "heat pump",
    "split air conditioner",
    "inverter air conditioner",
    "portable air conditioner",
    "multi-split system",
    "Daikin",
    "Mitsubishi Electric",
    "window AC",
    "tower fan",
    "smart thermostat",
    "buy air conditioner online",
    "air conditioner worldwide shipping",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    site: site.social.twitter,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: [
      "672MTkkgqwbsRuCZ-8rYbpgQnyJekD6hsM4m_lbk6aI",
      "BjhBYm0W8m4d92fsvbsXX0QMSSm33hoGwBfNJeFB5_k",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
        <SmartsuppChat />
        <TawkChat />
      </body>
    </html>
  );
}