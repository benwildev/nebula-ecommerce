"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

export function ProductRail({
  eyebrow,
  title,
  description,
  href,
  products,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href: string;
  products: Product[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(dir: 1 | -1) {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  }

  return (
    <section className="container-page py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          href={href}
          linkLabel="Shop all"
        />
      </Reveal>

      <div className="relative mt-10">
        <div
          ref={scrollerRef}
          className="scroll-fade-x-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar sm:gap-5"
        >
          {products.map((product, i) => (
            <div key={product.id} className="w-[46vw] shrink-0 snap-start sm:w-64 lg:w-72">
              <ProductCard product={product} priority={i < 2} />
            </div>
          ))}
        </div>

        <div className="mt-6 hidden items-center justify-end gap-2 sm:flex">
          <button
            aria-label="Scroll left"
            onClick={() => scrollBy(-1)}
            className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            aria-label="Scroll right"
            onClick={() => scrollBy(1)}
            className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
