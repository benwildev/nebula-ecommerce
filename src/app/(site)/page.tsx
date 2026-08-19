import { Hero } from "@/components/home/hero";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { TrendingGrid } from "@/components/home/trending-grid";
import { PromoBanner } from "@/components/home/promo-banner";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { TrustSection } from "@/components/home/trust-section";

export default function HomePage() {
  return (
    <div className="bg-[#F8F9FA] pb-0">
      <Hero />
      <FeaturedCategories />
      <TrendingGrid />
      <PromoBanner />
      <FeaturedCollections />
      <TrustSection />
    </div>
  );
}
