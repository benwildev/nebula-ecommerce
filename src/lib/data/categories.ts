import type { Category } from "@/lib/types";
import { unsplash } from "./images";

export const categories: Category[] = [
  {
    id: "cat-apparel",
    slug: "apparel",
    name: "Apparel",
    description: "Considered layers, tailored to move with you.",
    image: unsplash("1441984904996-e0b6ba687e04", 1200, 1400),
    productCount: 6,
  },
  {
    id: "cat-footwear",
    slug: "footwear",
    name: "Footwear",
    description: "Everyday shoes built on quiet craftsmanship.",
    image: unsplash("1595950653106-6c9ebd614d3a", 1200, 1400),
    productCount: 5,
  },
  {
    id: "cat-bags",
    slug: "bags-accessories",
    name: "Bags & Accessories",
    description: "Structured carry for the daily commute.",
    image: unsplash("1553062407-98eeb64c6a62", 1200, 1400),
    productCount: 4,
  },
  {
    id: "cat-watches",
    slug: "watches",
    name: "Watches",
    description: "Timepieces designed to outlast the trend cycle.",
    image: unsplash("1524805444758-089113d48a6d", 1200, 1400),
    productCount: 3,
  },
  {
    id: "cat-eyewear",
    slug: "eyewear",
    name: "Eyewear",
    description: "Optical and sun frames, hand-finished acetate.",
    image: unsplash("1511499767150-a48a237f0083", 1200, 1400),
    productCount: 3,
  },
  {
    id: "cat-tech",
    slug: "audio-tech",
    name: "Audio & Tech",
    description: "Objects for focus — sound, light, and charge.",
    image: unsplash("1505740420928-5e560c06d30e", 1200, 1400),
    productCount: 4,
  },
  {
    id: "cat-fragrance",
    slug: "fragrance",
    name: "Fragrance",
    description: "Small-batch scent, formulated in-house.",
    image: unsplash("1594633312681-425c7b97ccd1", 1200, 1400),
    productCount: 3,
  },
  {
    id: "cat-home",
    slug: "home-living",
    name: "Home & Living",
    description: "Objects for a slower, more considered home.",
    image: unsplash("1523293182086-7651a899d37f", 1200, 1400),
    productCount: 4,
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}
