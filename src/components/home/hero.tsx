"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { HERO_IMAGES } from "@/lib/data/images";

export function Hero() {
  return (
    <section className="relative grid min-h-[100dvh] grid-cols-1 overflow-hidden bg-primary lg:grid-cols-[minmax(0,1fr)_48%]">
      <div className="relative z-10 flex flex-col justify-center gap-6 px-6 pt-20 pb-14 sm:px-10 lg:px-16 lg:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-semibold tracking-[0.24em] text-white/75 uppercase"
        >
          Fall / Winter Edit
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg font-heading text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-5xl"
        >
          Designed for the everyday extraordinary.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md text-base text-white/80 sm:text-lg"
        >
          A considered edit of apparel, footwear, and objects built to outlast the season.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <Link
            href="/shop"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/90"
          >
            Shop Collection
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/shop?collection=new-arrivals"
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/40 px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            New Arrivals
          </Link>
        </motion.div>
      </div>

      <div className="relative min-h-[42vh] overflow-hidden lg:min-h-0">
        <Image
          src={HERO_IMAGES.home}
          alt="Model wearing an ARKIVE wool overcoat"
          fill
          priority
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-black/15" />
      </div>
    </section>
  );
}
