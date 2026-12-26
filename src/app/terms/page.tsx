import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Elyne Luxe UAE",
  description: "Terms and conditions governing purchases, pricing in AED, and intellectual property at Elyne Luxe.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />
      <section className="pt-32 sm:pt-40 pb-20 px-6 sm:px-10 max-w-4xl mx-auto w-full text-[#1F2A24]">
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#B99A65] block mb-2">
          LEGAL & PRIVACY
        </span>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase mb-8">
          TERMS & CONDITIONS
        </h1>
        <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-[#5A605C] bg-white border border-[#E5DFD4] p-6 sm:p-10">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              GENERAL
            </h2>
            <p>
              By accessing and placing an order on ELYNE LUXE (elyneluxe.com), you agree to the terms and conditions outlined on this page.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              PRICING & AVAILABILITY
            </h2>
            <p>
              All prices are listed in UAE Dirhams (AED) inclusive of VAT where applicable. Product availability is synchronized with our atelier inventory and is subject to change without prior notice.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              INTELLECTUAL PROPERTY
            </h2>
            <p>
              All designs, photography, trademarks, and content on this website belong exclusively to ELYNE LUXE and may not be reproduced without written permission.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
