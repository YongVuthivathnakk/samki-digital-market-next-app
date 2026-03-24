"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative bg-white dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 py-12 sm:py-16 lg:min-h-[70vh] lg:grid-cols-2 lg:gap-16 lg:py-24">
          {/* Copy */}
          <div className="max-w-lg">
            <h1 className="text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-zinc-100">
              {t("hero.headline")}
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-zinc-500 sm:text-base dark:text-zinc-400">
              {t("hero.subheading")}
            </p>

            {/* Trust bar */}
            <div className="mt-6 flex items-center gap-4 text-xs text-zinc-400 dark:text-zinc-500">
              <span>{t("trust.verified")}</span>
              <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-700" />
              <span>{t("trust.authentic")}</span>
              <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-700" />
              <span>{t("trust.delivery")}</span>
            </div>

            <div className="mt-8 flex gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-emerald-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                {t("hero.cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/become-seller"
                className="inline-flex items-center border border-zinc-200 px-6 py-3 text-sm text-zinc-600 transition-colors hover:border-emerald-700 hover:text-emerald-700 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
              >
                {t("hero.secondary")}
              </Link>
            </div>
          </div>

          {/* Hero image — visible on all screen sizes */}
          <div className="relative order-first lg:order-last">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl lg:rounded-none">
              <Image
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80"
                alt="Skincare products"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
