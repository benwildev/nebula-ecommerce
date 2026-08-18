import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/common/reveal";

export function EditClosingCta() {
  return (
    <section className="border-t border-border bg-background py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="mx-auto flex max-w-xl flex-col items-center text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Built for the season ahead.
          </h2>
          <p className="mt-4 max-w-sm text-muted-foreground">
            The full Field Edit, along with the rest of the apparel collection, is in stock now.
          </p>
          <Link
            href="/categories/apparel"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
          >
            Shop the Edit
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
