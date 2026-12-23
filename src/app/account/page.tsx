"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { User, Lock, Mail, ArrowRight, Heart, ShoppingBag } from "lucide-react";

export default function AccountPage() {
  const { isRtl, wishlist, itemCount, openCart } = useCart();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const storeDomain =
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "elyneluxe.myshopify.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target =
      mode === "login"
        ? `https://${storeDomain}/account/login`
        : `https://${storeDomain}/account/register`;
    window.location.href = target;
  };

  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      <Navbar />

      <section className="pt-32 sm:pt-40 pb-20 px-4 sm:px-8 max-w-4xl mx-auto w-full">
        <div className="text-center mb-10">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#B99A65] block mb-2">
            {isRtl ? "حسابي في إيلين لوكس" : "ELYNE LUXE ATELIER"}
          </span>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase text-[#1F2A24]">
            {isRtl ? "الحساب الشخصي" : "CLIENT ACCOUNT"}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Login / Register Card */}
          <div className="md:col-span-2 bg-white border border-[#E5DFD4] p-6 sm:p-10 shadow-xs">
            <div className="flex border-b border-[#E5DFD4] mb-6">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`pb-3 px-4 text-xs font-semibold tracking-[0.18em] uppercase transition-colors border-b-2 ${
                  mode === "login"
                    ? "border-[#1F2A24] text-[#1F2A24]"
                    : "border-transparent text-[#5A605C] hover:text-[#1F2A24]"
                }`}
              >
                {isRtl ? "تسجيل الدخول" : "SIGN IN"}
              </button>
              <button
                type="button"
                onClick={() => setMode("register")}
                className={`pb-3 px-4 text-xs font-semibold tracking-[0.18em] uppercase transition-colors border-b-2 ${
                  mode === "register"
                    ? "border-[#1F2A24] text-[#1F2A24]"
                    : "border-transparent text-[#5A605C] hover:text-[#1F2A24]"
                }`}
              >
                {isRtl ? "إنشاء حساب" : "CREATE ACCOUNT"}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === "register" && (
                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.15em] uppercase text-[#1F2A24] mb-2">
                    {isRtl ? "الاسم الكامل" : "FULL NAME"}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#5A605C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isRtl ? "الاسم الكامل" : "Enter your full name"}
                      className="w-full pl-10 pr-4 py-3 bg-[#F9F5EF] border border-[#D6CEBE] text-xs text-[#1F2A24] focus:outline-none focus:border-[#1F2A24]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold tracking-[0.15em] uppercase text-[#1F2A24] mb-2">
                  {isRtl ? "البريد الإلكتروني" : "EMAIL ADDRESS"}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#5A605C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-[#F9F5EF] border border-[#D6CEBE] text-xs text-[#1F2A24] focus:outline-none focus:border-[#1F2A24]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold tracking-[0.15em] uppercase text-[#1F2A24] mb-2">
                  {isRtl ? "كلمة المرور" : "PASSWORD"}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#5A605C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-[#F9F5EF] border border-[#D6CEBE] text-xs text-[#1F2A24] focus:outline-none focus:border-[#1F2A24]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1F2A24] text-[#F9F5EF] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B99A65] hover:text-[#1F2A24] transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse cursor-pointer"
              >
                <span>
                  {mode === "login"
                    ? isRtl
                      ? "تسجيل الدخول"
                      : "SIGN IN TO ACCOUNT"
                    : isRtl
                      ? "إنشاء الحساب"
                      : "CREATE ACCOUNT"}
                </span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </form>
          </div>

          {/* Quick Summary Sidebar */}
          <div className="space-y-4">
            <div className="bg-white border border-[#E5DFD4] p-6">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse mb-2">
                <Heart className="w-4 h-4 text-[#B99A65]" />
                <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#1F2A24]">
                  {isRtl ? "المفضلة" : "SAVED PIECES"}
                </h2>
              </div>
              <p className="text-xs text-[#5A605C] mb-4">
                {wishlist.length}{" "}
                {isRtl ? "قطع محفوظة في المفضلة" : "items in your wishlist"}
              </p>
              <Link
                href="/collections/men"
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1F2A24] hover:text-[#B99A65] transition-colors"
              >
                {isRtl ? "تصفح التشكيلة →" : "EXPLORE COLLECTION →"}
              </Link>
            </div>

            <div className="bg-white border border-[#E5DFD4] p-6">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse mb-2">
                <ShoppingBag className="w-4 h-4 text-[#B99A65]" />
                <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#1F2A24]">
                  {isRtl ? "حقيبة التسوق" : "SHOPPING BAG"}
                </h2>
              </div>
              <p className="text-xs text-[#5A605C] mb-4">
                {itemCount} {isRtl ? "قطع في الحقيبة" : "items in your bag"}
              </p>
              <button
                type="button"
                onClick={openCart}
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1F2A24] hover:text-[#B99A65] transition-colors cursor-pointer"
              >
                {isRtl ? "عرض الحقيبة →" : "VIEW BAG →"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
