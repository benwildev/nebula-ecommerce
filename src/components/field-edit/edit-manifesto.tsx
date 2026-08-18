import { Reveal } from "@/components/common/reveal";

export function EditManifesto() {
  return (
    <section className="bg-background py-28 sm:py-40">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-2xl leading-snug font-medium text-balance text-foreground sm:text-3xl lg:text-4xl">
            A coat should do one thing well. Keep the weather out, move the way you do, and still
            look right at a dinner table ten years from now. Everything else is decoration.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
