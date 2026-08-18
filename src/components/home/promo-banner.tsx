import Image from "next/image";
import Link from "next/link";
import { HERO_IMAGES } from "@/lib/data/images";
import { Reveal } from "@/components/common/reveal";

export function PromoBanner() {
  return (
    <section className="container-page py-4">
      <Reveal className="relative isolate flex min-h-[380px] items-center overflow-hidden rounded-2xl bg-primary sm:min-h-[440px]">
        <Image
          src={HERO_IMAGES.promo}
          alt="ARKIVE studio objects"
          fill
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-lg px-8 sm:px-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
            Limited Run
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-tight font-semibold text-balance text-white sm:text-4xl">
            Take 15% off your first order
          </h2>
          <p className="mt-3 text-sm text-white/80 sm:text-base">
            Use code <span className="font-semibold text-white">WELCOME15</span> at checkout.
            Valid on your first purchase, no minimum required.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex h-12 items-center rounded-lg bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/90"
          >
            Shop Now
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
