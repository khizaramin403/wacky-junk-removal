import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CallBar } from "@/components/call-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/data/site";
import "./globals.css";

const switzer = localFont({
  src: "../fonts/switzer.woff2",
  variable: "--font-switzer",
  weight: "100 900",
});
const tanker = localFont({
  src: "../fonts/tanker.woff2",
  variable: "--font-tanker",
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

export const viewport: Viewport = { themeColor: "#2a2a32" };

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
  sameAs: [site.facebook, site.instagram, site.google],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${switzer.variable} ${tanker.variable} antialiased`}>
      {/* Browser extensions add attributes to body; that is not our mismatch. */}
      <body className="pb-14 md:pb-0" suppressHydrationWarning>
        <a href="#main" className="btn btn-red sr-only z-60 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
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
