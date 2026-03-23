"use client";

import { useCurrency } from "@/lib/i18n/context";

export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();

  return (
    <button
      type="button"
      onClick={() => setCurrency(currency === "USD" ? "KHR" : "USD")}
      className="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
    >
      <span className={currency === "USD" ? "text-emerald-700 dark:text-emerald-400" : ""}>$</span>
      <span className="text-zinc-300 dark:text-zinc-600">/</span>
      <span className={currency === "KHR" ? "text-emerald-700 dark:text-emerald-400" : ""}>៛</span>
    </button>
  );
}
