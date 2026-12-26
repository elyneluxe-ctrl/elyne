import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Elyne Luxe UAE",
  description: "How Elyne Luxe collects, uses, and protects your personal information and checkout data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />
      <section className="pt-32 sm:pt-40 pb-20 px-6 sm:px-10 max-w-4xl mx-auto w-full text-[#1F2A24]">
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#B99A65] block mb-2">
          LEGAL & PRIVACY
        </span>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase mb-8">
          PRIVACY POLICY
        </h1>
        <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-[#5A605C] bg-white border border-[#E5DFD4] p-6 sm:p-10">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              INFORMATION WE COLLECT
            </h2>
            <p>
              When you browse or place an order with ELYNE LUXE, we collect only the details necessary to fulfill your order and provide client support, such as your name, shipping address, email, and phone number.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              SECURE PAYMENTS
            </h2>
            <p>
              All checkout transactions are processed securely through Shopify&apos;s encrypted payment infrastructure. ELYNE LUXE never stores your full card details.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              DATA PROTECTION
            </h2>
            <p>
              We do not sell or rent your personal information to third parties. Information is shared solely with trusted logistics and payment partners to complete your delivery.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
