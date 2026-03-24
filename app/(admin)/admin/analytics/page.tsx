"use client";

import { useTranslation } from "@/lib/i18n/context";
import { useSellerName } from "@/lib/hooks/useSellerContext";
import {
  AnalyticsStatCards,
  SalesAreaChart,
  SalesOverview,
  OrderStatusDonut,
  AnalyticsRecentOrders,
} from "@/components/admin/analytics";

export default function AnalyticsPage() {
  const { t } = useTranslation();
  const sellerName = useSellerName();

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 sm:text-3xl">
          {t("admin.analytics.title")}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 sm:text-base">
          {sellerName
            ? t("admin.analytics.subtitleWithName", { name: sellerName })
            : t("admin.analytics.subtitle")}
        </p>
      </div>

      {/* Stat Cards */}
      <AnalyticsStatCards />

      {/* Sales Chart - Full Width */}
      <SalesAreaChart />

      {/* Recent Orders + Side Panels */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <AnalyticsRecentOrders />
        </div>
        <div className="space-y-6 lg:col-span-4">
          <OrderStatusDonut />
          <SalesOverview />
        </div>
      </div>
    </div>
  );
}
