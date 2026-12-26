import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Account | Elyne Luxe UAE",
  description: "Sign in or create your Elyne Luxe client account to manage orders and saved pieces.",
  alternates: { canonical: "/account" },
  robots: { index: false, follow: true },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
