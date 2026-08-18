import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { NewsletterForm } from "@/components/home/newsletter-form";

const SHOP_LINKS = [
  { label: "All Products", href: "/shop" },
  { label: "New Arrivals", href: "/shop?collection=new-arrivals" },
  { label: "Best Sellers", href: "/shop?collection=best-sellers" },
  { label: "Sale", href: "/shop?collection=sale" },
];

const HELP_LINKS = [
  { label: "Contact Us", href: "/account" },
  { label: "Shipping & Returns", href: "/account" },
  { label: "FAQ", href: "/account" },
  { label: "Track Order", href: "/account/orders" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/" },
  { label: "Journal", href: "/" },
  { label: "Careers", href: "/" },
  { label: "Sustainability", href: "/" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="font-heading text-xl font-bold tracking-[0.14em] uppercase">
              Arkive
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              A considered edit of apparel, footwear, and objects for everyday life — designed to
              last well beyond the season.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {["Instagram", "Facebook", "TikTok"].map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 items-center justify-center rounded-full border border-border px-3.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop" links={SHOP_LINKS} />
          <FooterColumn
            title="Categories"
            links={categories.slice(0, 4).map((c) => ({ label: c.name, href: `/categories/${c.slug}` }))}
          />
          <FooterColumn title="Help" links={HELP_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Join the list
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                New arrivals, restocks, and 15% off your first order.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} ARKIVE Studio. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold tracking-wide text-foreground uppercase">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
