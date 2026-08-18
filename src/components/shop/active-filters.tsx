"use client";

import { X } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { MAX_PRICE, type useProductFilters } from "@/hooks/use-product-filters";
import { formatPrice } from "@/lib/format";

export function ActiveFilters({
  filters,
  toggleListValue,
  updateParams,
}: {
  filters: ReturnType<typeof useProductFilters>["filters"];
  toggleListValue: (key: "category" | "brand" | "color" | "size", value: string) => void;
  updateParams: (updates: Record<string, string | string[] | null | undefined>) => void;
}) {
  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  filters.categories.forEach((id) => {
    const cat = categories.find((c) => c.id === id);
    if (cat) chips.push({ key: `cat-${id}`, label: cat.name, onRemove: () => toggleListValue("category", id) });
  });
  filters.brands.forEach((b) =>
    chips.push({ key: `brand-${b}`, label: b, onRemove: () => toggleListValue("brand", b) })
  );
  filters.colors.forEach((c) =>
    chips.push({ key: `color-${c}`, label: c, onRemove: () => toggleListValue("color", c) })
  );
  filters.sizes.forEach((s) =>
    chips.push({ key: `size-${s}`, label: `Size ${s}`, onRemove: () => toggleListValue("size", s) })
  );
  if (filters.rating) {
    chips.push({
      key: "rating",
      label: `${filters.rating}+ stars`,
      onRemove: () => updateParams({ rating: null }),
    });
  }
  if (filters.inStockOnly) {
    chips.push({ key: "stock", label: "In stock", onRemove: () => updateParams({ inStock: null }) });
  }
  if (filters.minPrice > 0 || filters.maxPrice < MAX_PRICE) {
    chips.push({
      key: "price",
      label: `${formatPrice(filters.minPrice)} – ${formatPrice(filters.maxPrice)}`,
      onRemove: () => updateParams({ min: null, max: null }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          onClick={chip.onRemove}
          className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30"
        >
          {chip.label}
          <X className="size-3" />
        </button>
      ))}
    </div>
  );
}
