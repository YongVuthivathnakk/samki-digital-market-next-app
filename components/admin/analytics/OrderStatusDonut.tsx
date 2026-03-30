"use client";

import { useMemo } from "react";
import { useDocuments } from "@sanity/sdk-react";
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useTranslation } from "@/lib/i18n/context";
import { useSellerId } from "@/lib/hooks/useSellerContext";

const STATUS_COLORS: Record<string, string> = {
  delivered: "#059669",
  shipped: "#06b6d4",
  paid: "#8b5cf6",
  payment_submitted: "#eab308",
  pending_payment: "#f97316",
  cancelled: "#dc2626",
};

export function OrderStatusDonut() {
  const { t } = useTranslation();
  const sellerId = useSellerId();

  const { data: orders } = useDocuments({
    documentType: "order",
    filter: `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  });

  const totalRevenue = (orders ?? []).reduce((sum, order) => {
    const total = (order as unknown as Record<string, unknown>).total;
    return sum + (typeof total === "number" ? total : 0);
  }, 0);

  const chartData = useMemo(() => {
    if (totalRevenue === 0) {
      // Demo data
      return [
        { name: "delivered", label: t("admin.status.delivered"), value: 124, color: STATUS_COLORS.delivered },
        { name: "shipped", label: t("admin.status.shipped"), value: 68, color: STATUS_COLORS.shipped },
        { name: "paid", label: t("admin.status.paid"), value: 45, color: STATUS_COLORS.paid },
        { name: "payment_submitted", label: t("admin.status.payment_submitted"), value: 32, color: STATUS_COLORS.payment_submitted },
        { name: "pending_payment", label: t("admin.status.pending_payment"), value: 28, color: STATUS_COLORS.pending_payment },
        { name: "cancelled", label: t("admin.status.cancelled"), value: 15, color: STATUS_COLORS.cancelled },
      ];
    }

    const statusMap = new Map<string, number>();

    for (const order of orders ?? []) {
      const raw = order as unknown as Record<string, unknown>;
      const status = (raw.status as string) ?? "pending_payment";
      statusMap.set(status, (statusMap.get(status) ?? 0) + 1);
    }

    return Array.from(statusMap.entries())
      .map(([name, value]) => ({
        name,
        label: t(`admin.status.${name}`),
        value,
        color: STATUS_COLORS[name] ?? "#94a3b8",
      }))
      .sort((a, b) => b.value - a.value);
  }, [orders, t, totalRevenue]);

  const hasRealData = totalRevenue > 0;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {t("admin.analytics.orderStatus")}
        </h3>
        {!hasRealData && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500 italic">
            {t("admin.analytics.demoData")}
          </p>
        )}
      </div>

      {chartData.length > 0 ? (
        <>
          <div className="mt-4 h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip
                  formatter={(value, name) => {
                    const item = chartData.find((d) => d.name === name);
                    return [value, item?.label ?? name];
                  }}
                  contentStyle={{
                    borderRadius: "0.5rem",
                    border: "1px solid var(--color-zinc-200)",
                    fontSize: "0.875rem",
                  }}
                />
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {chartData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
            {chartData.map((d) => (
              <div
                key={d.name}
                className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: d.color }}
                />
                {d.label} ({d.value})
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-8 text-center text-sm text-zinc-400 dark:text-zinc-500">
          {t("admin.analytics.noData")}
        </p>
      )}
    </div>
  );
}
