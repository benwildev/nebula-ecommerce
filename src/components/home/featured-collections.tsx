import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NEBULA_ASSETS } from "@/lib/data/images";
import { Reveal } from "@/components/common/reveal";

const COLLECTIONS = [
  {
    title: "Elegant Outfits",
    subtitle: "Step into style",
    href: "/categories/fashion",
    bg: "bg-[#F7E7DC]",
    image: NEBULA_ASSETS.collections.outfits,
    alt: "Fashion model in elegant tailored outfit",
  },
  {
    title: "Skincare Essentials",
    subtitle: "Glow every day",
    href: "/categories/beauty",
    bg: "bg-[#F5ECE1]",
    image: NEBULA_ASSETS.collections.skincare,
    alt: "Skincare serums and essential oils",
  },
  {
    title: "Gaming Accessories",
    subtitle: "Level up your game",
    href: "/categories/electronics",
    bg: "bg-[#E2EBF4]",
    image: NEBULA_ASSETS.collections.gaming,
    alt: "Wireless gamepad console controller",
  },
  {
    title: "Modern Living",
    subtitle: "Make your space more beautiful",
    href: "/categories/home-living",
    bg: "bg-[#F3EFE9]",
    image: NEBULA_ASSETS.collections.living,
    alt: "Minimalist ceramic lamp and houseplants",
  },
];

export function FeaturedCollections() {
  return (
    <section className="container-page py-10 sm:py-14">
      {/* Header */}
      <Reveal className="flex items-end justify-between">
        <div>
          <h2 className="font-heading text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Featured Collections
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Carefully curated collections just for you.
          </p>
        </div>

        <Link
          href="/categories"
          className="group flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-[#0B1A30]"
        >
          <span>View All</span>
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </Reveal>

      {/* 4 Cards Grid */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {COLLECTIONS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.07}>
            <Link
              href={item.href}
              className={`group relative flex h-36 sm:h-40 items-center justify-between overflow-hidden rounded-2xl ${item.bg} p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
            >
              {/* Left Info */}
              <div className="relative z-10 max-w-[130px] sm:max-w-[140px]">
                <h3 className="font-heading text-sm sm:text-base font-bold leading-tight text-slate-900 group-hover:text-[#0B1A30]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] text-slate-600">
                  {item.subtitle}
                </p>
              </div>

              {/* Right Image Cutout */}
              <div className="relative h-28 w-24 sm:h-32 sm:w-28 shrink-0">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="rounded-lg object-contain object-right drop-shadow-sm transition-transform duration-500 ease-out group-hover:scale-108"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
