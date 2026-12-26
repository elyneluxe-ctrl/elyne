import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Elyne Luxe | Emirati Fashion & Craftsmanship",
  description:
    "Discover the story behind Elyne Luxe. Bespoke Emirati Kanduras and Thobes crafted with precision tailoring and timeless UAE heritage.",
  alternates: { canonical: "/our-story" },
  openGraph: {
    title: "About Elyne Luxe | Emirati Fashion & Craftsmanship",
    description: "Discover the story behind Elyne Luxe. Bespoke Emirati Kanduras and Thobes.",
    images: ["/images/campaign-banner-hq.jpg"],
  },
};

export default function OurStoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
