"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Product } from "@/lib/types";
import { useProductFilters, type SortKey } from "@/hooks/use-product-filters";
import { FilterPanel } from "@/components/shop/filter-panel";
import { SortSelect } from "@/components/shop/sort-select";
import { ActiveFilters } from "@/components/shop/active-filters";
import { ProductGrid } from "@/components/product/product-grid";
import { Pagination } from "@/components/common/pagination";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 12;

export function ShopView({
  baseProducts,
  title,
  description,
}: {
  baseProducts: Product[];
  title: string;
  description?: string;
}) {
  const { filters, filtered, updateParams, toggleListValue, clearFilters } =
    useProductFilters(baseProducts);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const brands = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.brand))).sort(),
    [baseProducts]
  );
  const colors = useMemo(() => {
    const map = new Map<string, { name: string; hex: string }>();
    baseProducts.forEach((p) => p.colors.forEach((c) => map.set(c.name, c)));
    return Array.from(map.values());
  }, [baseProducts]);
  const sizes = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [baseProducts]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(filters.page, totalPages);
  const pageProducts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const filterProps = {
    filters,
    toggleListValue,
    updateParams,
    clearFilters,
    brands,
    colors,
    sizes,
    resultCount: filtered.length,
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="mb-8 max-w-2xl">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {description && <p className="mt-2 text-muted-foreground">{description}</p>}
      </div>

      <div className="mb-6 flex items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 lg:hidden"
          onClick={() => setMobileFiltersOpen(true)}
        >
          <SlidersHorizontal className="size-3.5" />
          Filters
        </Button>
        <div className="hidden lg:block" />
        <SortSelect value={filters.sort} onChange={(v: SortKey) => updateParams({ sort: v })} />
      </div>

      <div className="mb-6">
        <ActiveFilters filters={filters} toggleListValue={toggleListValue} updateParams={updateParams} />
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <FilterPanel {...filterProps} />
        </aside>

        <div>
          <ProductGrid products={pageProducts} />
          {totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={(p) => updateParams({ page: String(p) })}
              className="mt-12"
            />
          )}
        </div>
      </div>

      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side="left" className="w-full overflow-y-auto p-0 sm:max-w-sm">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="px-5 py-4">
            <FilterPanel {...filterProps} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
