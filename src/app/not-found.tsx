import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />
      <section className="flex-1 flex flex-col items-center justify-center py-40 px-6 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B99A65] mb-3">
          404 — ELYNE LUXE ATELIER
        </span>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase text-[#1F2A24] mb-4">
          PAGE NOT FOUND
        </h1>
        <p className="text-xs sm:text-sm text-[#5A605C] max-w-md mb-8 font-light leading-relaxed">
          The requested piece or collection could not be found. Explore our curated Emirati Kanduras and Thobes below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="px-7 py-3 bg-[#1F2A24] text-[#F9F5EF] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B99A65] hover:text-[#1F2A24] transition-colors"
          >
            RETURN HOME
          </Link>
          <Link
            href="/collections/men"
            className="px-7 py-3 border border-[#1F2A24] text-[#1F2A24] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1F2A24] hover:text-[#F9F5EF] transition-colors"
          >
            MEN&apos;S COLLECTION
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
