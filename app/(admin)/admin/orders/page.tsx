"use client";

import { Suspense, useState } from "react";
import { useDocuments } from "@sanity/sdk-react";
import { ShoppingCart } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  OrderRow,
  OrderRowSkeleton,
  AdminSearch,
  useOrderSearchFilter,
  OrderTableHeader,
} from "@/components/admin";
import { useSellerId } from "@/lib/hooks/useSellerContext";
import { ORDER_STATUS_TABS } from "@/lib/constants/orderStatus";
import { useTranslation } from "@/lib/i18n/context";

interface OrderListContentProps {
  statusFilter: string;
  searchFilter?: string;
  sellerId: string;
}

function OrderListContent({
  statusFilter,
  searchFilter,
  sellerId,
}: OrderListContentProps) {
  const { t } = useTranslation();
  // Combine seller, status, and search filters
  const filters: string[] = [
    `count(items[product._ref in *[_type=="product" && seller._ref=="${sellerId}"]._id]) > 0`,
  ];
  if (statusFilter !== "all") {
    filters.push(`status == "${statusFilter}"`);
  }
  if (searchFilter) {
    filters.push(`(${searchFilter})`);
  }
  const filter = filters.join(" && ");

  const {
    data: orders,
    hasMore,
    loadMore,
    isPending,
  } = useDocuments({
    documentType: "order",
    filter,
    orderings: [{ field: "_createdAt", direction: "desc" }],
    batchSize: 20,
  });

  if (!orders || orders.length === 0) {
    const description = searchFilter
      ? t("admin.orders.noSearchResults")
      : statusFilter === "all"
        ? t("admin.orders.emptyDesc")
        : t("admin.orders.noStatusOrders", { status: statusFilter });

    return (
      <EmptyState
        icon={ShoppingCart}
        title={t("admin.orders.empty")}
        description={description}
      />
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <Table>
          <OrderTableHeader />
          <TableBody>
            {orders.map((handle) => (
              <OrderRow key={handle.documentId} {...handle} />
            ))}
          </TableBody>
        </Table>
      </div>

      {hasMore && (
        <div className="mt-4 flex justify-center">
          <Button
            variant="outline"
            onClick={() => loadMore()}
            disabled={isPending}
          >
            {isPending ? t("common.loading") : t("admin.common.loadMore")}
          </Button>
        </div>
      )}
    </>
  );
}

function OrderListSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <Table>
        <OrderTableHeader />
        <TableBody>
          {[1, 2, 3, 4, 5].map((i) => (
            <OrderRowSkeleton key={i} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const sellerId = useSellerId();
  const { filter: searchFilter, isSearching } =
    useOrderSearchFilter(searchQuery);
  const { t } = useTranslation();

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-3xl">
          {t("admin.orders.title")}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 sm:text-base">
          {t("admin.orders.subtitle")}
        </p>
      </div>

      {/* Search and Tabs */}
      <div className="flex flex-col gap-4">
        <AdminSearch
          placeholder={t("admin.orders.searchPlaceholder")}
          value={searchQuery}
          onChange={setSearchQuery}
          className="w-full sm:max-w-xs"
        />
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <Tabs value={statusFilter} onValueChange={setStatusFilter}>
            <TabsList className="w-max">
              {ORDER_STATUS_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="text-xs sm:text-sm"
                >
                  {t(`admin.status.${tab.value}`)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Order List */}
      {isSearching ? (
        <OrderListSkeleton />
      ) : (
        <Suspense
          key={`${statusFilter}-${searchFilter ?? ""}`}
          fallback={<OrderListSkeleton />}
        >
          <OrderListContent
            statusFilter={statusFilter}
            searchFilter={searchFilter}
            sellerId={sellerId}
          />
        </Suspense>
      )}
    </div>
  );
}
