import Image from "next/image";
import Link from "next/link";
import { NEBULA_ASSETS } from "@/lib/data/images";
import { Reveal } from "@/components/common/reveal";

export function PromoBanner() {
  return (
    <section className="container-page py-6 sm:py-8">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {/* Left Promo: Summer Sale (Sky Blue) */}
        <Reveal delay={0.05}>
          <div className="relative flex min-h-[200px] sm:min-h-[240px] items-center justify-between overflow-hidden rounded-2xl bg-[#D6E6F5] p-5 sm:p-7">
            <div className="relative z-10 max-w-[180px] sm:max-w-[240px]">
              <span className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                Summer Sale
              </span>
              <h3 className="mt-1 font-heading text-lg sm:text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
                Up To 50% Off <br />
                On Bestsellers
              </h3>
              <Link
                href="/shop?collection=sale"
                className="mt-3.5 sm:mt-4 inline-flex items-center rounded-lg bg-[#0B1A30] px-4.5 sm:px-5 py-2 sm:py-2.5 text-xs font-bold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-[#132847] active:scale-95"
              >
                Shop Sale
              </Link>
            </div>

            {/* Right Graphic */}
            <div className="relative h-32 w-28 sm:h-44 sm:w-40 shrink-0">
              <Image
                src={NEBULA_ASSETS.promos.summerSale}
                alt="Summer Sale Essentials — Hat, sunglasses, handbag"
                fill
                sizes="(min-width: 768px) 25vw, 40vw"
                className="object-contain object-right drop-shadow-md"
              />
            </div>
          </div>
        </Reveal>

        {/* Right Promo: Fresh Finds (Warm Cream) */}
        <Reveal delay={0.1}>
          <div className="relative flex min-h-[200px] sm:min-h-[240px] items-center justify-between overflow-hidden rounded-2xl bg-[#F4ECE1] p-5 sm:p-7">
            <div className="relative z-10 max-w-[180px] sm:max-w-[240px]">
              <span className="text-[11px] font-bold tracking-wider text-amber-800 uppercase">
                New Arrivals
              </span>
              <h3 className="mt-1 font-heading text-lg sm:text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
                Fresh Finds <br />
                You'll Love
              </h3>
              <Link
                href="/shop?collection=new-arrivals"
                className="mt-3.5 sm:mt-4 inline-flex items-center rounded-lg border border-slate-400 bg-white/70 backdrop-blur-xs px-4.5 sm:px-5 py-2 sm:py-2.5 text-xs font-bold tracking-wide text-slate-800 shadow-xs transition-all duration-200 hover:bg-white active:scale-95"
              >
                Explore Now
              </Link>
            </div>

            {/* Right Graphic */}
            <div className="relative h-32 w-28 sm:h-44 sm:w-40 shrink-0">
              <Image
                src={NEBULA_ASSETS.promos.freshFinds}
                alt="Fresh Finds — Lifestyle sneakers and ceramics"
                fill
                sizes="(min-width: 768px) 25vw, 40vw"
                className="object-contain object-right drop-shadow-md"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
