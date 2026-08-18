"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { NAV_LINKS } from "@/lib/nav";
import { useCartCount, useCartStore } from "@/store/cart-store";
import { useWishlistCount } from "@/store/wishlist-store";
import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();
  const openCart = useCartStore((s) => s.open);
  const openSearch = useUiStore((s) => s.openSearch);
  const toggleMobileNav = useUiStore((s) => s.toggleMobileNav);

  const isTransparent = transparent && !scrolled;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-300",
        isTransparent
          ? "bg-transparent text-primary-foreground"
          : "border-b border-border bg-background/95 text-foreground backdrop-blur-md"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-18">
        <div className="flex items-center gap-2 lg:hidden">
          <button
            aria-label="Open menu"
            onClick={() => toggleMobileNav(true)}
            className="-ml-2 flex size-9 items-center justify-center rounded-md"
          >
            <Menu className="size-5" />
          </button>
        </div>

        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-[0.14em] uppercase"
        >
          Arkive
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href.split("?")[0];
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-opacity hover:opacity-70",
                  isActive && "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-current"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            aria-label="Search"
            onClick={openSearch}
            className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-foreground/10"
          >
            <Search className="size-[18px]" />
          </button>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative hidden size-9 items-center justify-center rounded-full transition-colors hover:bg-foreground/10 sm:flex"
          >
            <Heart className="size-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden size-9 items-center justify-center rounded-full transition-colors hover:bg-foreground/10 sm:flex"
          >
            <User className="size-[18px]" />
          </Link>
          <button
            aria-label="Open cart"
            onClick={openCart}
            className="relative flex size-9 items-center justify-center rounded-full transition-colors hover:bg-foreground/10"
          >
            <ShoppingBag className="size-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
