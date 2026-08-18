"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { unsplash } from "@/lib/data/images";

export function EditHero() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 140]);
  const imageScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1.08, 1.22]);

  return (
    <section ref={ref} className="relative grid min-h-[100dvh] grid-cols-1 overflow-hidden bg-primary lg:grid-cols-[minmax(0,1fr)_46%]">
      <div className="relative flex flex-col justify-center gap-6 px-6 pt-16 pb-14 sm:px-10 lg:px-16 lg:pt-24">
        <motion.h1
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl"
        >
          Outerwear for the in-between seasons.
        </motion.h1>
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md text-base text-white/80 sm:text-lg"
        >
          Waxed cotton, brushed wool, and technical shells, layered for the commute and built to
          hold up outdoors.
        </motion.p>
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/categories/apparel"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/90"
          >
            Shop the Edit
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>

      <div className="relative min-h-[46vh] overflow-hidden lg:min-h-0">
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
          <Image
            src={unsplash("1544022613-e87ca75a784a", 1400, 1800)}
            alt="Model wearing an ARKIVE field jacket outdoors"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-black/10" />
      </div>
    </section>
  );
}
