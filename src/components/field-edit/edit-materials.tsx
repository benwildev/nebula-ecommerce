import Image from "next/image";
import { Reveal } from "@/components/common/reveal";
import { unsplash } from "@/lib/data/images";

const MATERIALS = [
  {
    name: "Waxed Cotton Canvas",
    body: "Re-waxable for another decade of use once the finish wears thin. Weatherproof without a membrane.",
    image: unsplash("1503341504253-dff4815485f1", 1200, 1500),
    large: true,
  },
  {
    name: "Brushed Merino Wool",
    body: "17.5-micron fibre that regulates temperature without the itch.",
    image: unsplash("1441986300917-64674bd600d8", 900, 700),
    large: false,
  },
  {
    name: "Corduroy & Brass Trim",
    body: "Solid hardware that ages into the coat rather than against it.",
    image: unsplash("1509631179647-0177331693ae", 900, 700),
    large: false,
  },
] as const;

export function EditMaterials() {
  return (
    <section className="bg-secondary/40 py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="max-w-xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What holds up outdoors.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {MATERIALS.map((material, i) => (
            <Reveal
              key={material.name}
              delay={i * 0.08}
              className={
                material.large
                  ? "relative overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-2"
                  : "relative overflow-hidden rounded-2xl"
              }
            >
              <div className={material.large ? "relative aspect-[4/5] lg:h-full" : "relative aspect-[3/2]"}>
                <Image
                  src={material.image}
                  alt={material.name}
                  fill
                  sizes={material.large ? "(min-width: 1024px) 62vw, 100vw" : "(min-width: 1024px) 31vw, 100vw"}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-heading text-lg font-semibold text-white">{material.name}</h3>
                <p className="mt-1.5 max-w-xs text-sm text-white/80">{material.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
