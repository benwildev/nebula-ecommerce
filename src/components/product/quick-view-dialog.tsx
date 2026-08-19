"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Loader2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Rating } from "@/components/common/rating";
import { PriceDisplay } from "@/components/common/price-display";
import { WishlistButton } from "@/components/product/wishlist-button";
import { CompareButton } from "@/components/product/compare-button";
import { ColorSelector, SizeSelector } from "@/components/product/variant-selector";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { useVariantSelection } from "@/hooks/use-variant-selection";
import { useUiStore } from "@/store/ui-store";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function QuickViewDialog() {
  const product = useUiStore((s) => s.quickViewProduct);
  const closeQuickView = useUiStore((s) => s.closeQuickView);

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && closeQuickView()}>
      <DialogContent className="w-full max-w-3xl overflow-hidden p-0 sm:max-w-3xl">
        {product && <QuickViewBody key={product.id} product={product} />}
      </DialogContent>
    </Dialog>
  );
}

function QuickViewBody({ product }: { product: Product }) {
  const closeQuickView = useUiStore((s) => s.closeQuickView);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.open);
  const { color, setColor, size, setSize, variant, stockForColor, stockForSize, inStock } =
    useVariantSelection(product);
  const [quantity, setQuantity] = useState(1);
  const [addState, setAddState] = useState<"idle" | "loading" | "added">("idle");

  function handleAddToCart() {
    if (!variant || !inStock) return;
    setAddState("loading");
    setTimeout(() => {
      addItem(product, variant, quantity);
      setAddState("added");
      toast.success("Added to cart", { description: product.name });
      setTimeout(() => {
        closeQuickView();
        openCart();
      }, 500);
    }, 450);
  }

  return (
    <div className="grid max-h-[85vh] overflow-y-auto sm:grid-cols-2">
      <div className="relative aspect-[4/5] bg-muted sm:aspect-auto">
        <Image
          src={product.images[0]?.url}
          alt={product.images[0]?.alt ?? product.name}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-7">
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {product.brand}
        </p>
        <h2 className="mt-1 font-heading text-xl font-semibold text-foreground">{product.name}</h2>
        <div className="mt-2">
          <Rating value={product.rating} count={product.reviewCount} showValue />
        </div>
        <div className="mt-3">
          <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{product.shortDescription}</p>

        <div className="mt-5 space-y-5">
          <ColorSelector
            colors={product.colors}
            value={color}
            onChange={setColor}
            stockFor={stockForColor}
          />
          <SizeSelector
            sizes={product.sizes}
            value={size}
            onChange={setSize}
            stockFor={stockForSize}
          />
        </div>

        <div className="mt-6 flex items-center gap-3">
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <button
            type="button"
            disabled={!inStock || addState !== "idle"}
            onClick={handleAddToCart}
            className={cn(
              "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors",
              addState === "added"
                ? "bg-success text-success-foreground"
                : "bg-foreground text-background hover:bg-foreground/85",
              (!inStock || addState === "loading") && "opacity-70"
            )}
          >
            {addState === "loading" && <Loader2 className="size-4 animate-spin" />}
            {addState === "added" && <Check className="size-4" />}
            {addState === "idle" && <ShoppingBag className="size-4" />}
            {!inStock ? "Out of Stock" : addState === "added" ? "Added" : "Add to Cart"}
          </button>
          <WishlistButton productId={product.id} productName={product.name} variant="solid" />
          <CompareButton productId={product.id} productName={product.name} variant="solid" />
        </div>

        <Link
          href={`/product/${product.slug}`}
          onClick={closeQuickView}
          className="mt-5 text-center text-sm font-medium text-foreground underline underline-offset-4"
        >
          View full details
        </Link>
      </div>
    </div>
  );
}
