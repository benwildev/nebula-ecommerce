import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { PriceDisplay } from "@/components/common/price-display";
import { Reveal } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

export function ProductSpotlight({
  product,
  eyebrowless,
  reverse = false,
}: {
  product: Product;
  eyebrowless?: string;
  reverse?: boolean;
}) {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal
          className={cn(
            "relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted",
            reverse && "lg:order-2"
          )}
        >
          <Image
            src={product.images[0]?.url}
            alt={product.images[0]?.alt ?? product.name}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal delay={0.1} className={cn(reverse && "lg:order-1")}>
          <p className="text-sm text-muted-foreground">{product.brand}</p>
          <h3 className="mt-2 font-heading text-3xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            {product.name}
          </h3>
          <p className="mt-4 max-w-md text-base text-muted-foreground">{product.description}</p>
          {eyebrowless && <p className="mt-4 text-sm font-medium text-foreground">{eyebrowless}</p>}
          <div className="mt-6">
            <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
          </div>
          <Link
            href={`/product/${product.slug}`}
            className="mt-7 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground"
          >
            View Details
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
