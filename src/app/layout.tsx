import type { Metadata } from "next";
import { Montserrat, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import SearchDrawer from "@/components/SearchDrawer";
import ProductQuickView from "@/components/ProductQuickView";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elyneluxe.com"),
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  },
  title: "Premium Emirati Kandura & Thobes UAE | Elyne Luxe",
  description:
    "Shop premium Emirati Kanduras and Thobes for men and boys at Elyne Luxe. Discover refined tailoring, quality fabrics and timeless UAE fashion.",
  keywords: [
    "Elyne Luxe",
    "Emirati Thobe",
    "Luxury Thobe",
    "Dubai Menswear",
    "Men Thobe",
    "Boys Thobe",
    "Traditional Emirati Fashion",
    "Bespoke Tailoring UAE",
    "ثوب إماراتي",
    "أزياء رجالية فاخرة دبي"
  ],
  openGraph: {
    title: "ELYNE LUXE | A Signature of Elegance | بصمة الأناقة",
    description: "Heritage meets modern elegance. Premium Thobes for Men & Boys. أصالة تلتقي بالأناقة العصرية.",
    url: "https://elyneluxe.com",
    siteName: "ELYNE LUXE",
    images: [
      {
        url: "/images/elyne-hero-desktop-hq.jpg",
        width: 1200,
        height: 630,
        alt: "ELYNE LUXE Luxury Menswear"
      }
    ],
    locale: "en_AE",
    type: "website"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" }
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${montserrat.variable} ${ibmPlexSansArabic.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" href="/videos/elyne-hero-desktop.mp4" as="video" type="video/mp4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "ELYNE LUXE",
                  url: "https://elyneluxe.com",
                  logo: "https://elyneluxe.com/icon-512.png",
                  sameAs: [
                    "https://www.instagram.com/elyne__luxe"
                  ]
                },
                {
                  "@type": "WebSite",
                  name: "ELYNE LUXE",
                  url: "https://elyneluxe.com"
                }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F9F5EF] text-[#1F2A24] antialiased selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
        <CartProvider>
          {children}
          <CartDrawer />
          <SearchDrawer />
          <ProductQuickView />
        </CartProvider>
      </body>
    </html>
  );
}
