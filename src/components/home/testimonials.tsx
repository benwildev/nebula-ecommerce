import Image from "next/image";
import { reviews } from "@/lib/data/reviews";
import { Rating } from "@/components/common/rating";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

export function Testimonials() {
  const featured = reviews.filter((r) => r.status === "approved" && r.rating >= 4).slice(0, 3);

  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="container-page py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Customer Stories"
            title="Loved by people who wear it daily"
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {featured.map((review, i) => (
            <Reveal
              key={review.id}
              delay={i * 0.08}
              className="flex flex-col rounded-2xl border border-border bg-background p-6"
            >
              <Rating value={review.rating} size="sm" />
              <p className="mt-4 flex-1 text-sm text-foreground/90">&ldquo;{review.content}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                {review.customerAvatar && (
                  <div className="relative size-9 overflow-hidden rounded-full bg-muted">
                    <Image src={review.customerAvatar} alt={review.customerName} fill className="object-cover" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-foreground">{review.customerName}</p>
                  {review.verified && (
                    <p className="text-xs text-muted-foreground">Verified Buyer</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
