import { UsersIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { ApprovalStatusInput } from "../components/ApprovalStatusInput";

export const sellerType = defineType({
  name: "seller",
  title: "Seller",
  type: "document",
  icon: UsersIcon,
  groups: [
    { name: "details", title: "Account", default: true },
    { name: "store", title: "Store" },
    { name: "payment", title: "Payment" },
  ],
  fields: [
    defineField({
      name: "approvalStatus",
      title: "Approval Status",
      type: "string",
      group: "details",
      initialValue: "pending",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Rejected", value: "rejected" },
        ],
      },
      components: {
        input: ApprovalStatusInput,
      },
    }),
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Name is required")],
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Email is required")],
    }),
    defineField({
      name: "clerkUserId",
      title: "Clerk User ID",
      type: "string",
      group: "details",
      readOnly: true,
      validation: (rule) => [
        rule.required().error("Clerk User ID is required"),
      ],
    }),
    defineField({
      name: "createdAt",
      title: "Joined",
      type: "datetime",
      group: "details",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "storeName",
      title: "Store Name",
      type: "string",
      group: "store",
      validation: (rule) => [
        rule.required().error("Store name is required"),
      ],
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "store",
      options: { source: "storeName", maxLength: 96 },
      validation: (rule) => [
        rule.required().error("Slug is required for store URL"),
      ],
    }),
    defineField({
      name: "storeDescription",
      title: "Description",
      type: "text",
      group: "store",
      rows: 4,
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      group: "store",
      options: { hotspot: true },
    }),
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      group: "store",
    }),
    defineField({
      name: "contactPhone",
      title: "Contact Phone",
      type: "string",
      group: "store",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      group: "store",
      fields: [
        defineField({ name: "facebook", type: "url", title: "Facebook" }),
        defineField({ name: "telegram", type: "string", title: "Telegram" }),
        defineField({ name: "instagram", type: "url", title: "Instagram" }),
      ],
    }),
    defineField({
      name: "stripeAccountId",
      title: "Stripe Account ID",
      type: "string",
      group: "payment",
      readOnly: true,
    }),
    defineField({
      name: "bakongAccountName",
      title: "Bakong Account Name",
      type: "string",
      group: "payment",
    }),
    defineField({
      name: "bakongQrImageUrl",
      title: "Bakong QR Image URL",
      type: "url",
      group: "payment",
      description: "Legacy — platform now handles QR generation",
      validation: (rule) => [rule.uri({ scheme: ["http", "https"] })],
    }),
    defineField({
      name: "telegramChatId",
      title: "Telegram Chat ID",
      type: "string",
      group: "payment",
      readOnly: true,
      description: "Linked via Telegram bot for order notifications",
    }),
  ],
  preview: {
    select: {
      storeName: "storeName",
      name: "name",
      email: "email",
      media: "logo",
      approvalStatus: "approvalStatus",
    },
    prepare({ storeName, name, email, media, approvalStatus }) {
      const labels: Record<string, string> = {
        approved: "Approved",
        rejected: "Rejected",
        pending: "Pending",
      };
      const label = labels[approvalStatus ?? "pending"] ?? "Pending";
      return {
        title: storeName ?? "Unnamed Store",
        subtitle: [label, name, email].filter(Boolean).join(" \u00b7 "),
        media,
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
      title: "Store Name A\u2013Z",
      name: "storeNameAsc",
      by: [{ field: "storeName", direction: "asc" }],
    },
  ],
});
