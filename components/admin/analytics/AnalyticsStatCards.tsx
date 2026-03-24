"use client";

import { useDocuments } from "@sanity/sdk-react";
import { TrendingUp, Users, Package, ShoppingCart } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";
import { useSellerId } from "@/lib/hooks/useSellerContext";

interface StatItem {
  titleKey: string;
  icon: React.ElementType;
  value: string;
  bg: string;
  darkBg: string;
}

export function AnalyticsStatCards() {
  const { t } = useTranslation();
  const sellerId = useSellerId();

  const { data: products } = useDocuments({
    documentType: "product",
    filter: `seller._ref == "${sellerId}"`,
  });

  const { data: orders } = useDocuments({
    documentType: "order",
    filter: `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  });

  const { data: customers } = useDocuments({
    documentType: "order",
    filter: `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  });

  const totalRevenue = orders?.reduce((sum, order) => {
    const total = (order as unknown as Record<string, unknown>).totalPrice;
    return sum + (typeof total === "number" ? total : 0);
  }, 0) ?? 0;

  const uniqueCustomers = new Set(
    customers?.map((o) => (o as unknown as Record<string, unknown>).clerkUserId).filter(Boolean),
  ).size;

  const stats: StatItem[] = [
    {
      titleKey: "admin.analytics.totalSales",
      value: `$${totalRevenue >= 1000 ? `${(totalRevenue / 1000).toFixed(1)}K` : totalRevenue.toFixed(0)}`,
      icon: TrendingUp,
      bg: "bg-violet-50",
      darkBg: "dark:bg-violet-950/30",
    },
    {
      titleKey: "admin.analytics.totalCustomers",
      value: uniqueCustomers.toString(),
      icon: Users,
      bg: "bg-sky-50",
      darkBg: "dark:bg-sky-950/30",
    },
    {
      titleKey: "admin.analytics.totalProducts",
      value: (products?.length ?? 0).toString(),
      icon: Package,
      bg: "bg-orange-50",
      darkBg: "dark:bg-orange-950/30",
    },
    {
      titleKey: "admin.analytics.totalOrders",
      value: (orders?.length ?? 0).toString(),
      icon: ShoppingCart,
      bg: "bg-emerald-50",
      darkBg: "dark:bg-emerald-950/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.titleKey}
          className={`rounded-xl border border-zinc-200 p-5 dark:border-zinc-800 ${s.bg} ${s.darkBg}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {t(s.titleKey)}
              </p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                {s.value}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white/70 dark:border-zinc-700 dark:bg-zinc-800/70">
              <s.icon className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
