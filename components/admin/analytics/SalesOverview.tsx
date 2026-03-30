"use client";

import { useMemo } from "react";
import { useDocuments } from "@sanity/sdk-react";
import { useTranslation } from "@/lib/i18n/context";
import { useSellerId } from "@/lib/hooks/useSellerContext";

export function SalesOverview() {
  const { t } = useTranslation();
  const sellerId = useSellerId();

  const { data: orders } = useDocuments({
    documentType: "order",
    filter: `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  });

  const { data: products } = useDocuments({
    documentType: "product",
    filter: `seller._ref == "${sellerId}"`,
  });

  const totalRevenue = (orders ?? []).reduce((sum, order) => {
    const total = (order as unknown as Record<string, unknown>).total;
    return sum + (typeof total === "number" ? total : 0);
  }, 0);

  const { categoryStats, totalSales, hasRealData } = useMemo(() => {
    if (totalRevenue === 0) {
      // Demo data
      return {
        categoryStats: [
          { count: 142, pct: 38.2 },
          { count: 98, pct: 26.3 },
          { count: 67, pct: 18.0 },
          { count: 41, pct: 11.0 },
          { count: 24, pct: 6.5 },
        ],
        totalSales: 372,
        hasRealData: false,
      };
    }

    const catMap = new Map<string, number>();

    for (const order of orders ?? []) {
      const raw = order as unknown as Record<string, unknown>;
      const items = (raw.items as Array<Record<string, unknown>>) ?? [];
      for (const item of items) {
        const qty = typeof item.quantity === "number" ? item.quantity : 1;
        const productRef = (item.product as Record<string, unknown>)?._ref as string | undefined;
        if (!productRef) continue;

        const product = products?.find((p) => (p as unknown as Record<string, unknown>)._id === productRef);
        const catRef = product
          ? ((product as unknown as Record<string, unknown>).category as Record<string, unknown>)?._ref
          : undefined;
        const catKey = (catRef as string) ?? "uncategorized";
        catMap.set(catKey, (catMap.get(catKey) ?? 0) + qty);
      }
    }

    const total = Array.from(catMap.values()).reduce((a, b) => a + b, 0);
    const sorted = Array.from(catMap.entries())
      .map(([, count]) => ({ count, pct: total > 0 ? (count / total) * 100 : 0 }))
      .sort((a, b) => b.pct - a.pct)
      .slice(0, 5);

    return { categoryStats: sorted, totalSales: total, hasRealData: true };
  }, [orders, products, totalRevenue]);

  const barColors = [
    "bg-indigo-500 dark:bg-indigo-400",
    "bg-rose-500 dark:bg-rose-400",
    "bg-amber-500 dark:bg-amber-400",
    "bg-emerald-500 dark:bg-emerald-400",
    "bg-sky-500 dark:bg-sky-400",
  ];

  const labels = [
    t("admin.analytics.topCategory", { n: "1" }),
    t("admin.analytics.topCategory", { n: "2" }),
    t("admin.analytics.topCategory", { n: "3" }),
    t("admin.analytics.topCategory", { n: "4" }),
    t("admin.analytics.topCategory", { n: "5" }),
  ];

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {t("admin.analytics.salesOverview")}
        </h3>
        {!hasRealData && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500 italic">
            {t("admin.analytics.demoData")}
          </p>
        )}
      </div>

      <div className="mt-4">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {t("admin.analytics.totalSales")}
        </p>
        <div className="mt-1 flex items-center gap-3">
          <span className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            {totalSales}
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400">
            {t("admin.analytics.itemsSold")}
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {categoryStats.map((cat, i) => (
          <div key={i}>
            <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
              <span>{labels[i] ?? `#${i + 1}`}</span>
              <span>{cat.pct.toFixed(1)}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full ${barColors[i % barColors.length]}`}
                style={{ width: `${cat.pct}%` }}
              />
            </div>
          </div>
        ))}
        {categoryStats.length === 0 && (
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            {t("admin.analytics.noData")}
          </p>
        )}
      </div>
    </div>
  );
}
