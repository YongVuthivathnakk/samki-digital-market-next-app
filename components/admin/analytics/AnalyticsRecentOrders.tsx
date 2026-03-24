"use client";

import { useMemo } from "react";
import { useDocuments } from "@sanity/sdk-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n/context";
import { useSellerId } from "@/lib/hooks/useSellerContext";

export function AnalyticsRecentOrders() {
  const { t } = useTranslation();
  const sellerId = useSellerId();

  const { data: orders } = useDocuments({
    documentType: "order",
    filter: `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  });

  const recentOrders = useMemo(() => {
    if (!orders) return [];
    const sorted = [...orders]
      .sort((a, b) => {
        const da = (a as unknown as Record<string, unknown>).orderDate as string | undefined;
        const db = (b as unknown as Record<string, unknown>).orderDate as string | undefined;
        if (!da || !db) return 0;
        return new Date(db).getTime() - new Date(da).getTime();
      })
      .slice(0, 8);

    return sorted.map((order, index) => {
      const raw = order as unknown as Record<string, unknown>;
      return {
        id: (raw._id as string) ?? `order-${index}`,
        orderNumber: (raw.orderNumber as string) ?? (raw._id as string) ?? "",
        customer: (raw.customerName as string) ?? (raw.email as string) ?? "-",
        date: raw.orderDate
          ? new Date(raw.orderDate as string).toLocaleDateString()
          : "-",
        items: Array.isArray(raw.items) ? raw.items.length : 0,
        total:
          typeof raw.totalPrice === "number"
            ? `$${raw.totalPrice.toFixed(2)}`
            : "$0",
        status: (raw.status as string) ?? "pending_payment",
      };
    });
  }, [orders]);

  const statusStyle = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400";
      case "shipped":
        return "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400";
      case "paid":
        return "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400";
      case "cancelled":
        return "bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400";
      default:
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400";
    }
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {t("admin.recentOrders.title")}
        </h3>
        <Link
          href="/admin/orders"
          className="text-sm text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          {t("admin.recentOrders.viewAll")}
        </Link>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800/50">
              <th className="px-2 py-3 text-left font-semibold text-zinc-600 dark:text-zinc-400">
                {t("admin.table.order")}
              </th>
              <th className="px-2 py-3 text-left font-semibold text-zinc-600 dark:text-zinc-400">
                {t("admin.table.customer")}
              </th>
              <th className="px-2 py-3 text-left font-semibold text-zinc-600 dark:text-zinc-400">
                {t("admin.table.date")}
              </th>
              <th className="px-2 py-3 text-left font-semibold text-zinc-600 dark:text-zinc-400">
                {t("admin.table.items")}
              </th>
              <th className="px-2 py-3 text-left font-semibold text-zinc-600 dark:text-zinc-400">
                {t("admin.table.total")}
              </th>
              <th className="px-2 py-3 text-left font-semibold text-zinc-600 dark:text-zinc-400">
                {t("admin.table.status")}
              </th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-t border-zinc-100 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/30"
              >
                <td className="px-2 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    #{order.orderNumber.slice(0, 6)}
                  </Link>
                </td>
                <td className="px-2 py-3 text-zinc-600 dark:text-zinc-400">
                  {order.customer}
                </td>
                <td className="px-2 py-3 text-zinc-500 dark:text-zinc-400">
                  {order.date}
                </td>
                <td className="px-2 py-3 text-zinc-600 dark:text-zinc-400">
                  {order.items}
                </td>
                <td className="px-2 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                  {order.total}
                </td>
                <td className="px-2 py-3">
                  <span
                    className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ${statusStyle(order.status)}`}
                  >
                    {t(`admin.status.${order.status}`)}
                  </span>
                </td>
              </tr>
            ))}
            {recentOrders.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-2 py-8 text-center text-sm text-zinc-400 dark:text-zinc-500"
                >
                  {t("admin.recentOrders.empty")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
