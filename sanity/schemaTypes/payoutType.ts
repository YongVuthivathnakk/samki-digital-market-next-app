import { CreditCardIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

const PAYOUT_STATUS_LIST = [
  { title: "Pending", value: "pending" },
  { title: "Held", value: "held" },
  { title: "Released", value: "released" },
  { title: "Failed", value: "failed" },
];

export const payoutType = defineType({
  name: "payout",
  title: "Payout",
  type: "document",
  icon: CreditCardIcon,
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "financials", title: "Financials" },
  ],
  fields: [
    defineField({
      name: "seller",
      title: "Seller",
      type: "reference",
      to: [{ type: "seller" }],
      group: "details",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "orderGroupId",
      title: "Order Group ID",
      type: "string",
      group: "details",
      readOnly: true,
      description: "Links to the checkout session order group",
    }),
    defineField({
      name: "orders",
      title: "Orders",
      type: "array",
      group: "details",
      readOnly: true,
      of: [{ type: "reference", to: [{ type: "order" }] }],
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "details",
      initialValue: "pending",
      options: {
        list: PAYOUT_STATUS_LIST,
        layout: "radio",
      },
    }),
    defineField({
      name: "amount",
      title: "Gross Amount (USD)",
      type: "number",
      group: "financials",
      readOnly: true,
      description: "Total order amount for this seller",
    }),
    defineField({
      name: "platformFee",
      title: "Platform Fee (USD)",
      type: "number",
      group: "financials",
      readOnly: true,
    }),
    defineField({
      name: "netAmount",
      title: "Net Amount (USD)",
      type: "number",
      group: "financials",
      readOnly: true,
      description: "Amount to be paid to seller (amount - platformFee)",
    }),
    defineField({
      name: "holdUntil",
      title: "Hold Until",
      type: "datetime",
      group: "details",
      description: "Funds held until this date after delivery confirmation",
    }),
    defineField({
      name: "releasedAt",
      title: "Released At",
      type: "datetime",
      group: "details",
      readOnly: true,
    }),
    defineField({
      name: "payoutReference",
      title: "Payout Reference",
      type: "string",
      group: "financials",
      description: "Platform's transfer reference to seller",
    }),
    defineField({
      name: "createdAt",
      title: "Created",
      type: "datetime",
      group: "details",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      sellerName: "seller.storeName",
      netAmount: "netAmount",
      status: "status",
      createdAt: "createdAt",
    },
    prepare({ sellerName, netAmount, status, createdAt }) {
      const statusLabels: Record<string, string> = {
        pending: "⏳ Pending",
        held: "🔒 Held",
        released: "✅ Released",
        failed: "❌ Failed",
      };
      const label = statusLabels[status ?? "pending"] ?? status ?? "";
      const date = createdAt
        ? new Date(createdAt).toLocaleDateString()
        : "";
      return {
        title: `${sellerName ?? "Unknown Seller"} — $${(netAmount ?? 0).toFixed(2)}`,
        subtitle: `${label} · ${date}`,
      };
    },
  },
  orderings: [
    {
      title: "Newest First",
      name: "createdAtDesc",
      by: [{ field: "createdAt", direction: "desc" }],
    },
    {
      title: "Amount (High → Low)",
      name: "netAmountDesc",
      by: [{ field: "netAmount", direction: "desc" }],
    },
  ],
});
