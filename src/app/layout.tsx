import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CallBar } from "@/components/call-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/data/site";
import "./globals.css";

const rubik = localFont({
  src: "../fonts/rubik.woff2",
  variable: "--font-rubik",
  weight: "300 900",
});
const bowlby = localFont({
  src: "../fonts/bowlby-one.woff2",
  variable: "--font-bowlby",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Junk removal in Temple, TX | Wacky Junk Removal",
    template: "%s | Wacky Junk Removal",
  },
  description:
    "Family-owned junk removal in Temple, TX and surrounding areas. Furniture, appliances, clean-outs, shed demolition and yard debris. Free quotes, 7 days a week.",
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#da4444" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  telephone: "+1-254-581-5854",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    addressLocality: "Temple",
    addressRegion: "TX",
    postalCode: "76504",
    addressCountry: "US",
  },
  areaServed: "Temple, TX and surrounding areas",
  openingHours: "Mo-Su 08:00-19:00",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${rubik.variable} ${bowlby.variable} antialiased`}>
      <body className="pb-16 md:pb-0">
        <a href="#main" className="btn btn-ink sr-only z-50 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
