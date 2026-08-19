"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Eye, Loader2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { PriceDisplay } from "@/components/common/price-display";
import { Rating } from "@/components/common/rating";
import { WishlistButton } from "@/components/product/wishlist-button";
import { CompareButton } from "@/components/product/compare-button";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const [addState, setAddState] = useState<"idle" | "loading" | "added">("idle");
  const addItem = useCartStore((s) => s.addItem);
  const openQuickView = useUiStore((s) => s.openQuickView);

  const secondaryImage = product.images[1] ?? product.images[0];
  const isOutOfStock = product.stock <= 0;
  const defaultVariant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock || addState !== "idle" || !defaultVariant) return;
    setAddState("loading");
    setTimeout(() => {
      addItem(product, defaultVariant, 1);
      setAddState("added");
      toast.success("Added to cart", { description: product.name });
      setTimeout(() => {
        setAddState("idle");
      }, 1400);
    }, 450);
  }

  return (
    <div className="group relative flex flex-col">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
          <Image
            src={product.images[0]?.url}
            alt={product.images[0]?.alt ?? product.name}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 94vw"
            className={cn(
              "object-cover transition-opacity duration-500 ease-out",
              "group-hover:opacity-0"
            )}
          />
          <Image
            src={secondaryImage?.url}
            alt={secondaryImage?.alt ?? product.name}
            fill
            sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 94vw"
            className="scale-105 object-cover opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
          />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-2.5">
            <div className="flex flex-col gap-1.5">
              {product.isNew && (
                <span className="rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold tracking-wide text-background uppercase">
                  New
                </span>
              )}
              {!product.isNew && product.compareAtPrice && (
                <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold tracking-wide text-accent-foreground uppercase">
                  -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                </span>
              )}
              {isOutOfStock && (
                <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                  Sold Out
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <CompareButton productId={product.id} productName={product.name} />
              <WishlistButton productId={product.id} productName={product.name} />
            </div>
          </div>

          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            className="absolute top-1/2 right-2.5 flex size-9 -translate-y-1/2 translate-x-3 items-center justify-center rounded-full bg-background/90 opacity-0 shadow-sm ring-1 ring-border backdrop-blur-sm transition-all duration-300 ease-out hover:bg-background group-hover:translate-x-0 group-hover:opacity-100"
          >
            <Eye className="size-4 text-foreground" strokeWidth={1.75} />
          </button>

          <div className="absolute inset-x-2.5 bottom-2.5 translate-y-3 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleQuickAdd}
              className={cn(
                "flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-sm font-medium shadow-sm transition-colors",
                addState === "added"
                  ? "bg-success text-success-foreground"
                  : "bg-foreground text-background hover:bg-foreground/85",
                isOutOfStock && "pointer-events-none opacity-50"
              )}
            >
              {addState === "loading" && <Loader2 className="size-4 animate-spin" />}
              {addState === "added" && <Check className="size-4" />}
              {addState === "idle" && <ShoppingBag className="size-4" />}
              {addState === "added" ? "Added" : isOutOfStock ? "Sold Out" : "Quick Add"}
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {product.brand}
          </p>
          <h3 className="line-clamp-1 font-heading text-sm font-medium text-foreground sm:text-[0.95rem]">
            {product.name}
          </h3>
          <Rating value={product.rating} count={product.reviewCount} size="xs" />
          <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
        </div>
      </Link>
    </div>
  );
}
