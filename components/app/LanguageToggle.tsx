"use client";

import { useTranslation } from "@/lib/i18n/context";

export function LanguageToggle() {
  const { locale, setLocale } = useTranslation();

  return (
    <button
      type="button"
      onClick={() => setLocale(locale === "en" ? "km" : "en")}
      className="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
    >
      <span className={locale === "en" ? "text-emerald-700 dark:text-emerald-400" : ""}>EN</span>
      <span className="text-zinc-300 dark:text-zinc-600">/</span>
      <span className={locale === "km" ? "text-emerald-700 dark:text-emerald-400" : ""}>KH</span>
    </button>
  );
}
