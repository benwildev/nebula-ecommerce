"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Loader2, RotateCcw, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { toast } from "sonner";
import type { Product, Review } from "@/lib/types";
import { ProductGallery } from "@/components/product/product-gallery";
import { ColorSelector, SizeSelector } from "@/components/product/variant-selector";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { WishlistButton } from "@/components/product/wishlist-button";
import { CompareButton } from "@/components/product/compare-button";
import { Rating } from "@/components/common/rating";
import { PriceDisplay } from "@/components/common/price-display";
import { StockBadge } from "@/components/common/status-badge";
import { ReviewsSection } from "@/components/product/reviews-section";
import { ProductGrid } from "@/components/product/product-grid";
import { SectionHeading } from "@/components/common/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useVariantSelection } from "@/hooks/use-variant-selection";
import { useCartStore } from "@/store/cart-store";
import { useRouter } from "next/navigation";
import { estimateDeliveryRange } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductDetail({
  product,
  reviews,
  related,
}: {
  product: Product;
  reviews: Review[];
  related: Product[];
}) {
  const router = useRouter();
  const { color, setColor, size, setSize, variant, stockForColor, stockForSize, inStock, isReady } =
    useVariantSelection(product);
  const [quantity, setQuantity] = useState(1);
  const [addState, setAddState] = useState<"idle" | "loading" | "added">("idle");
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.open);

  function handleAddToCart(buyNow = false) {
    if (!variant || !inStock) return;
    setAddState("loading");
    setTimeout(() => {
      addItem(product, variant, quantity);
      setAddState("added");
      toast.success("Added to cart", { description: product.name });
      setTimeout(() => setAddState("idle"), 1200);
      if (buyNow) {
        router.push("/checkout");
      } else {
        openCart();
      }
    }, 450);
  }

  return (
    <div className="container-page py-6 sm:py-10">
      <nav className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-foreground">Shop</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 pb-16 lg:grid-cols-2 lg:gap-14">
        <ProductGallery images={product.images} />

        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {product.brand}
          </p>
          <h1 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <a href="#reviews" className="flex items-center gap-1.5">
              <Rating value={product.rating} count={product.reviewCount} showValue />
            </a>
            <span className="text-muted-foreground">•</span>
            <StockBadge stock={product.stock} />
          </div>

          <div className="mt-4">
            <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
          </div>

          <p className="mt-4 max-w-md text-sm text-muted-foreground">{product.shortDescription}</p>

          <div className="mt-6 space-y-5">
            <ColorSelector colors={product.colors} value={color} onChange={setColor} stockFor={stockForColor} />
            <SizeSelector sizes={product.sizes} value={size} onChange={setSize} stockFor={stockForSize} />
          </div>

          <div className="mt-7 flex items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <WishlistButton productId={product.id} productName={product.name} variant="solid" className="size-11" />
            <CompareButton productId={product.id} productName={product.name} variant="solid" className="size-11" />
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              disabled={!isReady || !inStock || addState !== "idle"}
              onClick={() => handleAddToCart(false)}
              className={cn(
                "flex h-12 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors",
                addState === "added"
                  ? "bg-success text-success-foreground"
                  : "bg-foreground text-background hover:bg-foreground/85",
                (!isReady || !inStock) && "opacity-50"
              )}
            >
              {addState === "loading" && <Loader2 className="size-4 animate-spin" />}
              {addState === "added" && <Check className="size-4" />}
              {addState === "idle" && <ShoppingBag className="size-4" />}
              {!inStock ? "Out of Stock" : addState === "added" ? "Added to Cart" : "Add to Cart"}
            </button>
            <button
              type="button"
              disabled={!isReady || !inStock || addState !== "idle"}
              onClick={() => handleAddToCart(true)}
              className="flex h-12 flex-1 items-center justify-center rounded-lg border border-foreground text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>

          <div className="mt-6 space-y-2.5 rounded-xl border border-border bg-muted/30 p-4">
            <div className="flex items-center gap-2.5 text-sm text-foreground">
              <Truck className="size-4 shrink-0 text-accent" />
              Estimated delivery {estimateDeliveryRange(product.updatedAt)}
            </div>
            <div className="flex items-center gap-2.5 text-sm text-foreground">
              <RotateCcw className="size-4 shrink-0 text-accent" />
              Free 30-day returns & exchanges
            </div>
            <div className="flex items-center gap-2.5 text-sm text-foreground">
              <ShieldCheck className="size-4 shrink-0 text-accent" />
              Secure checkout, encrypted end to end
            </div>
          </div>

          <Accordion multiple defaultValue={["description"]} className="mt-8">
            <AccordionItem value="description">
              <AccordionTrigger className="text-sm font-medium">Description</AccordionTrigger>
              <AccordionContent className="space-y-3 text-sm text-muted-foreground">
                <p>{product.description}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="specs">
              <AccordionTrigger className="text-sm font-medium">Specifications</AccordionTrigger>
              <AccordionContent>
                <dl className="space-y-2 text-sm">
                  {product.material && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Material</dt>
                      <dd className="text-right text-foreground">{product.material}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">SKU</dt>
                    <dd className="text-foreground">{variant?.sku ?? product.sku}</dd>
                  </div>
                  {product.care && (
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0 text-muted-foreground">Care</dt>
                      <dd className="text-right text-foreground">{product.care.join(", ")}</dd>
                    </div>
                  )}
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-sm font-medium">Shipping</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {product.shippingNote}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger className="text-sm font-medium">Returns</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Not quite right? Return unworn items within 30 days of delivery for a full refund
                or exchange. Final sale items are excluded — see our returns policy for details.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <div className="border-t border-border py-14">
        <ReviewsSection
          productId={product.id}
          reviews={reviews}
          rating={product.rating}
          reviewCount={product.reviewCount}
        />
      </div>

      {related.length > 0 && (
        <div className="border-t border-border py-14">
          <SectionHeading eyebrow="You Might Also Like" title="Related Products" />
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </div>
      )}

      {/* Sticky mobile purchase bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-border bg-background/95 p-3 backdrop-blur-md sm:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted-foreground">{product.name}</p>
          <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
        </div>
        <button
          type="button"
          disabled={!isReady || !inStock || addState !== "idle"}
          onClick={() => handleAddToCart(false)}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-medium text-background disabled:opacity-50"
        >
          {addState === "loading" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ShoppingBag className="size-4" />
          )}
          {inStock ? "Add" : "Sold Out"}
        </button>
      </div>
      <div className="h-16 sm:hidden" aria-hidden />
    </div>
  );
}
