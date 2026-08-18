"use client";

import Link from "next/link";
import { Heart, Search, User } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { NAV_LINKS } from "@/lib/nav";
import { useUiStore } from "@/store/ui-store";
import { categories } from "@/lib/data/categories";

export function MobileNav() {
  const isOpen = useUiStore((s) => s.isMobileNavOpen);
  const toggle = useUiStore((s) => s.toggleMobileNav);
  const openSearch = useUiStore((s) => s.openSearch);

  function close() {
    toggle(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => toggle(open)}>
      <SheetContent side="left" className="w-full p-0 sm:max-w-xs">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="font-heading text-lg font-bold tracking-[0.14em] uppercase">
            Arkive
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <button
            onClick={() => {
              close();
              openSearch();
            }}
            className="mb-5 flex w-full items-center gap-2.5 rounded-lg border border-border px-3.5 py-2.5 text-sm text-muted-foreground"
          >
            <Search className="size-4" />
            Search products…
          </button>

          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="border-b border-border py-3.5 font-heading text-base font-medium text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="mt-6 mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Categories
          </p>
          <nav className="flex flex-col">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                onClick={close}
                className="py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {c.name}
              </Link>
            ))}
          </nav>

          <Separator className="my-5" />

          <div className="flex flex-col gap-1">
            <Link
              href="/account"
              onClick={close}
              className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-foreground"
            >
              <User className="size-4" /> Account
            </Link>
            <Link
              href="/wishlist"
              onClick={close}
              className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-foreground"
            >
              <Heart className="size-4" /> Wishlist
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
