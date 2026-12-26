import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Returns & Exchanges | Elyne Luxe UAE",
  description: "14-day return and size exchange policy on standard-size Elyne Luxe garments.",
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
          RETURNS & EXCHANGES
        </h1>
        <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-[#5A605C] bg-white border border-[#E5DFD4] p-6 sm:p-10">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              14-DAY EXCHANGE & RETURN WINDOW
            </h2>
            <p>
              We offer returns and size exchanges within 14 days of delivery on all standard-size garments. Items must be unworn, unwashed, unaltered, and returned in their original packaging with all tags attached.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              HOW TO REQUEST A RETURN
            </h2>
            <p>
              To initiate a return or size exchange, please contact our concierge team via WhatsApp or the Contact page with your order number and preferred replacement size.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              REFUND PROCESSING
            </h2>
            <p>
              Once your returned piece is received and inspected, refunds are processed back to your original payment method within 5–7 business days.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
