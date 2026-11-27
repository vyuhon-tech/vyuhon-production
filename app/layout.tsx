import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Motion from "@/components/ui/Motion";
import JsonLd from "@/components/seo/JsonLd";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Vyuhon — AI-First Business Transformation Partner",
  description: "Vyuhon partners with organisations to imagine, design, build, implement, and continuously optimise intelligent businesses — from strategy to scale.",
  metadataBase: new URL("https://vyuhon.com"),
  openGraph: {
    title: "Vyuhon — AI-First Business Transformation Partner",
    description: "From Strategy to Scale. One Trusted Partner.",
    url: "https://vyuhon.com",
    siteName: "Vyuhon",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyuhon — AI-First Business Transformation Partner",
    description: "From Strategy to Scale. One Trusted Partner.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* TODO: Add font preloads once licensed fonts land
        <link rel="preload" href="/fonts/SeasonMix-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/SeasonMix-Medium.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/Matter-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/Matter-Medium.woff2" as="font" type="font/woff2" crossOrigin="" />
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=Google+Sans+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body suppressHydrationWarning>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://vyuhon.com/#organization",
              "name": "Vyuhon",
              "url": "https://vyuhon.com",
              "logo": "https://vyuhon.com/favicon.svg",
              "email": "hello@vyuhon.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bengaluru",
                "addressCountry": "IN"
              },
              "sameAs": [
                // TODO: Add social URLs
              ]
            },
            {
              "@type": "WebSite",
              "@id": "https://vyuhon.com/#website",
              "url": "https://vyuhon.com",
              "name": "Vyuhon",
              "publisher": {
                "@id": "https://vyuhon.com/#organization"
              }
            }
          ]
        }} />
        <Motion />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
