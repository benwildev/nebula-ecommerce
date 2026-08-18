"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { products } from "@/lib/data/products";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/common/empty-state";

export function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";

  const results = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="container-page py-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Search</p>
        <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {query ? `Results for “${query}”` : "Search ARKIVE"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {query
            ? `${results.length} ${results.length === 1 ? "product" : "products"} found`
            : "Use the search bar above to find products, brands, or categories."}
        </p>
      </div>

      <div className="mt-10">
        {query && results.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No results found"
            description={`We couldn't find anything for "${query}". Try a different term or browse our categories.`}
            actionLabel="Browse Shop"
            actionHref="/shop"
          />
        ) : (
          <ProductGrid products={results} />
        )}
      </div>
    </div>
  );
}
