"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { HERO_IMAGES } from "@/lib/data/images";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-primary sm:min-h-screen">
      <Image
        src={HERO_IMAGES.home}
        alt="Model wearing an ARKIVE wool overcoat"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

      <div className="container-page relative z-10 w-full pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-semibold tracking-[0.24em] text-white/80 uppercase"
          >
            Fall / Winter Edit
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
          >
            Designed for the everyday extraordinary.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-md text-base text-white/85 sm:text-lg"
          >
            A considered edit of apparel, footwear, and objects built to outlast the season —
            discover the latest collection.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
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
              Explore New Arrivals
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute right-6 bottom-8 z-10 hidden flex-col items-center gap-2 text-white/70 sm:flex lg:right-10"
      >
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase [writing-mode:vertical-lr]">
          Scroll
        </span>
        <span className="h-10 w-px animate-pulse bg-white/50" />
      </motion.div>
    </section>
  );
}
