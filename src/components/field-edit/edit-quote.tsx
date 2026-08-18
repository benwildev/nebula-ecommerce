import Image from "next/image";
import type { Review } from "@/lib/types";
import { Rating } from "@/components/common/rating";
import { Reveal } from "@/components/common/reveal";

export function EditQuote({ review }: { review: Review }) {
  return (
    <section className="bg-primary py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Rating value={review.rating} size="md" />
          <p className="mt-6 font-heading text-2xl leading-snug text-balance text-primary-foreground sm:text-3xl">
            {review.content}
          </p>
          <div className="mt-7 flex items-center gap-3">
            {review.customerAvatar && (
              <div className="relative size-10 overflow-hidden rounded-full">
                <Image src={review.customerAvatar} alt={review.customerName} fill className="object-cover" />
              </div>
            )}
            <span className="text-sm font-medium text-primary-foreground/85">
              {review.customerName}, verified buyer
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
