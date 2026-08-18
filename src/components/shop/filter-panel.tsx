"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/common/rating";
import { categories } from "@/lib/data/categories";
import { formatPrice } from "@/lib/format";
import { MAX_PRICE } from "@/hooks/use-product-filters";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  filters: ReturnType<typeof import("@/hooks/use-product-filters").useProductFilters>["filters"];
  toggleListValue: (key: "category" | "brand" | "color" | "size", value: string) => void;
  updateParams: (updates: Record<string, string | string[] | null | undefined>) => void;
  clearFilters: () => void;
  brands: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  resultCount: number;
}

export function FilterPanel({
  filters,
  toggleListValue,
  updateParams,
  clearFilters,
  brands,
  colors,
  sizes,
  resultCount,
}: FilterPanelProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice,
    filters.maxPrice,
  ]);

  const activeCount =
    filters.categories.length +
    filters.brands.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.rating ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < MAX_PRICE ? 1 : 0);

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </p>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
            Clear all ({activeCount})
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={["category", "price"]}>
        <AccordionItem value="category">
          <AccordionTrigger className="text-sm font-medium">Category</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2.5 pt-1">
              {categories.map((c) => (
                <label key={c.id} className="flex items-center gap-2.5 text-sm text-foreground">
                  <Checkbox
                    checked={filters.categories.includes(c.id)}
                    onCheckedChange={() => toggleListValue("category", c.id)}
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-medium">Price</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-2">
              <Slider
                min={0}
                max={MAX_PRICE}
                step={10}
                value={priceRange}
                onValueChange={(v) => setPriceRange(v as [number, number])}
                onValueCommitted={(v) => {
                  const [min, max] = v as [number, number];
                  updateParams({
                    min: min > 0 ? String(min) : null,
                    max: max < MAX_PRICE ? String(max) : null,
                  });
                }}
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{formatPrice(priceRange[0])}</span>
                <span>{formatPrice(priceRange[1])}{priceRange[1] === MAX_PRICE ? "+" : ""}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {brands.length > 0 && (
          <AccordionItem value="brand">
            <AccordionTrigger className="text-sm font-medium">Brand</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2.5 pt-1">
                {brands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2.5 text-sm text-foreground">
                    <Checkbox
                      checked={filters.brands.includes(brand)}
                      onCheckedChange={() => toggleListValue("brand", brand)}
                    />
                    {brand}
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {colors.length > 0 && (
          <AccordionItem value="color">
            <AccordionTrigger className="text-sm font-medium">Color</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    aria-pressed={filters.colors.includes(c.name)}
                    onClick={() => toggleListValue("color", c.name)}
                    className={cn(
                      "size-7 rounded-full ring-1 ring-offset-2 ring-offset-background transition-all",
                      filters.colors.includes(c.name)
                        ? "ring-2 ring-foreground"
                        : "ring-border hover:ring-foreground/40"
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {sizes.length > 0 && (
          <AccordionItem value="size">
            <AccordionTrigger className="text-sm font-medium">Size</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2 pt-1">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={filters.sizes.includes(s)}
                    onClick={() => toggleListValue("size", s)}
                    className={cn(
                      "flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-xs font-medium transition-colors",
                      filters.sizes.includes(s)
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-foreground hover:border-foreground/50"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem value="rating">
          <AccordionTrigger className="text-sm font-medium">Rating</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-1">
              {[4, 3, 2].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => updateParams({ rating: filters.rating === r ? null : String(r) })}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-sm",
                    filters.rating === r ? "text-accent" : "text-foreground hover:text-accent"
                  )}
                >
                  <Rating value={r} size="xs" />
                  <span>& up</span>
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="availability">
          <AccordionTrigger className="text-sm font-medium">Availability</AccordionTrigger>
          <AccordionContent>
            <label className="flex items-center gap-2.5 pt-1 text-sm text-foreground">
              <Checkbox
                checked={filters.inStockOnly}
                onCheckedChange={(checked) =>
                  updateParams({ inStock: checked ? "1" : null })
                }
              />
              In stock only
            </label>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
