"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ColorSelector({
  colors,
  value,
  onChange,
  stockFor,
}: {
  colors: Product["colors"];
  value?: string;
  onChange: (color: string) => void;
  stockFor?: (color: string) => number;
}) {
  if (colors.length === 0) return null;

  return (
    <div>
      <p className="mb-2.5 text-xs font-medium text-foreground">
        Color{value ? ` — ${value}` : ""}
      </p>
      <div className="flex flex-wrap gap-2.5">
        {colors.map((c) => {
          const disabled = stockFor ? stockFor(c.name) <= 0 : false;
          const selected = value === c.name;
          return (
            <button
              key={c.name}
              type="button"
              aria-label={c.name}
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(c.name)}
              className={cn(
                "relative flex size-8 items-center justify-center rounded-full ring-1 ring-offset-2 ring-offset-background transition-all",
                selected ? "ring-2 ring-foreground" : "ring-border hover:ring-foreground/40",
                disabled && "pointer-events-none opacity-30"
              )}
              style={{ backgroundColor: c.hex }}
            >
              {selected && (
                <Check
                  className={cn(
                    "size-3.5",
                    isLight(c.hex) ? "text-black/70" : "text-white/90"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SizeSelector({
  sizes,
  value,
  onChange,
  stockFor,
}: {
  sizes: string[];
  value?: string;
  onChange: (size: string) => void;
  stockFor?: (size: string) => number;
}) {
  if (sizes.length === 0) return null;

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <p className="text-xs font-medium text-foreground">Size{value ? ` — ${value}` : ""}</p>
        <button type="button" className="text-xs text-muted-foreground underline underline-offset-2">
          Size guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => {
          const disabled = stockFor ? stockFor(s) <= 0 : false;
          const selected = value === s;
          return (
            <button
              key={s}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(s)}
              className={cn(
                "flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors",
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground hover:border-foreground/50",
                disabled &&
                  "pointer-events-none border-border/60 text-muted-foreground/40 line-through"
              )}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function isLight(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 170;
}
