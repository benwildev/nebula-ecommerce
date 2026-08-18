"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist-store";
import { products } from "@/lib/data/products";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/common/empty-state";
import { ProductGridSkeleton } from "@/components/common/skeletons";

export function WishlistView() {
  const productIds = useWishlistStore((s) => s.productIds);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  const items = products.filter((p) => productIds.includes(p.id));

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Wishlist
        </h1>
        <p className="mt-2 text-muted-foreground">
          {hydrated ? `${items.length} saved ${items.length === 1 ? "item" : "items"}` : " "}
        </p>
      </div>

      <div className="mt-10">
        {!hydrated ? (
          <ProductGridSkeleton count={4} />
        ) : items.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Your wishlist is waiting"
            description="Save the pieces you love and come back to them anytime."
            actionLabel="Explore the Shop"
            actionHref="/shop"
          />
        ) : (
          <ProductGrid products={items} />
        )}
      </div>
    </div>
  );
}
