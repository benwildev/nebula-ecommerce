"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { Reveal } from "@/components/common/reveal";

export function FeaturedCategories() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    const offset = direction === "left" ? -300 : 300;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  }

  return (
    <section className="container-page py-10 sm:py-14">
      {/* Centered Heading */}
      <Reveal className="text-center">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Browse By Categories
        </h2>
        <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
          Explore handpicked collections for every part of your life.
        </p>
      </Reveal>

      {/* Categories Row */}
      <div className="relative mt-8 sm:mt-10">
        <div
          ref={scrollRef}
          className="no-scrollbar flex items-center gap-3.5 sm:gap-6 overflow-x-auto px-1 py-3 lg:justify-center"
        >
          {categories.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.05} className="shrink-0">
              <Link
                href={`/categories/${category.slug}`}
                className="group flex flex-col items-center gap-2 transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Circular Image Wrapper with light background */}
                <div className="relative size-18 sm:size-24 lg:size-28 shrink-0 overflow-hidden rounded-full border border-slate-200/70 bg-slate-100/80 shadow-xs transition-all duration-300 group-hover:border-slate-300 group-hover:shadow-md">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
                </div>

                {/* Category Label */}
                <span className="text-center text-[11px] sm:text-xs font-semibold text-slate-800 transition-colors group-hover:text-[#0B1A30]">
                  {category.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Right Arrow Carousel Button */}
        <button
          onClick={() => scroll("right")}
          aria-label="Next categories"
          className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 hidden size-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition-all hover:bg-slate-50 hover:text-black sm:flex"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  );
}
