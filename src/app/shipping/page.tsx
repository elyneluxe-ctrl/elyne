import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shipping & Delivery | Elyne Luxe UAE",
  description: "UAE & GCC delivery timelines, order tracking, and signature packaging at Elyne Luxe.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />
      <section className="pt-32 sm:pt-40 pb-20 px-6 sm:px-10 max-w-4xl mx-auto w-full text-[#1F2A24]">
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#B99A65] block mb-2">
          CLIENT CARE
        </span>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase mb-8">
          SHIPPING & DELIVERY
        </h1>
        <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-[#5A605C] bg-white border border-[#E5DFD4] p-6 sm:p-10">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              UAE & GCC DELIVERY
            </h2>
            <p>
              Orders within the United Arab Emirates are dispatched within 1–2 business days and delivered within 2–3 business days. GCC and international deliveries typically arrive within 4–7 business days depending on destination customs.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              ORDER TRACKING
            </h2>
            <p>
              Once your order is dispatched, you will receive an automated confirmation with your courier tracking number via email or SMS.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1F2A24] mb-2">
              PACKAGING
            </h2>
            <p>
              Every ELYNE LUXE garment is carefully inspected, steamed, and presented in protective signature packaging to ensure it arrives in pristine condition.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
