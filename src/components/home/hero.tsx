"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  Gift, 
  Tag, 
  ShoppingBag, 
  Watch, 
  Shirt, 
  Laptop, 
  Home, 
  Dumbbell, 
  Gamepad2, 
  Car, 
  BookOpen, 
  Dog 
} from "lucide-react";
import { motion } from "motion/react";
import { NEBULA_ASSETS } from "@/lib/data/images";

const CATEGORY_ITEMS = [
  { label: "Women's Fashion", icon: Shirt, href: "/categories/fashion" },
  { label: "Men's Fashion", icon: Watch, href: "/categories/fashion" },
  { label: "Beauty & Personal Care", icon: Sparkles, href: "/categories/beauty" },
  { label: "Electronics", icon: Laptop, href: "/categories/electronics" },
  { label: "Home & Living", icon: Home, href: "/categories/home-living" },
  { label: "Sports & Outdoors", icon: Dumbbell, href: "/categories/sports" },
  { label: "Toys & Games", icon: Gamepad2, href: "/categories/toys-games" },
  { label: "Automotive", icon: Car, href: "/categories/automotive" },
  { label: "Books & Stationery", icon: BookOpen, href: "/categories/books" },
  { label: "Pet Supplies", icon: Dog, href: "/categories" },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(1);

  return (
    <section className="container-page pt-4 pb-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[270px_1fr]">
        
        {/* Left: Category Sidebar */}
        <div className="hidden flex-col rounded-2xl border border-slate-200/80 bg-white shadow-xs lg:flex">
          <div className="flex items-center justify-between rounded-t-2xl bg-[#0B1A30] px-4 py-3 text-white">
            <span className="text-xs font-bold tracking-wider uppercase">Shop by Categories</span>
          </div>

          <div className="flex flex-1 flex-col justify-between py-2 text-slate-700">
            <div className="space-y-0.5 px-2">
              {CATEGORY_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] font-medium transition-colors hover:bg-slate-50 hover:text-[#0B1A30]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="size-3.75 text-slate-400 transition-colors group-hover:text-[#0B1A30]" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className="size-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-600" />
                  </Link>
                );
              })}
            </div>

            <div className="mt-2 border-t border-slate-100 px-2 pt-2">
              <Link
                href="/shop?collection=sale"
                className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] font-semibold text-rose-600 transition-colors hover:bg-rose-50/70"
              >
                <div className="flex items-center gap-2.5">
                  <Tag className="size-3.75" />
                  <span>Top Offers</span>
                </div>
                <ChevronRight className="size-3.5 text-rose-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/account"
                className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] font-semibold text-amber-700 transition-colors hover:bg-amber-50/70"
              >
                <div className="flex items-center gap-2.5">
                  <Gift className="size-3.75" />
                  <span>Gift Cards</span>
                </div>
                <ChevronRight className="size-3.5 text-amber-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Main Hero Navy Arch Banner */}
        <div className="relative min-h-[460px] overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0B1A30] via-[#0E2442] to-[#0A1628] shadow-md sm:min-h-[500px]">
          {/* Architectural Curved Arch Backdrop Accents */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Glowing circle / arch */}
            <div className="absolute top-1/2 right-12 size-[420px] -translate-y-1/2 rounded-full border border-amber-400/25 bg-gradient-to-tr from-sky-900/40 via-indigo-900/20 to-transparent blur-xs lg:right-24 lg:size-[480px]" />
            <div className="absolute top-1/2 right-20 size-[320px] -translate-y-1/2 rounded-full border border-sky-400/20 bg-sky-950/50 lg:right-32 lg:size-[380px]" />
            {/* Soft background light */}
            <div className="absolute -top-24 -left-24 size-96 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute right-0 bottom-0 size-80 rounded-full bg-amber-500/10 blur-3xl" />
          </div>

          <div className="relative z-10 grid h-full grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
            {/* Left Content */}
            <div className="flex flex-col justify-center">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[11px] font-bold tracking-[0.2em] text-amber-400 uppercase"
              >
                New Collection
              </motion.span>
              
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-2.5 sm:mt-3 font-heading text-2xl sm:text-4xl font-extrabold leading-[1.15] tracking-tight text-white lg:text-[44px]"
              >
                Upgrade Your <br className="hidden sm:block" />
                Lifestyle Today
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-2.5 sm:mt-3.5 max-w-sm text-xs sm:text-sm leading-relaxed text-slate-300 sm:text-[15px]"
              >
                Find the latest trends, top brands and exclusive deals all in one place.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-5 sm:mt-7 flex items-center gap-4"
              >
                <Link
                  href="/shop"
                  className="group inline-flex h-10.5 sm:h-11 items-center gap-2.5 rounded-lg bg-white px-5 sm:px-6 text-xs font-bold tracking-wide text-[#0B1A30] shadow-sm transition-all duration-200 hover:bg-slate-100 hover:shadow-md active:scale-98"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* Right Fashion Model Composition */}
            <div className="relative flex h-full min-h-[240px] sm:min-h-[360px] items-center justify-center">
              <div className="relative h-[280px] w-full max-w-[240px] sm:h-[400px] sm:max-w-[320px] lg:h-[420px] lg:max-w-[340px]">
                <Image
                  src={NEBULA_ASSETS.heroModelFashion}
                  alt="NEBULA Model in Lavender Suit with Podium and Plants"
                  fill
                  priority
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 320px, 240px"
                  className="rounded-2xl object-cover object-center shadow-2xl ring-1 ring-white/10"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0B1A30]/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots at Bottom Center */}
          <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-2">
            {[0, 1, 2, 3].map((dotIndex) => (
              <button
                key={dotIndex}
                aria-label={`Slide ${dotIndex + 1}`}
                onClick={() => setActiveSlide(dotIndex)}
                className={`transition-all duration-300 rounded-full ${
                  dotIndex === activeSlide
                    ? "h-2 w-5 bg-white shadow-xs"
                    : "size-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
