"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n/context";
import type { OrderStatusValue } from "@/lib/constants/orderStatus";

const STEPS: { key: string; statuses: OrderStatusValue[] }[] = [
  { key: "progress.payment", statuses: ["pending_payment", "payment_submitted"] },
  { key: "progress.confirmed", statuses: ["paid"] },
  { key: "progress.shipped", statuses: ["shipped"] },
  { key: "progress.delivered", statuses: ["delivered"] },
  { key: "progress.deliveryConfirmed", statuses: ["delivery_confirmed", "payout_released"] },
];

interface OrderProgressProps {
  status: string;
}

function getActiveIndex(status: string): number {
  for (let i = 0; i < STEPS.length; i++) {
    if (STEPS[i].statuses.includes(status as OrderStatusValue)) return i;
  }
  return -1; // cancelled or unknown
}

export function OrderProgress({ status }: OrderProgressProps) {
  const { t } = useTranslation();

  if (status === "cancelled") {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/30 dark:text-red-300">
        {t("orderStatus.cancelled")}
      </div>
    );
  }

  const activeIndex = getActiveIndex(status);

  return (
    <div className="flex items-center justify-between">
      {STEPS.map((step, i) => {
        const isComplete = i < activeIndex;
        const isCurrent = i === activeIndex;

        return (
          <div key={step.key} className="flex flex-1 items-center">
            {/* Step circle */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors",
                  isComplete &&
                    "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-white",
                  isCurrent &&
                    "border-emerald-700 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400",
                  !isComplete &&
                    !isCurrent &&
                    "border-zinc-200 text-zinc-300 dark:border-zinc-700 dark:text-zinc-600",
                )}
              >
                {isComplete ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </div>
              <span
                className={cn(
                  "text-[10px] uppercase tracking-wider",
                  isComplete || isCurrent
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-zinc-400 dark:text-zinc-500",
                )}
              >
                {t(step.key)}
              </span>
            </div>

            {/* Connector line */}
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "mx-2 h-px flex-1",
                  i < activeIndex
                    ? "bg-emerald-700 dark:bg-emerald-500"
                    : "bg-zinc-200 dark:bg-zinc-700",
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
