"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/layout/header";

export function SiteHeaderController() {
  const pathname = usePathname();
  return <SiteHeader transparent={pathname === "/"} />;
}
