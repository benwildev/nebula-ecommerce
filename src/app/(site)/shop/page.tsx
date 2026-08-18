import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopView } from "@/components/shop/shop-view";
import { ProductGridSkeleton } from "@/components/common/skeletons";
import { products } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Browse the full ARKIVE collection — apparel, footwear, and objects for everyday life.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-page py-10"><ProductGridSkeleton count={12} /></div>}>
      <ShopView baseProducts={products} title="Shop All" description="The full collection, considered." />
    </Suspense>
  );
}
