import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

export function FeaturedCategories() {
  const featured = categories.slice(0, 6);

  return (
    <section className="container-page py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Shop by Category"
          title="Find your next essential"
          description="Six edits, each built around a single idea: things worth keeping."
          href="/categories"
          linkLabel="All categories"
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
        {featured.map((category, i) => (
          <Reveal key={category.id} delay={i * 0.06} className={i < 2 ? "col-span-1 lg:col-span-2" : ""}>
            <Link
              href={`/categories/${category.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-muted"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-heading text-sm font-semibold text-white sm:text-base">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-xs text-white/75">{category.productCount} pieces</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
