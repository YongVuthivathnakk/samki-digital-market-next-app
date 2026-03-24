"use client";

import { useState, useMemo } from "react";
import { useDocuments } from "@sanity/sdk-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTranslation } from "@/lib/i18n/context";
import { useSellerId } from "@/lib/hooks/useSellerContext";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function SalesAreaChart() {
  const { t } = useTranslation();
  const sellerId = useSellerId();
  const [year, setYear] = useState(new Date().getFullYear());

  const { data: orders } = useDocuments({
    documentType: "order",
    filter: `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  });

  const chartData = useMemo(() => {
    const monthlyTotals = new Array(12).fill(0);

    for (const order of orders ?? []) {
      const raw = order as unknown as Record<string, unknown>;
      const dateStr = raw.orderDate as string | undefined;
      if (!dateStr) continue;
      const date = new Date(dateStr);
      if (date.getFullYear() !== year) continue;
      const month = date.getMonth();
      const total = typeof raw.totalPrice === "number" ? raw.totalPrice : 0;
      monthlyTotals[month] += total;
    }

    return MONTHS.map((m, i) => ({
      month: m,
      sales: Math.round(monthlyTotals[i] * 100) / 100,
    }));
  }, [orders, year]);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {t("admin.analytics.salesStatistic")}
        </h3>
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
        >
          {[2024, 2025, 2026].map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-zinc-200)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "var(--color-zinc-500)" }}
            />
            <YAxis
              tickFormatter={(value) =>
                value >= 1000 ? `$${(value / 1000).toFixed(0)}K` : `$${value}`
              }
              tick={{ fontSize: 12, fill: "var(--color-zinc-500)" }}
            />
            <Tooltip
              formatter={(value) => [`$${Number(value).toFixed(2)}`, t("admin.analytics.sales")]}
              contentStyle={{
                borderRadius: "0.5rem",
                border: "1px solid var(--color-zinc-200)",
                fontSize: "0.875rem",
              }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#059669"
              fill="#d1fae5"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
