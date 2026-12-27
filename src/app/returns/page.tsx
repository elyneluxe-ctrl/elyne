import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Exchange Policy | Elyne Luxe UAE",
  description: "3-day size exchange policy on unworn, unwashed, unaltered Elyne Luxe garments.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />
      <section className="pt-32 sm:pt-40 pb-20 px-6 sm:px-10 max-w-4xl mx-auto w-full text-[#1F2A24]">
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#B99A65] block mb-2">
          CLIENT CARE
        </span>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase mb-8">
          EXCHANGE POLICY
        </h1>
        <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-[#5A605C] bg-white border border-[#E5DFD4] p-6 sm:p-10">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              3-DAY EXCHANGE WINDOW
            </h2>
            <p>
              We offer size exchanges within 3 days of delivery. Items must be unworn, unwashed, unaltered, and in their original packaging with all tags attached.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              HOW TO REQUEST AN EXCHANGE
            </h2>
            <p>
              To request an exchange, please contact our concierge team via WhatsApp or the Contact page with your order number and preferred replacement size.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              EXCHANGE CONDITIONS
            </h2>
            <p>
              Items showing signs of wear, stains, damage caused by the customer, or alterations will not be accepted for exchange. All exchanges are subject to inspection and stock availability.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              NO RETURNS OR REFUNDS
            </h2>
            <p>
              We follow an exchange-only policy. Returns and refunds are not accepted for change-of-mind purchases, except where required under applicable UAE consumer protection laws.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
