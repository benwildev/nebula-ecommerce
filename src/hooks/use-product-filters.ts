"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Product } from "@/lib/types";

export type SortKey =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "best-selling"
  | "top-rated";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "best-selling", label: "Best Selling" },
  { value: "top-rated", label: "Top Rated" },
];

export const MAX_PRICE = 600;

function parseList(value: string | null) {
  return value ? value.split(",").filter(Boolean) : [];
}

export function useProductFilters(baseProducts: Product[]) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => {
    return {
      categories: parseList(searchParams.get("category")),
      brands: parseList(searchParams.get("brand")),
      colors: parseList(searchParams.get("color")),
      sizes: parseList(searchParams.get("size")),
      rating: searchParams.get("rating") ? Number(searchParams.get("rating")) : undefined,
      inStockOnly: searchParams.get("inStock") === "1",
      minPrice: searchParams.get("min") ? Number(searchParams.get("min")) : 0,
      maxPrice: searchParams.get("max") ? Number(searchParams.get("max")) : MAX_PRICE,
      sort: (searchParams.get("sort") as SortKey) || "featured",
      collection: searchParams.get("collection") ?? undefined,
      page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
    };
  }, [searchParams]);

  function updateParams(updates: Record<string, string | string[] | null | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) {
        params.delete(key);
      } else if (Array.isArray(value)) {
        params.set(key, value.join(","));
      } else {
        params.set(key, value);
      }
    }
    if (!("page" in updates)) params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function toggleListValue(key: "category" | "brand" | "color" | "size", value: string) {
    const current = parseList(searchParams.get(key));
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateParams({ [key]: next });
  }

  function clearFilters() {
    router.push(pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    let list = [...baseProducts];

    if (filters.collection === "new-arrivals") list = list.filter((p) => p.isNew);
    if (filters.collection === "best-sellers") list = list.filter((p) => p.isBestSeller);
    if (filters.collection === "sale") list = list.filter((p) => !!p.compareAtPrice);

    if (filters.categories.length) {
      list = list.filter((p) => filters.categories.includes(p.categoryId));
    }
    if (filters.brands.length) {
      list = list.filter((p) => filters.brands.includes(p.brand));
    }
    if (filters.colors.length) {
      list = list.filter((p) => p.colors.some((c) => filters.colors.includes(c.name)));
    }
    if (filters.sizes.length) {
      list = list.filter((p) => p.sizes.some((s) => filters.sizes.includes(s)));
    }
    if (filters.rating) {
      list = list.filter((p) => p.rating >= filters.rating!);
    }
    if (filters.inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }
    list = list.filter((p) => p.price >= filters.minPrice && p.price <= filters.maxPrice);

    switch (filters.sort) {
      case "newest":
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "best-selling":
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "top-rated":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return list;
  }, [baseProducts, filters]);

  return { filters, filtered, updateParams, toggleListValue, clearFilters };
}
