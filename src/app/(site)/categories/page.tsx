import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data/categories";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore the ARKIVE collection by category.",
};

export default function CategoriesPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Categories
        </h1>
        <p className="mt-2 text-muted-foreground">
          Eight edits, each built around a single idea: things worth keeping.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group relative block aspect-[5/4] overflow-hidden rounded-2xl bg-muted"
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 94vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h2 className="font-heading text-lg font-semibold text-white">{category.name}</h2>
              <p className="mt-1 max-w-xs text-sm text-white/75">{category.description}</p>
              <p className="mt-2 text-xs font-medium tracking-wide text-white/60 uppercase">
                {category.productCount} pieces
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
