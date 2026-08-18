import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { SectionHeading } from "@/components/common/section-heading";
import { PriceDisplay } from "@/components/common/price-display";
import { Rating } from "@/components/common/rating";
import { Reveal } from "@/components/common/reveal";
import { WishlistButton } from "@/components/product/wishlist-button";

export function BestSellersGrid({ products }: { products: Product[] }) {
  const [featured, ...rest] = products.slice(0, 4);
  if (!featured) return null;

  return (
    <section className="container-page py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          title="Best Sellers"
          description="The pieces our customers keep coming back for."
          href="/shop?collection=best-sellers"
          linkLabel="Shop all"
        />
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Reveal className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted lg:aspect-auto lg:row-span-2">
          <Link href={`/product/${featured.slug}`} className="absolute inset-0">
            <Image
              src={featured.images[0]?.url}
              alt={featured.images[0]?.alt ?? featured.name}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-white/75 uppercase">{featured.brand}</p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-white">{featured.name}</h3>
                <Rating value={featured.rating} count={featured.reviewCount} size="xs" className="mt-1.5" />
              </div>
              <PriceDisplay price={featured.price} compareAtPrice={featured.compareAtPrice} className="shrink-0 [&_span]:text-white" />
            </div>
          </Link>
          <div className="absolute top-3 right-3">
            <WishlistButton productId={featured.id} productName={featured.name} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {rest.map((product, i) => (
            <Reveal
              key={product.id}
              delay={0.08 * (i + 1)}
              className="group relative flex items-center gap-4 rounded-2xl border border-border p-3"
            >
              <Link href={`/product/${product.slug}`} className="flex flex-1 items-center gap-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={product.images[0]?.url}
                    alt={product.images[0]?.alt ?? product.name}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {product.brand}
                  </p>
                  <h3 className="line-clamp-1 font-heading text-sm font-medium text-foreground">
                    {product.name}
                  </h3>
                  <Rating value={product.rating} count={product.reviewCount} size="xs" className="mt-1" />
                </div>
                <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="sm" className="shrink-0" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
