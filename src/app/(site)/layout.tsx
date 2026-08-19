import { SiteHeaderController } from "@/components/layout/site-header-controller";
import { SiteFooter } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { MobileNav } from "@/components/layout/mobile-nav";
import { QuickViewDialog } from "@/components/product/quick-view-dialog";
import { FloatingCompareBar } from "@/components/compare/floating-compare-bar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FA]">
      <SiteHeaderController />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <SearchOverlay />
      <MobileNav />
      <QuickViewDialog />
      <FloatingCompareBar />
    </div>
  );
}
