"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Star, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { trendingProducts } from "@/lib/data/products";
import { Reveal } from "@/components/common/reveal";
import { useCartStore } from "@/store/cart-store";
import { CompareButton } from "@/components/product/compare-button";

export function TrendingGrid() {
  const addItem = useCartStore((s) => s.addItem);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  function handleAddToCart(e: React.MouseEvent, product: typeof trendingProducts[0]) {
    e.preventDefault();
    e.stopPropagation();

    const defaultVariant = product.variants[0];
    addItem(product, defaultVariant, 1);
    
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    toast.success("Added to cart", { description: `${product.name} — $${product.price.toFixed(2)}` });

    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  }

  return (
    <section className="container-page py-10 sm:py-14">
      {/* Header with Title and View All */}
      <Reveal className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="font-heading text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Trending Right Now
            </h2>
            <span className="text-amber-500 text-lg">⚡</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Top picks that everyone is loving this week.
          </p>
        </div>

        <Link
          href="/shop?collection=best-sellers"
          className="group flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-[#0B1A30]"
        >
          <span>View All</span>
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </Reveal>

      {/* 6 Products Grid */}
      <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {trendingProducts.map((product, i) => {
          const isAdded = addedIds[product.id];

          return (
            <Reveal key={product.id} delay={i * 0.05}>
              <Link
                href={`/product/${product.slug}`}
                className="group relative flex flex-col justify-between rounded-xl sm:rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
              >
                {/* Product Image Box */}
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-slate-50/80">
                  <Image
                    src={product.images[0].url}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  
                  {/* Floating Compare Button */}
                  <div className="absolute top-1.5 right-1.5 z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:opacity-0 focus-within:opacity-100">
                    <CompareButton productId={product.id} productName={product.name} />
                  </div>
                </div>

                {/* Info & Bottom Bar */}
                <div className="mt-3 flex flex-col">
                  <h3 className="line-clamp-1 font-heading text-xs font-semibold text-slate-800 group-hover:text-[#0B1A30]">
                    {product.name}
                  </h3>
                  
                  <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </div>

                  {/* Rating + Shopping Cart Button */}
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Star className="size-3 fill-amber-400 text-amber-400" />
                      <span>{product.rating}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleAddToCart(e, product)}
                      aria-label={`Add ${product.name} to cart`}
                      className={`flex size-7 items-center justify-center rounded-md border transition-all duration-150 active:scale-95 ${
                        isAdded
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-slate-900 hover:bg-[#0B1A30] hover:text-white"
                      }`}
                    >
                      {isAdded ? <Check className="size-3.5" /> : <ShoppingBag className="size-3.5" strokeWidth={1.75} />}
                    </button>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
