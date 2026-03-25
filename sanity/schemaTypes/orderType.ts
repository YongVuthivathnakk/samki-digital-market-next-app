import { BasketIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { ORDER_STATUS_SANITY_LIST } from "@/lib/constants/orderStatus";

export const orderType = defineType({
  name: "order",
  title: "Order",
  type: "document",
  icon: BasketIcon,
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "customer", title: "Customer" },
    { name: "payment", title: "Payment" },
  ],
  fields: [
    defineField({
      name: "orderNumber",
      title: "Order Number",
      type: "string",
      group: "details",
      readOnly: true,
      validation: (rule) => [rule.required().error("Order number is required")],
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "details",
      initialValue: "pending_payment",
      options: {
        list: ORDER_STATUS_SANITY_LIST,
        layout: "radio",
      },
    }),
    defineField({
      name: "total",
      title: "Total (USD)",
      type: "number",
      group: "details",
      readOnly: true,
    }),
    defineField({
      name: "seller",
      title: "Seller",
      type: "reference",
      to: [{ type: "seller" }],
      group: "details",
      readOnly: true,
    }),
    defineField({
      name: "orderGroupId",
      title: "Order Group ID",
      type: "string",
      group: "details",
      readOnly: true,
      description: "Links orders from the same checkout session",
    }),
    defineField({
      name: "items",
      title: "Line Items",
      type: "array",
      group: "details",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "product",
              title: "Product",
              type: "reference",
              to: [{ type: "product" }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "quantity",
              title: "Quantity",
              type: "number",
              initialValue: 1,
              validation: (rule) => rule.required().min(1),
            }),
            defineField({
              name: "priceAtPurchase",
              title: "Unit Price",
              type: "number",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "product.name",
              quantity: "quantity",
              price: "priceAtPurchase",
              media: "product.images.0",
            },
            prepare({ title, quantity, price, media }) {
              return {
                title: title ?? "Product",
                subtitle: `Qty: ${quantity} \u00b7 $${(price ?? 0).toFixed(2)}`,
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "customer",
      title: "Customer",
      type: "reference",
      to: [{ type: "customer" }],
      group: "customer",
    }),
    defineField({
      name: "clerkUserId",
      title: "Clerk User ID",
      type: "string",
      group: "customer",
      readOnly: true,
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "customer",
      readOnly: true,
    }),
    defineField({
      name: "address",
      title: "Shipping Address",
      type: "object",
      group: "customer",
      fields: [
        defineField({ name: "name", type: "string", title: "Full Name" }),
        defineField({ name: "line1", type: "string", title: "Address Line 1" }),
        defineField({ name: "line2", type: "string", title: "Address Line 2" }),
        defineField({ name: "city", type: "string", title: "City" }),
        defineField({ name: "postcode", type: "string", title: "Postcode" }),
        defineField({ name: "country", type: "string", title: "Country" }),
      ],
    }),
    defineField({
      name: "platformFee",
      title: "Platform Fee (USD)",
      type: "number",
      group: "payment",
      readOnly: true,
    }),
    defineField({
      name: "sellerPayoutAmount",
      title: "Seller Payout Amount (USD)",
      type: "number",
      group: "payment",
      readOnly: true,
      description: "Amount owed to seller after platform fee",
    }),
    defineField({
      name: "deliveryConfirmedAt",
      title: "Delivery Confirmed At",
      type: "datetime",
      group: "details",
      readOnly: true,
    }),
    defineField({
      name: "deliveryConfirmedBy",
      title: "Delivery Confirmed By",
      type: "string",
      group: "details",
      readOnly: true,
      options: {
        list: [
          { title: "Customer", value: "customer" },
          { title: "Admin", value: "admin" },
          { title: "Auto", value: "auto" },
        ],
      },
    }),
    defineField({
      name: "paymentMethod",
      title: "Payment Method",
      type: "string",
      group: "payment",
      readOnly: true,
      options: {
        list: [
          { title: "Bakong KHQR", value: "bakong_khqr" },
          { title: "Bakong / Manual Transfer", value: "bakong_manual" },
          { title: "Stripe Card", value: "stripe_card" },
        ],
      },
    }),
    defineField({
      name: "stripePaymentId",
      title: "Stripe Payment ID",
      type: "string",
      group: "payment",
      readOnly: true,
    }),
    defineField({
      name: "paymentReference",
      title: "Transfer Reference",
      type: "string",
      group: "payment",
    }),
    defineField({
      name: "paymentProofImageUrl",
      title: "Payment Proof Image",
      type: "url",
      group: "payment",
      validation: (rule) => [rule.uri({ scheme: ["http", "https"] })],
    }),
    defineField({
      name: "paymentSubmittedAt",
      title: "Payment Submitted",
      type: "datetime",
      group: "payment",
      readOnly: true,
    }),
    defineField({
      name: "paymentVerifiedAt",
      title: "Payment Verified",
      type: "datetime",
      group: "payment",
      readOnly: true,
    }),
    defineField({
      name: "paymentVerificationNote",
      title: "Verification Note",
      type: "text",
      group: "payment",
      rows: 3,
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
      orderNumber: "orderNumber",
      email: "email",
      total: "total",
      status: "status",
      sellerName: "seller.storeName",
      itemCount: "items.length",
    },
    prepare({ orderNumber, email, total, status, sellerName, itemCount }) {
      const statusLabels: Record<string, string> = {
        pending_payment: "Pending",
        payment_submitted: "Submitted",
        paid: "Paid",
        shipped: "Shipped",
        delivered: "Delivered",
        delivery_confirmed: "Confirmed",
        payout_released: "Completed",
        cancelled: "Cancelled",
      };
      const label = statusLabels[status ?? ""] ?? status ?? "";
      return {
        title: `${orderNumber ?? "N/A"} — ${label}`,
        subtitle: [
          sellerName,
          email,
          `$${(total ?? 0).toFixed(2)}`,
          itemCount != null ? `${itemCount} item${itemCount !== 1 ? "s" : ""}` : null,
        ].filter(Boolean).join(" \u00b7 "),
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
      title: "Total (High \u2192 Low)",
      name: "totalDesc",
      by: [{ field: "total", direction: "desc" }],
    },
  ],
});
