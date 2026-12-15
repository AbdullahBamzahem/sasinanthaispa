import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { ProposalBanner } from "@/components/layout/ProposalBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { env } from "@/lib/env";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

export const viewport: Viewport = {
  themeColor: "#26120d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default:
      "Sasinan Thai Massage & Spa — Luxury Thai Spa in Sherwood, Brisbane",
    template: "%s · Sasinan Thai Massage & Spa Sherwood",
  },
  description:
    "Authentic Traditional Thai massage, aromatherapy oil massage, hot stone rituals, spa packages and HICAPS-eligible remedial therapy in Sherwood, Brisbane (QLD 4075). Book online via Fresha.",
  keywords: [
    "Thai massage Sherwood",
    "Thai spa Brisbane",
    "Remedial massage Brisbane",
    "Remedial massage Sherwood",
    "Hot stone massage Sherwood",
    "Thai foot massage Brisbane",
    "Sasinan Thai Spa",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: env.siteUrl,
    siteName: env.business.name,
    title: "Sasinan Thai Massage & Spa — Luxury Thai Spa in Sherwood, Brisbane",
    description:
      "Authentic Traditional Thai massage, aromatherapy oil massage, hot stone rituals, spa packages and HICAPS-eligible remedial therapy in Sherwood, Brisbane (QLD 4075). Book online via Fresha.",
    images: [
      {
        url: "/images/Hero.webp",
        width: 1920,
        height: 1280,
        alt: "Warm linen towel, orchid flower, basalt stone and eucalyptus at Sasinan Thai Massage & Spa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sasinan Thai Massage & Spa — Luxury Thai Spa in Sherwood, Brisbane",
    description:
      "Authentic Traditional Thai massage, aromatherapy oil massage, hot stone rituals, spa packages and HICAPS-eligible remedial therapy in Sherwood, Brisbane (QLD 4075). Book online via Fresha.",
    images: ["/images/Hero.webp"],
  },
  // CONCEPT PROPOSAL MODE: keep this unofficial preview out of search engines.
  // On official launch, change to { index: true, follow: true } and update robots.ts.
  robots: { index: false, follow: false, nocache: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-AU"
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased pb-20 md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-mahogany-dark focus:text-ivory focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <ProposalBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBookBar />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
