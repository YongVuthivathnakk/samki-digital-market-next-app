import { ShieldCheck, Truck, Sparkles, Leaf } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Sellers",
    description:
      "Every seller is verified and approved to ensure you get authentic, high-quality skincare products.",
  },
  {
    icon: Leaf,
    title: "Authentic Products",
    description:
      "We curate only genuine skincare brands and products — no fakes, no compromises.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Get your skincare essentials delivered quickly with reliable shipping from our trusted sellers.",
  },
  {
    icon: Sparkles,
    title: "AI Shopping Assistant",
    description:
      "Not sure what to buy? Our AI assistant recommends the perfect products for your skin type.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="bg-white py-16 dark:bg-zinc-950 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Why Samki
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Why Shop With Us
          </h2>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Your skincare journey starts here
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-zinc-100 bg-zinc-50/50 p-6 text-center transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50/30 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-emerald-900/50 dark:hover:bg-emerald-950/10"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 transition-colors group-hover:bg-emerald-200 dark:bg-emerald-950/50 dark:group-hover:bg-emerald-900/50">
                <feature.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-zinc-900 dark:text-zinc-100">
                {feature.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
