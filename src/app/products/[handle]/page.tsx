import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "./ProductDetailClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProductByHandle, MOCK_PRODUCTS, MOCK_KIDS_PRODUCTS } from "@/lib/shopify";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  const all = [...MOCK_PRODUCTS, ...MOCK_KIDS_PRODUCTS];
  return all.map((p) => ({
    handle: p.handle
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) {
    return {
      title: "Product Not Found | Elyne Luxe",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${product.title} UAE | Elyne Luxe`,
    description: product.description?.slice(0, 155) || `Shop ${product.title} at Elyne Luxe UAE.`,
    alternates: {
      canonical: `/products/${handle}`,
    },
    openGraph: {
      title: `${product.title} | Elyne Luxe`,
      description: product.description?.slice(0, 155),
      images: product.featuredImage?.url ? [{ url: product.featuredImage.url }] : [],
    },
  };
}

async function ProductDetailContent({
  params
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const initialProduct = await getProductByHandle(handle);
  if (!initialProduct) {
    notFound();
  }
  const isKids = /boy|kid/i.test(`${initialProduct.title} ${initialProduct.handle}`);
  const categoryName = isKids ? "Boys" : "Men";
  const categoryUrl = isKids ? `${SITE_URL}/collections/kids-thobes` : `${SITE_URL}/collections/men`;

  const cleanDescription = (initialProduct.description || "")
    .replace(/\*/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: initialProduct.title,
        description: cleanDescription,
        image: initialProduct.images?.map((i) => i.url) || [initialProduct.featuredImage?.url],
        brand: { "@type": "Brand", name: "Elyne Luxe" },
        url: `${SITE_URL}/products/${initialProduct.handle}`,
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/products/${initialProduct.handle}`,
          priceCurrency: initialProduct.price?.currencyCode || "AED",
          price: initialProduct.price?.amount,
          availability: initialProduct.availableForSale
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "AE",
            returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 14,
            refundType: "https://schema.org/FullRefund",
            merchantReturnLink: `${SITE_URL}/returns`,
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "AE",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 2,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 2,
                maxValue: 3,
                unitCode: "DAY",
              },
            },
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: categoryName, item: categoryUrl },
          {
            "@type": "ListItem",
            position: 3,
            name: initialProduct.title,
            item: `${SITE_URL}/products/${initialProduct.handle}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient handle={handle} initialProduct={initialProduct} />
    </>
  );
}

export default function ProductDetailPage({
  params
}: {
  params: Promise<{ handle: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between">
          <Navbar />
          <div className="flex-1 flex flex-col items-center justify-center py-40">
            <div className="w-10 h-10 border-2 border-[#1F2A24] border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#1F2A24]/70">
              LOADING BESPOKE PIECE...
            </p>
          </div>
          <Footer />
        </main>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
