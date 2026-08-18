"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Button } from "@/components/ui/button";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const pathname = usePathname();

  if (!hydrated) return null;

  if (!isAuthenticated) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-secondary">
          <LockKeyhole className="size-6 text-foreground" strokeWidth={1.5} />
        </div>
        <h1 className="mt-5 font-heading text-2xl font-semibold text-foreground">
          Sign in to continue
        </h1>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Sign in to view your orders, wishlist, addresses, and account settings.
        </p>
        <div className="mt-6 flex gap-3">
          <Button render={<Link href={`/login?redirect=${encodeURIComponent(pathname)}`} />}>
            Sign In
          </Button>
          <Button variant="outline" render={<Link href="/register" />}>
            Create Account
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
