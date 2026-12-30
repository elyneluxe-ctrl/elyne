import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import CollectionClient from "./CollectionClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCollectionProducts } from "@/lib/shopify";

const KNOWN_COLLECTIONS = [
  "emirati-thobes",
  "moroccan-thobes",
  "moroccan-hooded-thobes",
  "moroccan-thobes-without-hood",
  "moroccan-half-sleeve-thobes",
  "half-sleeve-thobes",
  "kids-thobes",
  "premium-thobes",
  "modern-thobes",
  "japanese-luxury-edition",
  "thasbih-ring",
  "headscarf",
  "father-and-son",
  "men",
  "boys",
  "premium",
  "best-sellers",
  "new-arrivals"
];

export function generateStaticParams() {
  return KNOWN_COLLECTIONS.map((handle) => ({ handle }));
}

const COLLECTION_SEO: Record<string, { title: string; description: string }> = {
  men: {
    title: "Men's Kandura & Thobes Online UAE | Elyne Luxe",
    description: "Explore premium Kanduras & Thobes for men crafted with refined Zibda and Japanese fabrics in the UAE.",
  },
  boys: {
    title: "Boys' Kandura & Kids' Thobes UAE | Elyne Luxe",
    description: "Shop premium Boys' Kanduras and Kids' Thobes designed for comfort and timeless Emirati elegance.",
  },
  "kids-thobes": {
    title: "Boys' Kandura & Kids' Thobes UAE | Elyne Luxe",
    description: "Shop premium Boys' Kanduras and Kids' Thobes designed for comfort and timeless Emirati elegance.",
  },
  "best-sellers": {
    title: "Best Selling Kanduras & Thobes | Elyne Luxe",
    description: "Discover our best selling Emirati Kanduras and Thobes preferred across the UAE.",
  },
  "father-and-son": {
    title: "Father & Son Kandura Collection | Elyne Luxe UAE",
    description: "Shop coordinated Father & Son Emirati Kanduras crafted for timeless family moments in the UAE.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const products = await getCollectionProducts(handle);
  const seo = COLLECTION_SEO[handle];
  const label = handle.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: seo?.title || `${label} | Elyne Luxe UAE`,
    description:
      seo?.description ||
      `Shop ${label} at Elyne Luxe. Premium Emirati Kanduras, Thobes, and accessories in the UAE.`,
    alternates: {
      canonical: `/collections/${handle}`,
    },
    ...(products.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

async function CollectionContent({
  params
}: {
  params: Promise<{ handle: string }>;
}) {
  await connection();
  const { handle } = await params;
  const initialProducts = await getCollectionProducts(handle);
  if (!KNOWN_COLLECTIONS.includes(handle) && initialProducts.length === 0) {
    notFound();
  }
  return <CollectionClient handle={handle} initialProducts={initialProducts} />;
}

export default function CollectionPage({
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
              LOADING ATELIER COLLECTION...
            </p>
          </div>
          <Footer />
        </main>
      }
    >
      <CollectionContent params={params} />
    </Suspense>
  );
}
