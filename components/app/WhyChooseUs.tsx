"use client";

import { ShieldCheck, Sparkles, Truck } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

const features = [
  {
    icon: ShieldCheck,
    titleKey: "trust.verified",
    descKey: "trust.verifiedDesc",
  },
  {
    icon: Sparkles,
    titleKey: "trust.authentic",
    descKey: "trust.authenticDesc",
  },
  {
    icon: Truck,
    titleKey: "trust.delivery",
    descKey: "trust.deliveryDesc",
  },
] as const;

export function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section className="border-t border-zinc-100 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="text-center text-xs font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
          {t("trust.heading")}
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.titleKey} className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950">
                <feature.icon className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {t(feature.titleKey)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {t(feature.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
