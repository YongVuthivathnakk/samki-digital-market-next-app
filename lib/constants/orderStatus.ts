import {
  Package,
  PackageCheck,
  Truck,
  XCircle,
  CreditCard,
  Clock3,
  Receipt,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type OrderStatusValue =
  | "pending_payment"
  | "payment_submitted"
  | "paid"
  | "shipped"
  | "delivered"
  | "delivery_confirmed"
  | "payout_released"
  | "cancelled";

export interface OrderStatusConfig {
  /** The status value/key */
  value: OrderStatusValue;
  /** Display label */
  label: string;
  /** Badge color classes (combined bg + text) */
  color: string;
  /** Lucide icon component */
  icon: LucideIcon;
  /** Emoji for AI/chat display */
  emoji: string;
  /** Icon text color for widgets */
  iconColor: string;
  /** Icon background color for widgets */
  iconBgColor: string;
}

export const ORDER_STATUS_CONFIG: Record<OrderStatusValue, OrderStatusConfig> =
  {
    pending_payment: {
      value: "pending_payment",
      label: "Pending Payment",
      color: "bg-amber-100 text-amber-800",
      icon: Clock3,
      emoji: "",
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBgColor: "bg-amber-100 dark:bg-amber-900/30",
    },
    payment_submitted: {
      value: "payment_submitted",
      label: "Payment Submitted",
      color: "bg-indigo-100 text-indigo-800",
      icon: Receipt,
      emoji: "",
      iconColor: "text-indigo-600 dark:text-indigo-400",
      iconBgColor: "bg-indigo-100 dark:bg-indigo-900/30",
    },
    paid: {
      value: "paid",
      label: "Paid",
      color: "bg-green-100 text-green-800",
      icon: CreditCard,
      emoji: "",
      iconColor: "text-green-600 dark:text-green-400",
      iconBgColor: "bg-green-100 dark:bg-green-900/30",
    },
    shipped: {
      value: "shipped",
      label: "Shipped",
      color: "bg-blue-100 text-blue-800",
      icon: Truck,
      emoji: "",
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    delivered: {
      value: "delivered",
      label: "Delivered",
      color: "bg-zinc-100 text-zinc-800",
      icon: Package,
      emoji: "",
      iconColor: "text-zinc-600 dark:text-zinc-400",
      iconBgColor: "bg-zinc-100 dark:bg-zinc-800",
    },
    delivery_confirmed: {
      value: "delivery_confirmed",
      label: "Delivery Confirmed",
      color: "bg-teal-100 text-teal-800",
      icon: PackageCheck,
      emoji: "",
      iconColor: "text-teal-600 dark:text-teal-400",
      iconBgColor: "bg-teal-100 dark:bg-teal-900/30",
    },
    payout_released: {
      value: "payout_released",
      label: "Completed",
      color: "bg-purple-100 text-purple-800",
      icon: Wallet,
      emoji: "",
      iconColor: "text-purple-600 dark:text-purple-400",
      iconBgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    cancelled: {
      value: "cancelled",
      label: "Cancelled",
      color: "bg-red-100 text-red-800",
      icon: XCircle,
      emoji: "",
      iconColor: "text-red-600 dark:text-red-400",
      iconBgColor: "bg-red-100 dark:bg-red-900/30",
    },
  };

/** All valid order status values */
export const ORDER_STATUS_VALUES = Object.keys(
  ORDER_STATUS_CONFIG
) as OrderStatusValue[];

/** Tabs for admin order filtering (includes "all" option) */
export const ORDER_STATUS_TABS = [
  { value: "all", label: "All" },
  ...ORDER_STATUS_VALUES.map((value) => ({
    value,
    label: ORDER_STATUS_CONFIG[value].label,
  })),
] as const;

/** Format for Sanity schema options.list */
export const ORDER_STATUS_SANITY_LIST = ORDER_STATUS_VALUES.map((value) => ({
  title: ORDER_STATUS_CONFIG[value].label,
  value,
}));

/** Get order status config with fallback to "paid" */
export const getOrderStatus = (
  status: string | null | undefined
): OrderStatusConfig =>
  ORDER_STATUS_CONFIG[status as OrderStatusValue] ??
  ORDER_STATUS_CONFIG.pending_payment;

/** Get emoji display for status (for AI/chat) */
export const getOrderStatusEmoji = (
  status: string | null | undefined
): string => {
  const config = getOrderStatus(status);
  return config.label;
};
