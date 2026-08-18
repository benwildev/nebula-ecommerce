import type { Metadata } from "next";
import { EditHero } from "@/components/field-edit/edit-hero";
import { EditManifesto } from "@/components/field-edit/edit-manifesto";
import { ProductSpotlight } from "@/components/field-edit/product-spotlight";
import { EditMaterials } from "@/components/field-edit/edit-materials";
import { EditQuote } from "@/components/field-edit/edit-quote";
import { EditClosingCta } from "@/components/field-edit/edit-closing-cta";
import { ProductRail } from "@/components/home/product-rail";
import { getProductBySlug, getProductsByCategory } from "@/lib/data/products";
import { reviews } from "@/lib/data/reviews";

export const metadata: Metadata = {
  title: "The Field Edit",
  description:
    "Outerwear for the in-between seasons: waxed cotton, brushed wool, and technical shells from the ARKIVE apparel collection.",
};

export default function FieldEditPage() {
  const fieldJacket = getProductBySlug("waxed-cotton-field-jacket");
  const overcoat = getProductBySlug("wool-blend-overcoat");
  const spotlightIds = [fieldJacket?.id, overcoat?.id];
  const restOfApparel = getProductsByCategory("cat-apparel").filter(
    (p) => !spotlightIds.includes(p.id)
  );

  const featuredReview =
    reviews.find((r) => r.productId === fieldJacket?.id && r.status === "approved") ??
    reviews.find((r) => r.productId === overcoat?.id && r.status === "approved") ??
    reviews.find((r) => r.status === "approved");

  return (
    <>
      <EditHero />
      <EditManifesto />
      {fieldJacket && (
        <ProductSpotlight
          product={fieldJacket}
          eyebrowless="Waxed cotton shell, corduroy collar, bellows pockets built to expand."
        />
      )}
      {overcoat && <ProductSpotlight product={overcoat} reverse />}
      <ProductRail
        eyebrow=""
        title="The rest of the layer"
        description="Everything else worth carrying into the cold."
        href="/categories/apparel"
        products={restOfApparel}
      />
      <EditMaterials />
      {featuredReview && <EditQuote review={featuredReview} />}
      <EditClosingCta />
    </>
  );
}
