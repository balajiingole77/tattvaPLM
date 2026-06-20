import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Teamcenter PLM Services | Tattva PLM",
    template: "%s | Tattva PLM",
  },
  description:
    "Expert Siemens Teamcenter PLM services for manufacturers. Greenfield implementation, process consulting, and custom BMIDE development. Senior-level delivery.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Tattva PLM",
    locale: "en_IN",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "Tattva PLM — Teamcenter PLM Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Tattva PLM",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
      description:
        "Expert Siemens Teamcenter PLM implementation, consulting, and custom development services for manufacturers.",
      email: "hello@tattvaplm.com",
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@tattvaplm.com",
        contactType: "sales",
        areaServed: "IN",
      },
      sameAs: ["https://www.linkedin.com/company/tattva-plm"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tattva PLM",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Tattva PLM",
      url: SITE_URL,
      description:
        "Siemens Teamcenter PLM implementation, consulting, and custom development services for manufacturers.",
      areaServed: ["IN", "US", "GB", "SG"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PLM Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Teamcenter Implementation & Rollout" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "PLM Consulting & Process Design" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Custom Teamcenter Development" },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <head>
        <link
          rel="alternate"
          type="text/markdown"
          title="LLM-friendly version"
          href="/llms.txt"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </body>
    </html>
  );
}
