"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SizeChartModal from "@/components/SizeChartModal";
import { useCart } from "@/context/CartContext";
import { Product, getProductByHandle, getBestSellerProducts, createShopifyCart } from "@/lib/shopify";
import {
  Heart,
  Truck,
  RotateCcw,
  Sparkles,
  Gem,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Check,
  Ruler,
  ShoppingBag,
  Zap,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";

export default function ProductDetailClient({
  handle,
  initialProduct = null
}: {
  handle: string;
  initialProduct?: Product | null;
}) {
  const router = useRouter();
  const { addToCart, openCart, wishlist, toggleWishlist, t, isRtl } = useCart();
  const [product, setProduct] = useState<Product | null>(initialProduct);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(!initialProduct);

  // Active selection states
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const opts: Record<string, string> = {};
    if (initialProduct?.options) {
      initialProduct.options.forEach((opt) => {
        if (opt.values && opt.values.length > 0) opts[opt.name] = opt.values[0];
      });
    }
    if (initialProduct?.availableSizes && initialProduct.availableSizes.length > 0) {
      opts["Size"] = initialProduct.availableSizes[0];
    }
    return opts;
  });
  const [selectedSize, setSelectedSize] = useState<string>(
    initialProduct?.availableSizes?.[0] || ""
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [variantImageOverride, setVariantImageOverride] = useState<{ url: string; altText?: string } | null>(null);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("fabric");
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [sizeChartTab, setSizeChartTab] = useState<"men" | "kids">("men");

  useEffect(() => {
    async function loadProduct() {
      if (!handle) return;
      try {
        if (!initialProduct) {
          setLoading(true);
          const prod = await getProductByHandle(handle);
          if (prod) {
            setProduct(prod);
            const initialOptions: Record<string, string> = {};
            if (prod.options && prod.options.length > 0) {
              prod.options.forEach((opt) => {
                if (opt.values && opt.values.length > 0) {
                  initialOptions[opt.name] = opt.values[0];
                }
              });
            }
            if (prod.availableSizes && prod.availableSizes.length > 0) {
              setSelectedSize(prod.availableSizes[0]);
              initialOptions["Size"] = prod.availableSizes[0];
            }
            setSelectedOptions(initialOptions);
          }
        }
        const bestSellers = await getBestSellerProducts();
        setRelatedProducts(bestSellers.filter((p) => p.handle !== handle).slice(0, 4));
      } catch (err) {
        console.error("Error loading product:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [handle]);

  // Find currently matched variant based on selected options or size
  const currentVariant = useMemo(() => {
    if (!product || !product.variants || product.variants.length === 0) return null;

    // Check if variant has selectedOptions
    const optionKeys = Object.keys(selectedOptions);
    if (optionKeys.length > 0) {
      const match = product.variants.find((v) => {
        if (v.selectedOptions && v.selectedOptions.length > 0) {
          return v.selectedOptions.every(
            (opt) => selectedOptions[opt.name] === opt.value
          );
        }
        return false;
      });
      if (match) return match;
    }

    // Fallback: match by title / size
    if (selectedSize) {
      const sizeMatch = product.variants.find(
        (v) => v.title === selectedSize || v.title.includes(selectedSize)
      );
      if (sizeMatch) return sizeMatch;
    }

    return product.variants[0];
  }, [product, selectedOptions, selectedSize]);

  useEffect(() => {
    if (!product?.images?.length) return;

    const colorOptionKey = Object.keys(selectedOptions).find((k) =>
      ["color", "colour"].includes(k.toLowerCase())
    );
    const selectedColor = colorOptionKey ? selectedOptions[colorOptionKey]?.toLowerCase() : "";

    // 1. Find image from currentVariant (only if it matches selectedColor), or any variant sharing the same selected color
    const matchesSelectedColor = (v: (typeof product.variants)[number]) =>
      !selectedColor ||
      v.selectedOptions?.some(
        (o) =>
          ["color", "colour"].includes(o.name.toLowerCase()) &&
          o.value.toLowerCase() === selectedColor
      );

    const variantWithImage =
      (currentVariant?.image?.url && matchesSelectedColor(currentVariant) ? currentVariant : null) ||
      (selectedColor
        ? product.variants.find((v) => v.image?.url && matchesSelectedColor(v))
        : null);

    if (variantWithImage?.image?.url) {
      const variantBaseUrl = variantWithImage.image.url.split("?")[0];
      const matchIndex = product.images.findIndex(
        (img) => img.url.split("?")[0] === variantBaseUrl
      );
      if (matchIndex !== -1) {
        setVariantImageOverride(null);
        setActiveImageIndex(matchIndex);
        return;
      }
      // If variant image isn't in the first 10 gallery images, display it directly
      setVariantImageOverride(variantWithImage.image);
      return;
    }

    setVariantImageOverride(null);

    // 2. Fallback: match by selected color name in image altText or URL
    if (selectedColor) {
      const colorMatchIndex = product.images.findIndex(
        (img) =>
          (img.altText && img.altText.toLowerCase().includes(selectedColor)) ||
          img.url.toLowerCase().includes(selectedColor)
      );
      if (colorMatchIndex !== -1) {
        setActiveImageIndex(colorMatchIndex);
        return;
      }

      // 3. Fallback: match by color option index when gallery images correspond to colors
      const colorOpt = product.options?.find((o) => ["color", "colour"].includes(o.name.toLowerCase()));
      if (colorOpt) {
        const colorIdx = colorOpt.values.findIndex((v) => v.toLowerCase() === selectedColor);
        if (colorIdx !== -1 && colorIdx < product.images.length) {
          setActiveImageIndex(colorIdx);
        }
      }
    }
  }, [currentVariant, product, selectedOptions]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-40">
          <div className="w-10 h-10 border-2 border-[#1F2A24] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-[0.2em] text-[#1F2A24]/70">
            {isRtl ? "جاري تحميل التصميم الفاخر..." : "LOADING ARTISANAL CREATION..."}
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F9F5EF] flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-40 px-6 text-center">
          <h1 className="text-2xl font-semibold tracking-wider text-[#1F2A24] uppercase mb-4">
            {isRtl ? "المنتج غير متوفر" : "PRODUCT NOT FOUND"}
          </h1>
          <p className="text-xs text-[#5A605C] mb-8">
            {isRtl
              ? "القطعة الحصرية المطلوبة غير متوفرة حالياً أو قيد التفصيل في الأتيليه."
              : "The requested bespoke piece is currently unavailable or being tailored."}
          </p>
          <Link
            href="/"
            className="px-8 py-3 bg-[#1F2A24] text-[#F9F5EF] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B99A65] hover:text-[#1F2A24] transition-colors"
          >
            {isRtl ? "العودة للرئيسية" : "RETURN TO ATELIER"}
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const images = product.images && product.images.length > 0 ? product.images : [product.featuredImage];
  const activeImage = variantImageOverride || images[activeImageIndex] || product.featuredImage;

  const displayPrice = currentVariant ? currentVariant.price : product.price;
  const isAvailableForSale = currentVariant ? currentVariant.availableForSale : product.availableForSale;

  const handleAddToCart = () => {
    if (!isAvailableForSale) return;
    const selectedVariant = currentVariant || product.variants[0] || {
      id: `var-${product.id}-${selectedSize || "default"}`,
      title: selectedSize ? `Size ${selectedSize}` : "Default",
      price: product.price,
      availableForSale: true
    };

    addToCart(product, selectedVariant.id, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
    openCart();
  };

  const handleBuyNow = async () => {
    if (!product || !isAvailableForSale) return;
    setIsBuyingNow(true);

    try {
      const selectedVariant = currentVariant || product.variants[0] || {
        id: `var-${product.id}-${selectedSize || "default"}`,
        title: selectedSize ? `Size ${selectedSize}` : "Default",
        price: product.price,
        availableForSale: true
      };

      // Add to local state so cart is persistent
      addToCart(product, selectedVariant.id, quantity);

      // Attempt live Shopify Cart creation
      const cart = await createShopifyCart([
        {
          merchandiseId: selectedVariant.id,
          quantity
        }
      ]);

      if (cart?.checkoutUrl) {
        window.location.href = cart.checkoutUrl;
        return;
      }
    } catch (err) {
      console.warn("Direct checkout redirect fallback:", err);
    }

    const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "elyneluxe.myshopify.com";
    window.location.href = `https://${storeDomain}/cart`;
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <main className="min-h-screen bg-[#F9F5EF] flex flex-col selection:bg-[#1F2A24] selection:text-[#F9F5EF]">
      {/* Navigation */}
      <Navbar />

      {/* Breadcrumbs */}
      <div className="pt-28 sm:pt-32 pb-4 px-4 sm:px-8 lg:px-14 max-w-7xl mx-auto w-full">
        <nav className="flex items-center space-x-2 rtl:space-x-reverse text-[10px] sm:text-xs text-[#5A605C] uppercase tracking-[0.16em]">
          <Link href="/" className="hover:text-[#1F2A24] transition-colors">
            {isRtl ? "الرئيسية" : "HOME"}
          </Link>
          <ChevronRight className="w-3 h-3 text-[#B0A795] rtl:rotate-180" />
          <Link
            href={
              /boy|kid/i.test(`${product.title} ${product.handle}`)
                ? "/collections/kids-thobes"
                : /moroccan/i.test(`${product.title} ${product.handle}`)
                  ? "/collections/moroccan-thobes"
                  : /scarf/i.test(`${product.title} ${product.handle}`)
                    ? "/collections/headscarf"
                    : "/collections/men"
            }
            className="hover:text-[#1F2A24] transition-colors"
          >
            {/boy|kid/i.test(`${product.title} ${product.handle}`)
              ? isRtl ? "تشكيلة الأولاد" : "BOYS"
              : /moroccan/i.test(`${product.title} ${product.handle}`)
                ? isRtl ? "الكنادير المغربية" : "MOROCCAN THOBES"
                : /scarf/i.test(`${product.title} ${product.handle}`)
                  ? isRtl ? "غترة وشماغ" : "HEADSCARF"
                  : isRtl ? "تشكيلة الرجال" : "MEN"}
          </Link>
          <ChevronRight className="w-3 h-3 text-[#B0A795] rtl:rotate-180" />
          <span className="text-[#1F2A24] font-medium truncate max-w-[200px] sm:max-w-none">
            {product.title}
          </span>
        </nav>
      </div>

      {/* Main Product Stage */}
      <section className="py-4 sm:py-8 px-4 sm:px-8 lg:px-14 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails (Vertical on desktop, horizontal on mobile) */}
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto shrink-0 pb-2 sm:pb-0 sm:w-22">
                {images.map((img, i) => (
                  <button
                    key={img.url + i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`relative w-20 h-24 sm:w-22 sm:h-28 bg-[#EFE9DF] overflow-hidden border transition-all shrink-0 group ${activeImageIndex === i
                      ? "border-[#B99A65] ring-2 ring-[#B99A65] shadow-sm"
                      : "border-[#DCD5C7] opacity-70 hover:opacity-100 hover:border-[#1F2A24]"
                      }`}
                    aria-label={`View angle ${i + 1}`}
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || product.title}
                      fill
                      className="object-cover object-top"
                    />
                    <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[8px] font-medium px-1 rounded-xs">
                      0{i + 1}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Main Primary Image Display */}
            <div className="relative flex-1 bg-[#EFE9DF] overflow-hidden group self-start">
              <Image
                src={activeImage.url}
                alt={activeImage.altText || product.title}
                width={1000}
                height={1200}
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="w-full h-auto object-contain transform group-hover:scale-102 transition-transform duration-700 ease-out"
              />

              {/* Prev / Next Chevrons on Main Image */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? "right-3" : "left-3"
                      } z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white text-[#1F2A24] shadow-md flex items-center justify-center transition-all duration-200 active:scale-95`}
                    aria-label="Previous image angle"
                  >
                    {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? "left-3" : "right-3"
                      } z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white text-[#1F2A24] shadow-md flex items-center justify-center transition-all duration-200 active:scale-95`}
                    aria-label="Next image angle"
                  >
                    {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  </button>
                </>
              )}

              {/* Image Counter Badge */}
              {images.length > 1 && (
                <div
                  className={`absolute bottom-3 ${isRtl ? "left-3" : "right-3"
                    } z-20 bg-black/65 backdrop-blur-xs text-white text-[10px] font-medium tracking-widest px-2.5 py-1`}
                >
                  {activeImageIndex + 1} / {images.length}
                </div>
              )}

              {/* Active Angle Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 pt-10 text-left rtl:text-right pointer-events-none">
                <p className="text-[11px] sm:text-xs text-white/95 font-light tracking-wider drop-shadow-xs truncate">
                  {activeImage.altText || product.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Product Purchasing & Specifications */}
          <div className={`lg:col-span-5 flex flex-col justify-start ${isRtl ? "text-right" : "text-left"}`}>
            {/* Title & Category */}
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-[#B99A65] block mb-2">
              {product.title.toLowerCase().includes("moroccan")
                ? isRtl ? "الفخامة المغربية الأصيلة" : "MOROCCAN TRADITIONAL LUXURY"
                : product.title.toLowerCase().includes("emirati") && !product.title.toLowerCase().includes("zibda")
                  ? isRtl ? "تشكيلة فاخرة حصرية" : "EXCLUSIVE LUXURY COLLECTION"
                  : isRtl ? "الزبدة الفاخرة" : "PREMIUM ZIBDA"}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.1em] text-[#1F2A24] uppercase leading-tight mb-3">
              {product.title}
            </h1>

            {/* Pricing */}
            <div className="flex items-baseline space-x-3 rtl:space-x-reverse mb-6">
              <span className="text-xl sm:text-2xl font-normal text-[#1F2A24] tracking-wider">
                {t.nav.currency} {displayPrice.amount}
              </span>
              <span className="text-[11px] text-[#5A605C] tracking-wide font-light">
                {isRtl ? "(شامل ضريبة القيمة المضافة)" : "(Inclusive of VAT)"}
              </span>
            </div>

            {/* Editorial Overview Description */}
            <p className="text-xs sm:text-sm text-[#4A524D] font-light leading-relaxed mb-8 pb-6 border-b border-[#E6E0D3]">
              {product.description}
            </p>

            {/* Dynamic Shopify Options: Colors, Sizes, Fits, etc. */}
            {product.options && product.options.length > 0 ? (
              <div className="space-y-6 mb-6">
                {product.options.map((option) => {
                  const isSizeOption = option.name.toLowerCase().includes("size") || option.name.toLowerCase().includes("length");
                  const currentValue = selectedOptions[option.name] || option.values[0];

                  return (
                    <div key={option.name}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F2A24]">
                          {option.name}: <span className="font-light text-[#5A605C]">{currentValue}</span>
                        </span>
                        {isSizeOption && (
                          <button
                            type="button"
                            onClick={() => {
                              const isSonOpt = /son|boy|kid/i.test(option.name);
                              const isFatherProduct = /father/i.test(`${product.title} ${product.handle}`);
                              const isKidsProduct =
                                !isFatherProduct &&
                                (/boy|kid/i.test(`${product.title} ${product.handle}`) ||
                                  product.options?.some((o) =>
                                    o.values.some((v) => ["34", "36", "38", "40", "42", "44", "46", "48", "50"].includes(v.trim()))
                                  ) ||
                                  product.availableSizes?.some((s) => /\b(34|36|38|40|42|44|46|48|50)\b/.test(s)));
                              setSizeChartTab(isSonOpt || isKidsProduct ? "kids" : "men");
                              setIsSizeChartOpen(true);
                            }}
                            className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B99A65] hover:text-[#1F2A24] transition-colors cursor-pointer"
                          >
                            <Ruler className="w-3.5 h-3.5" />
                            <span>{isRtl ? "دليل المقاسات" : "SIZE CHART"}</span>
                          </button>
                        )}
                      </div>

                      {/* Option Pills Grid */}
                      <div className="flex flex-wrap gap-2">
                        {option.values.map((val) => {
                          const isSelected = currentValue === val;
                          return (
                            <button
                              key={val}
                              onClick={() => {
                                setSelectedOptions((prev) => ({ ...prev, [option.name]: val }));
                                if (isSizeOption) {
                                  setSelectedSize(val);
                                }
                              }}
                              className={`px-4 py-2.5 text-xs tracking-wider font-medium border transition-all ${isSelected
                                ? "bg-[#1F2A24] text-[#F9F5EF] border-[#1F2A24] shadow-sm"
                                : "bg-white text-[#1F2A24] border-[#DCD5C7] hover:border-[#1F2A24]"
                                }`}
                            >
                              {val}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : product.availableSizes && product.availableSizes.length > 0 ? (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F2A24]">
                    {isRtl ? "اختر المقاس (طول الثوب)" : "SELECT SIZE (THOBE LENGTH)"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSizeChartOpen(true)}
                    className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B99A65] hover:text-[#1F2A24] transition-colors cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{isRtl ? "دليل المقاسات" : "SIZE CHART"}</span>
                  </button>
                </div>

                {/* Size Pills Grid */}
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs tracking-wider font-medium border transition-all ${selectedSize === size
                        ? "bg-[#1F2A24] text-[#F9F5EF] border-[#1F2A24] shadow-sm"
                        : "bg-white text-[#1F2A24] border-[#DCD5C7] hover:border-[#1F2A24]"
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Fallback Size Chart link when product has no size options */}
            {!product.options?.some((o) => o.name.toLowerCase().includes("size") || o.name.toLowerCase().includes("length")) &&
              (!product.availableSizes || product.availableSizes.length === 0) &&
              !product.title.toLowerCase().includes("scarf") && (
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={() => setIsSizeChartOpen(true)}
                    className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B99A65] hover:text-[#1F2A24] transition-colors cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{isRtl ? "دليل المقاسات" : "SIZE CHART"}</span>
                  </button>
                </div>
              )}

            {/* Quantity Selector & Add to Bag Buttons */}
            {/* Live Inventory Stock Urgency or Out of Stock Notice */}
            {!isAvailableForSale ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-[#8A3A3A] bg-[#8A3A3A]/10 border border-[#8A3A3A]/30 px-3.5 py-2.5 rounded-xs mb-4">
                <span className="w-2 h-2 rounded-full bg-[#8A3A3A] shrink-0" />
                <span className="font-semibold uppercase tracking-wider">
                  {isRtl ? "نفدت الكمية حالياً" : "OUT OF STOCK"}
                </span>
                <span className="text-[#5A605C] font-light">
                  {isRtl ? "— هذه القطعة غير متوفرة حالياً" : "— this selection is currently unavailable"}
                </span>
              </div>
            ) : currentVariant && typeof currentVariant.quantityAvailable === "number" && currentVariant.quantityAvailable > 0 && currentVariant.quantityAvailable < 5 ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-[#B99A65] bg-[#B99A65]/10 border border-[#B99A65]/30 px-3.5 py-2.5 rounded-xs mb-4">
                <span className="w-2 h-2 rounded-full bg-[#B99A65] animate-pulse shrink-0" />
                <span className="font-medium">
                  {isRtl
                    ? `متبقي ${currentVariant.quantityAvailable} فقط في المخزون — اطلب الآن!`
                    : `Only ${currentVariant.quantityAvailable} ${currentVariant.quantityAvailable === 1 ? "piece" : "pieces"} left in stock — order soon!`}
                </span>
              </div>
            ) : null}

            <div className="space-y-3 pt-2 mb-8">
              <div className="flex items-center gap-3">
                {/* Quantity Controls */}
                <div className={`flex items-center border border-[#DCD5C7] bg-white h-12 px-3 ${!isAvailableForSale ? "opacity-40 pointer-events-none" : ""}`}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={!isAvailableForSale}
                    className="p-1 text-[#1F2A24] hover:text-[#B99A65] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold text-[#1F2A24]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={!isAvailableForSale}
                    className="p-1 text-[#1F2A24] hover:text-[#B99A65] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Primary Add To Bag Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={!isAvailableForSale}
                  className="flex-1 h-12 bg-[#1F2A24] text-[#F9F5EF] text-xs font-semibold tracking-[0.22em] uppercase hover:bg-[#B99A65] hover:text-[#1F2A24] disabled:bg-[#A39E93] disabled:text-[#F9F5EF] disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse shadow-md active:scale-[0.99]"
                >
                  {!isAvailableForSale ? (
                    <span>{isRtl ? "نفدت الكمية" : "OUT OF STOCK"}</span>
                  ) : addedAnimation ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>{isRtl ? "تمت الإضافة للحقيبة" : "ADDED TO BAG"}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{t.bestSellers.addToBag}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Express Direct Checkout / Buy Now Button */}
              <button
                onClick={handleBuyNow}
                disabled={!isAvailableForSale || isBuyingNow}
                className="w-full h-12 border-2 border-[#1F2A24] bg-[#F9F5EF] text-[#1F2A24] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#1F2A24] hover:text-[#F9F5EF] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse cursor-pointer shadow-sm active:scale-[0.99]"
              >
                {!isAvailableForSale ? (
                  <span>{isRtl ? "المنتج غير متوفر حالياً" : "UNAVAILABLE"}</span>
                ) : isBuyingNow ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isRtl ? "جاري التجهيز والدفع..." : "PROCEEDING TO CHECKOUT..."}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-[#B99A65] fill-[#B99A65]" />
                    <span>{isRtl ? "اشتري الآن" : "BUY NOW"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Luxury Complimentary Services */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#E6E0D3] text-[11px] text-[#5A605C] mb-8">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Gem className="w-4 h-4 text-[#B99A65] shrink-0" />
                <span>{isRtl ? "جودة استثنائية" : "Exceptional Quality"}</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Sparkles className="w-4 h-4 text-[#B99A65] shrink-0" />
                <span>{isRtl ? "أناقة خالدة" : "Timeless Elegance"}</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <ShieldCheck className="w-4 h-4 text-[#B99A65] shrink-0" />
                <span>{isRtl ? "دفع آمن ومشفر" : "Secure Checkout"}</span>
              </div>
            </div>

            {/* Accordion Sections: Details & Craftsmanship */}
            <div className="space-y-3">
              {/* Accordion 1: Fabric & Craftsmanship */}
              <div className="border-b border-[#E6E0D3] pb-3">
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === "fabric" ? null : "fabric")
                  }
                  className="w-full flex items-center justify-between text-xs font-semibold tracking-[0.16em] uppercase text-[#1F2A24] py-1"
                >
                  <span>{isRtl ? "الأقمشة والحرفية" : "FABRIC & CRAFTSMANSHIP"}</span>
                  <span className="text-base text-[#B99A65]">
                    {activeAccordion === "fabric" ? "−" : "+"}
                  </span>
                </button>
                {activeAccordion === "fabric" && (
                  <div className="pt-2 text-xs text-[#5A605C] font-light space-y-1.5 leading-relaxed">
                    {product.title.toLowerCase().includes("father") || product.handle.toLowerCase().includes("father") ? (
                      <>
                        <p>• {isRtl ? "القماش: قماش الزبدة الفاخر" : "Fabric: Premium Zibda Material"}</p>
                        <p>• {isRtl ? "أزرار ذهبية أنيقة" : "Elegant gold-tone buttons"}</p>
                        <p>• {isRtl ? "تفاصيل معدنية مميزة على الياقة والجيب" : "Signature metallic collar and pocket detailing"}</p>
                        <p>• {isRtl ? "تصميم متناسق للأب والابن" : "Coordinated Father & Son design"}</p>
                      </>
                    ) : product.title.toLowerCase().includes("scarf") || product.handle.toLowerCase().includes("scarf") ? (
                      <>
                        <p>• {isRtl ? "نسيج قطني فاخر ١٠٠٪ مسامي لراحة طوال اليوم." : "100% breathable premium cotton weave for all-day comfort."}</p>
                        <p>• {isRtl ? "نقوش منسوجة بحرفية عالية مع حواف متقنة." : "Artisanal woven patterns with traditional finished edges."}</p>
                        <p>• {isRtl ? "انسيابية خفيفة مثالية للاستخدام اليومي والمناسبات." : "Lightweight drape ideal for everyday and occasion wear."}</p>
                      </>
                    ) : product.title.toLowerCase().includes("japanese") ? (
                      <>
                        <p>• {isRtl ? "قماش ياباني فاخر لراحة وتهوية مثالية." : "Premium Japanese fabric for breathable comfort."}</p>
                        <p>• {isRtl ? "أرقى تشكيلاتنا مع ياقة إماراتية متقنة وأزرار صدفية أصلية." : "Our finest collection featuring hand-finished Emirati collar and reinforced button loops."}</p>
                        <p>• {isRtl ? "انسيابية مسامية مصممة لأجواء الخليج والمناسبات الرسمية." : "Crisp, breathable drape engineered for the UAE climate and formal occasions."}</p>
                      </>
                    ) : product.title.toLowerCase().includes("emirati") &&
                      !product.title.toLowerCase().includes("zibda") &&
                      !product.description?.toLowerCase().includes("zibda") ? (
                      <>
                        <p>• {isRtl ? "قماش ياباني مقاوم للتجعد لأناقة متواصلة طوال اليوم." : "Wrinkle-free Japanese fabric crafted for effortless all-day elegance."}</p>
                        <p>• {isRtl ? "أرقى تشكيلاتنا مع ياقة إماراتية متقنة وأزرار صدفية أصلية." : "Our finest collection featuring hand-finished Emirati collar and reinforced button loops."}</p>
                        <p>• {isRtl ? "انسيابية مسامية مصممة لأجواء الخليج والمناسبات الرسمية." : "Crisp, breathable drape engineered for the UAE climate and formal occasions."}</p>
                      </>
                    ) : product.title.toLowerCase().includes("zibda") || product.description?.toLowerCase().includes("zibda") || product.title.toLowerCase().includes("elegant trim") || product.title.toLowerCase().includes("signature contrast") || product.title.toLowerCase().includes("signature collar") || product.title.toLowerCase().includes("arabic embroidery") || product.title.toLowerCase().includes("layeredcollar") || product.title.toLowerCase().includes("layered collar") || product.title.toLowerCase().includes("royal classic") || product.title.toLowerCase().includes("executive") ? (
                      <>
                        <p>• {isRtl ? "أقمشة الزبدة الفاخرة تمنحك برودة وانسيابية مريحة." : "Premium Zibda material for breathable comfort."}</p>
                        <p>• {isRtl ? "ياقة إماراتية مقواة بحرفية يدوية وأزرار صدفية أصلية." : "Hand-finished Emirati collar and reinforced button loops."}</p>
                        <p>• {isRtl ? "مقاومة للتجعد ومصممة لأجواء الخليج والمناسبات الرسمية." : "Wrinkle-resistant drape engineered for UAE climate and formal occasions."}</p>
                      </>
                    ) : product.title.toLowerCase().includes("embroidered") || product.title.toLowerCase().includes("striped") ? (
                      <>
                        <p>• {isRtl ? "قماش ناعم فاخر لراحة وتهوية مثالية." : "Premium soft fabric for breathable comfort."}</p>
                        <p>• {isRtl ? "تطريز وتفاصيل مغربية متقنة بحرفية عالية." : "Hand-finished tailoring and refined traditional detailing."}</p>
                        <p>• {isRtl ? "انسيابية مريحة مثالية لأجواء الخليج والمناسبات." : "Smooth, comfortable drape engineered for UAE climate and occasions."}</p>
                      </>
                    ) : product.description?.toLowerCase().includes("barbie") || product.title.toLowerCase().includes("moroccan") || product.title.toLowerCase().includes("hooded") ? (
                      <>
                        <p>• {isRtl ? "قماش باربي الفاخر لراحة وتهوية مثالية." : "Premium Barbie material for breathable comfort."}</p>
                        <p>• {isRtl ? "تطريز وتفاصيل مغربية متقنة بحرفية عالية." : "Hand-finished tailoring and refined traditional detailing."}</p>
                        <p>• {isRtl ? "انسيابية مريحة مثالية لأجواء الخليج والمناسبات." : "Smooth, comfortable drape engineered for UAE climate and occasions."}</p>
                      </>
                    ) : product.title.toLowerCase().includes("classic textured") || product.title.toLowerCase().includes("textured") ? (
                      <>
                        <p>• {isRtl ? "قماش TR سوتينغ الفاخر لراحة وتهوية مثالية." : "Premium TR Suiting material for breathable comfort."}</p>
                        <p>• {isRtl ? "ياقة إماراتية مقواة بحرفية يدوية وأزرار صدفية أصلية." : "Hand-finished Emirati collar and reinforced button loops."}</p>
                        <p>• {isRtl ? "مقاومة للتجعد ومصممة لأجواء الخليج والمناسبات الرسمية." : "Wrinkle-resistant drape engineered for UAE climate and formal occasions."}</p>
                      </>
                    ) : product.title.toLowerCase().includes("cotton") || product.title.toLowerCase().includes("check") || product.description?.toLowerCase().includes("cotton") ? (
                      <>
                        <p>• {isRtl ? "قماش قطني فاخر لراحة وتهوية مثالية." : "Premium cotton material for breathable comfort."}</p>
                        <p>• {isRtl ? "ياقة إماراتية مقواة بحرفية يدوية وأزرار صدفية أصلية." : "Hand-finished Emirati collar and reinforced button loops."}</p>
                        <p>• {isRtl ? "مقاومة للتجعد ومصممة لأجواء الخليج والمناسبات الرسمية." : "Wrinkle-resistant drape engineered for UAE climate and formal occasions."}</p>
                      </>
                    ) : (
                      <>
                        <p>• {isRtl ? "قماش ناعم فاخر تمنحك برودة وانسيابية مريحة." : "Premium soft fabric for breathable comfort."}</p>
                        <p>• {isRtl ? "ياقة إماراتية مقواة بحرفية يدوية وأزرار صدفية أصلية." : "Hand-finished Emirati collar and reinforced button loops."}</p>
                        <p>• {isRtl ? "مقاومة للتجعد ومصممة لأجواء الخليج والمناسبات الرسمية." : "Wrinkle-resistant drape engineered for UAE climate and formal occasions."}</p>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Accordion 2: Care Instructions */}
              <div className="border-b border-[#E6E0D3] pb-3">
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === "care" ? null : "care")
                  }
                  className="w-full flex items-center justify-between text-xs font-semibold tracking-[0.16em] uppercase text-[#1F2A24] py-1"
                >
                  <span>{isRtl ? "إرشادات العناية والغسيل" : "CARE & MAINTENANCE"}</span>
                  <span className="text-base text-[#B99A65]">
                    {activeAccordion === "care" ? "−" : "+"}
                  </span>
                </button>
                {activeAccordion === "care" && (
                  <div className="pt-2 text-xs text-[#5A605C] font-light space-y-1.5 leading-relaxed">
                    <p>• {isRtl ? "يُفضل الغسيل الجاف للحفاظ على رونق الياقة واستقامة القماش." : "Dry cleaning recommended for optimal longevity and collar sharpness."}</p>
                    <p>• {isRtl ? "غسيل آلي خفيف على البارد (30 درجة مئوية) داخل كيس حماية." : "Gentle machine wash cold (30°C) inside a protective laundry bag."}</p>
                    <p>• {isRtl ? "كي بالبخار الدافئ على الوجه الداخلي وتجنب الحرارة المباشرة على الأزرار." : "Warm steam iron on reverse side; avoid direct heat on mother-of-pearl buttons."}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atelier Editorial Gallery: All Related Views & Angles */}
      {images.length > 1 && (
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-14 bg-[#FAF6F0] border-t border-[#EAE3D4] mt-8 overflow-hidden">
          {/* Subtle Sandstone Architectural Plaster Background (3% Opacity) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            <Image
              src="/images/arabian-texture-subtle.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-[0.03] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0] via-transparent to-[#FAF6F0]" />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-10">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-[#B99A65] block mb-2">
                {isRtl ? "معرض تفاصيل الأتيليه" : "ATELIER EDITORIAL GALLERY & ANGLES"}
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase text-[#1F2A24]">
                {isRtl ? "استكشف تفاصيل وحرفية الكندورة من كافة الزوايا" : "EXPLORE EVERY ANGLE & ARTISANAL DETAIL"}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A605C] font-light max-w-lg mx-auto mt-2 leading-relaxed">
                {isRtl
                  ? "انقر على أي زاوية لمعاينتها بالأعلى بدقة فائقة وفحص جودة الطربوش والخياطة اليدوية."
                  : "Tap any angle below to inspect the master single-needle stitching, hand-braided Tarboosh, and Zibda weave."}
              </p>
            </div>

            {/* Responsive Grid of All Related Angles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
              {images.map((img, i) => (
                <div
                  key={img.url + i}
                  onClick={() => {
                    setActiveImageIndex(i);
                    window.scrollTo({ top: 180, behavior: "smooth" });
                  }}
                  className={`group cursor-pointer flex flex-col bg-white border transition-all duration-300 overflow-hidden ${activeImageIndex === i
                    ? "border-[#B99A65] ring-2 ring-[#B99A65]/40 shadow-md"
                    : "border-[#E5DFD4] hover:border-[#B99A65]"
                    }`}
                >
                  <div className="relative aspect-[3/4] w-full bg-[#EFE9DF] overflow-hidden">
                    <Image
                      src={img.url}
                      alt={img.altText || product.title}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-2 left-2 bg-black/60 text-white text-[9px] px-2 py-0.5 tracking-wider uppercase font-medium">
                      {isRtl ? `زاوية 0${i + 1}` : `ANGLE 0${i + 1}`}
                    </div>
                  </div>
                  <div className="p-3 text-left rtl:text-right bg-white">
                    <p className="text-[11px] font-medium text-[#1F2A24] group-hover:text-[#B99A65] transition-colors line-clamp-1">
                      {img.altText || `${product.title} - Angle ${i + 1}`}
                    </p>
                    <span className="text-[9px] text-[#B99A65] tracking-widest uppercase font-semibold mt-1 inline-block">
                      {isRtl ? "معاينة بالأعلى ↑" : "INSPECT ABOVE ↑"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-14 bg-[#F2EDE2] border-t border-[#EBE5D8] mt-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#B99A65] block mb-2">
                {isRtl ? "أكمل إطلالتك الفاخرة" : "COMPLETE YOUR BESPOKE WARDROBE"}
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[0.16em] uppercase text-[#1F2A24]">
                {isRtl ? "قد ينال إعجابك أيضاً" : "YOU MAY ALSO APPRECIATE"}
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((relProduct) => (
                <div
                  key={relProduct.id}
                  onClick={() => router.push(`/products/${relProduct.handle}`)}
                  className="group flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#EFE9DF] overflow-hidden mb-3">
                    <Image
                      src={relProduct.featuredImage.url}
                      alt={relProduct.featuredImage.altText || relProduct.title}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <h3 className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#1F2A24] group-hover:text-[#B99A65] transition-colors truncate">
                    {relProduct.title}
                  </h3>
                  <p className="text-xs text-[#1F2A24]/90 tracking-wide mt-1">
                    {t.nav.currency} {relProduct.price.amount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Add to Bag Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#F9F5EF]/95 backdrop-blur-md border-t border-[#D6CEBE] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1F2A24] truncate">
            {product.title}
          </p>
          <p className="text-xs font-semibold text-[#B99A65]">
            {t.nav.currency} {displayPrice.amount}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!isAvailableForSale}
          className="shrink-0 px-5 py-2.5 bg-[#1F2A24] text-[#F9F5EF] text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-[#B99A65] hover:text-[#1F2A24] disabled:opacity-50 transition-colors"
        >
          {!isAvailableForSale
            ? isRtl ? "نفذت الكمية" : "OUT OF STOCK"
            : addedAnimation
              ? isRtl ? "تمت الإضافة" : "ADDED"
              : isRtl ? "أضف للحقيبة" : "ADD TO BAG"}
        </button>
      </div>

      {/* Footer */}
      <Footer />

      <SizeChartModal
        isOpen={isSizeChartOpen}
        onClose={() => setIsSizeChartOpen(false)}
        allowSwitch={
          product.title.toLowerCase().includes("father") ||
          product.handle.toLowerCase().includes("father")
        }
        defaultTab={sizeChartTab}
      />
    </main>
  );
}
