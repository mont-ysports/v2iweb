import type { Metadata } from "next";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Wear the Word. Live the Verse.`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "faith streetwear",
    "Christian clothing",
    "scripture apparel",
    "faith fashion",
    "Christian hoodie",
    "Bible verse clothing",
    "premium faith wear",
    "Verse2Impress",
  ],
  authors: [{ name: "Verse2Impress" }],
  creator: "Verse2Impress",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} — Wear the Word. Live the Verse.`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Verse2Impress — Premium Faith-Inspired Streetwear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Wear the Word. Live the Verse.`,
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/og-image.jpg`],
    creator: "@verse2impress",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Verse2Impress",
              url: siteConfig.url,
              logo: `${siteConfig.url}/logo/logo.svg`,
              description: siteConfig.description,
              sameAs: [
                siteConfig.links.instagram,
                siteConfig.links.twitter,
                siteConfig.links.facebook,
              ],
              contactPoint: {
                "@type": "ContactPoint",
                email: "hello@verse2impress.com",
                contactType: "customer service",
              },
            }),
          }}
        />
      </head>
      <body className="bg-brand-black text-brand-white min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
