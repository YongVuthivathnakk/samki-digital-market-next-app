"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  useApplyDocumentActions,
  createDocumentHandle,
  createDocumentTypeHandle,
  createDocument,
  editDocument,
} from "@sanity/sdk-react";
import { Package, ShoppingCart, TrendingUp, Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  StatCard,
  LowStockAlert,
  RecentOrders,
  AIInsightsCard,
} from "@/components/admin";
import { useSellerId, useSellerName } from "@/lib/hooks/useSellerContext";
import { useTranslation } from "@/lib/i18n/context";

export default function AdminDashboard() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const apply = useApplyDocumentActions();
  const sellerId = useSellerId();
  const sellerName = useSellerName();
  const { t } = useTranslation();

  const handleCreateProduct = () => {
    startTransition(async () => {
      const documentId = crypto.randomUUID();
      const newDocHandle = createDocumentTypeHandle({
        documentId,
        documentType: "product",
      });
      const newProductHandle = createDocumentHandle({
        documentId,
        documentType: "product",
      });
      await apply(createDocument(newDocHandle));
      await apply(
        editDocument(newProductHandle, {
          set: {
            seller: { _type: "reference", _ref: sellerId },
          },
        }),
      );
      router.push(`/admin/inventory/${documentId}`);
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            {sellerName ? t("admin.dashboard.welcome", { name: sellerName }) : t("admin.dashboard.title")}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 sm:text-base">
            {t("admin.dashboard.subtitle")}
          </p>
        </div>
        <Button
          onClick={handleCreateProduct}
          disabled={isPending}
          className="w-full sm:w-auto"
        >
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Plus className="mr-2 h-4 w-4" />
          )}
          {t("admin.dashboard.newProduct")}
        </Button>
      </div>

      {/* AI Insights */}
      <AIInsightsCard sellerId={sellerId} />

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title={t("admin.nav.myProducts")}
          icon={Package}
          documentType="product"
          filter={`seller._ref == "${sellerId}"`}
          href="/admin/inventory"
        />
        <StatCard
          title={t("admin.nav.orders")}
          icon={ShoppingCart}
          documentType="order"
          filter={`count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`}
          href="/admin/orders"
        />
        <StatCard
          title={t("admin.dashboard.lowStockItems")}
          icon={TrendingUp}
          documentType="product"
          filter={`stock <= 5 && seller._ref == "${sellerId}"`}
          href="/admin/inventory"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <LowStockAlert sellerId={sellerId} />
        <RecentOrders sellerId={sellerId} />
      </div>
    </div>
  );
}
