import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kandura vs Thobe: What Is the Difference? | Elyne Luxe",
  description: "Kandura vs thobe explained: the Emirati kandura is collarless with a tassel, while thobe is the wider term for long robes including Saudi and Moroccan styles. Fabric, fit and which to choose in the UAE.",
  alternates: { canonical: "/guides/kandura-vs-thobe" },
};

export default function KanduraVsThobePage() {
  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />
      <section className="pt-32 sm:pt-40 pb-20 px-4 sm:px-8 max-w-3xl mx-auto w-full text-[#1F2A24]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7A5F2E] mb-2">ELYNE LUXE GUIDE</p>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.08em] uppercase mb-6">Kandura vs Thobe: What Is the Difference?</h1>
        <div className="space-y-5 text-sm sm:text-base text-[#3A423E] leading-relaxed">
          <p>If you are shopping for a long robe in the UAE, you will see two words again and again: kandura and thobe. They are related, but they are not exactly the same thing.</p>
          <h2 className="text-base sm:text-lg font-semibold tracking-[0.1em] uppercase pt-4">What is a kandura?</h2>
          <p>The kandura is the traditional dress of Emirati men. It is a long, loose robe, usually white or in soft neutral colours, with a collarless round neckline, a clean front placket, and a distinctive tassel at the neck called the tarboosh. The cut is straight and flowing, made to stay cool and elegant in the Gulf heat. In the UAE, a kandura is worn every day, and a fresh, well-tailored kandura is also the choice for Friday prayers, Eid, weddings and family occasions.</p>
          <h2 className="text-base sm:text-lg font-semibold tracking-[0.1em] uppercase pt-4">What is a thobe?</h2>
          <p>Thobe (also spelled thob or thawb) is the wider Arabic word for a long robe. A Saudi thobe usually has a shirt-style collar and cuffs. A Moroccan thobe may have a hood and decorative sfifa braiding. So every kandura is a type of thobe, but not every thobe is a kandura: kandura means the Emirati style specifically.</p>
          <h2 className="text-base sm:text-lg font-semibold tracking-[0.1em] uppercase pt-4">Fabric: why Zibda matters</h2>
          <p>Premium Emirati kanduras are often tailored from Zibda fabric, a smooth, light textile with a soft sheen that drapes cleanly and breathes well in warm weather. Fabric quality decides how the robe falls, how it feels through a long day, and how it looks after washing and ironing.</p>
          <h2 className="text-base sm:text-lg font-semibold tracking-[0.1em] uppercase pt-4">Which one should you choose?</h2>
          <p>For daily wear, Friday prayers and Eid in the UAE, choose an Emirati kandura. For a different regional look, a Moroccan thobe with sfifa embroidery or a hooded cut is a beautiful alternative. For boys, a matching kandura in the same fabric creates the classic father and son look for Eid and family photos.</p>
          <p>Browse our <Link href="/collections/emirati-thobes" className="underline text-[#7A5F2E]">Emirati thobes</Link>, <Link href="/collections/men" className="underline text-[#7A5F2E]">men&apos;s collection</Link> and <Link href="/collections/father-son-collection" className="underline text-[#7A5F2E]">Father and Son kanduras</Link>, and check your height against our <Link href="/size-guide" className="underline text-[#7A5F2E]">kandura size guide</Link> before ordering.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
