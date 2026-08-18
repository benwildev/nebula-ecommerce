import { Leaf, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const items = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders over $100, delivered in 4–7 business days.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description: "Not the right fit? Return or exchange within 30 days.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "Your payment information is always encrypted.",
  },
  {
    icon: Leaf,
    title: "Responsibly Made",
    description: "Considered materials, produced in small batches.",
  },
];

export function TrustSection() {
  return (
    <section className="container-page py-16 sm:py-20">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col items-start gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-secondary">
              <item.icon className="size-[18px] text-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
