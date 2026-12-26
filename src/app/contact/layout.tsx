import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Elyne Luxe | WhatsApp, Phone & Dubai Location",
  description:
    "Get in touch with Elyne Luxe in the UAE via WhatsApp (+971 50 974 9780) or our concierge form for sizing, orders, and bespoke tailoring.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Elyne Luxe | WhatsApp, Phone & Dubai Location",
    description: "Contact Elyne Luxe in the UAE for sizing, orders, and bespoke tailoring.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
