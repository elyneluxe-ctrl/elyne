import React, { Suspense } from "react";
import type { Metadata } from "next";
import ProductDetailClient from "./ProductDetailClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProductByHandle, MOCK_PRODUCTS, MOCK_KIDS_PRODUCTS } from "@/lib/shopify";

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
      title: "Product | Elyne Luxe UAE",
      alternates: { canonical: `/products/${handle}` },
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
  return <ProductDetailClient handle={handle} initialProduct={initialProduct} />;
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
