"use client";

import { Suspense } from "react";
import { useDocumentProjection, useDocuments, type DocumentHandle } from "@sanity/sdk-react";
import { CreditCard, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice, formatDate } from "@/lib/utils";
import { useSellerId } from "@/lib/hooks/useSellerContext";
import { useTranslation, useCurrency } from "@/lib/i18n/context";

interface PayoutProjection {
  orderGroupId: string;
  amount: number;
  platformFee: number;
  netAmount: number;
  status: string;
  holdUntil: string | null;
  releasedAt: string | null;
  createdAt: string;
}

const statusConfig: Record<string, { color: string; icon: typeof Clock }> = {
  pending: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200", icon: Clock },
  held: { color: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200", icon: Clock },
  released: { color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200", icon: CheckCircle },
  failed: { color: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200", icon: AlertTriangle },
};

function PayoutRow({ handle }: { handle: DocumentHandle }) {
  const { currency } = useCurrency();
  const { data } = useDocumentProjection<PayoutProjection>({
    ...handle,
    projection: `{
      orderGroupId,
      amount,
      platformFee,
      netAmount,
      status,
      holdUntil,
      releasedAt,
      createdAt
    }`,
  });

  if (!data) return null;

  const config = statusConfig[data.status] ?? statusConfig.pending;
  const StatusIcon = config.icon;

  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 px-4 py-4 last:border-0 dark:border-zinc-800 sm:flex-row sm:items-center sm:px-6">
      <div className="flex-1 space-y-1">
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Group: {data.orderGroupId}
        </p>
        <p className="text-xs text-zinc-500">
          {formatDate(data.createdAt, "datetime")}
        </p>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <div className="text-right">
          <p className="font-medium text-zinc-900 dark:text-zinc-100">
            {formatPrice(data.netAmount, currency)}
          </p>
          <p className="text-xs text-zinc-400">
            {formatPrice(data.platformFee, currency)} fee
          </p>
        </div>
        <Badge className={`${config.color} flex items-center gap-1`}>
          <StatusIcon className="h-3 w-3" />
          {data.status}
        </Badge>
        {data.status === "held" && data.holdUntil && (
          <span className="text-xs text-zinc-400">
            until {formatDate(data.holdUntil, "short")}
          </span>
        )}
      </div>
    </div>
  );
}

function PayoutList() {
  const sellerId = useSellerId();
  const { t } = useTranslation();
  const { data: documents } = useDocuments({
    documentType: "payout",
    batchSize: 50,
  });

  if (!documents || documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CreditCard className="h-12 w-12 text-zinc-300" />
        <p className="mt-4 text-sm text-zinc-500">{t("admin.payouts.empty")}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      {documents.map((handle) => (
        <Suspense key={handle.documentId} fallback={<Skeleton className="h-20" />}>
          <PayoutRow handle={handle} />
        </Suspense>
      ))}
    </div>
  );
}

export default function PayoutsPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-2xl">
          {t("admin.payouts.title")}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {t("admin.payouts.description")}
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-64 rounded-xl" />}>
        <PayoutList />
      </Suspense>
    </div>
  );
}
