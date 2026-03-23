"use client";

import { useTranslation } from "@/lib/i18n/context";

export function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section className="border-t border-zinc-100 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-6 text-center sm:flex-row sm:gap-12">
          <span className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            {t("trust.verified")}
          </span>
          <span className="hidden h-3 w-px bg-zinc-200 dark:bg-zinc-700 sm:block" />
          <span className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            {t("trust.authentic")}
          </span>
          <span className="hidden h-3 w-px bg-zinc-200 dark:bg-zinc-700 sm:block" />
          <span className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            {t("trust.delivery")}
          </span>
        </div>
      </div>
    </section>
  );
}
