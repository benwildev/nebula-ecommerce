"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";

export function useVariantSelection(product: Product) {
  const [color, setColor] = useState<string | undefined>(product.colors[0]?.name);
  const [size, setSize] = useState<string | undefined>(product.sizes[0]);

  const variant = useMemo(() => {
    return (
      product.variants.find(
        (v) => (v.color ?? undefined) === color && (v.size ?? undefined) === size
      ) ?? product.variants[0]
    );
  }, [product.variants, color, size]);

  const stockForSize = (targetSize: string) =>
    product.variants.find((v) => v.color === color && v.size === targetSize)?.stock ?? 0;

  const stockForColor = (targetColor: string) =>
    product.variants
      .filter((v) => v.color === targetColor)
      .reduce((sum, v) => sum + v.stock, 0);

  const isReady =
    (product.colors.length === 0 || !!color) && (product.sizes.length === 0 || !!size);

  return {
    color,
    setColor,
    size,
    setSize,
    variant,
    stockForSize,
    stockForColor,
    isReady,
    inStock: (variant?.stock ?? 0) > 0,
  };
}
