import { Hero } from "@/components/home/hero";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { ProductRail } from "@/components/home/product-rail";
import { EditorialCollection } from "@/components/home/editorial-collection";
import { BestSellersGrid } from "@/components/home/best-sellers-grid";
import { PromoBanner } from "@/components/home/promo-banner";
import { TestimonialSpotlight } from "@/components/home/testimonial-spotlight";
import { TrustSection } from "@/components/home/trust-section";
import { newArrivals, bestSellers } from "@/lib/data/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductRail
        title="New Arrivals"
        description="The latest additions to the edit, in from this week's drop."
        href="/shop?collection=new-arrivals"
        products={newArrivals}
      />
      <EditorialCollection />
      <BestSellersGrid products={bestSellers} />
      <PromoBanner />
      <TestimonialSpotlight />
      <TrustSection />
    </>
  );
}
