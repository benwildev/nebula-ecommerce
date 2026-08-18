import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchResults } from "@/components/shop/search-results";
import { ProductGridSkeleton } from "@/components/common/skeletons";

export const metadata: Metadata = {
  title: "Search",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-page py-10"><ProductGridSkeleton count={8} /></div>}>
      <SearchResults />
    </Suspense>
  );
}
