import { Hero } from "@/components/home/hero";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { ProductRail } from "@/components/home/product-rail";
import { EditorialCollection } from "@/components/home/editorial-collection";
import { PromoBanner } from "@/components/home/promo-banner";
import { Testimonials } from "@/components/home/testimonials";
import { TrustSection } from "@/components/home/trust-section";
import { newArrivals, bestSellers, products } from "@/lib/data/products";

export default function HomePage() {
  const trending = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 10);

  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductRail
        eyebrow="Just In"
        title="New Arrivals"
        description="The latest additions to the edit, in from this week's drop."
        href="/shop?collection=new-arrivals"
        products={newArrivals}
      />
      <EditorialCollection />
      <ProductRail
        eyebrow="Customer Favorites"
        title="Best Sellers"
        description="The pieces our customers keep coming back for."
        href="/shop?collection=best-sellers"
        products={bestSellers}
      />
      <PromoBanner />
      <ProductRail
        eyebrow="Trending Now"
        title="What everyone's wearing"
        href="/shop"
        products={trending}
      />
      <Testimonials />
      <TrustSection />
    </>
  );
}
