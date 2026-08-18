"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { ACCOUNT_NAV } from "@/lib/nav";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";

export function AccountSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  function handleLogout() {
    logout();
    toast("Signed out");
    router.push("/");
  }

  return (
    <>
      <nav className="scroll-fade-x-6 -mx-4 flex gap-1 overflow-x-auto px-4 pb-2 no-scrollbar lg:hidden">
        {ACCOUNT_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap",
              pathname === item.href
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <aside className="hidden w-56 shrink-0 lg:block">
        {user && (
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-secondary font-heading text-sm font-semibold text-foreground">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
        )}
        <nav className="flex flex-col gap-0.5">
          {ACCOUNT_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === item.href
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
          >
            <LogOut className="size-4" /> Logout
          </button>
        </nav>
      </aside>
    </>
  );
}
