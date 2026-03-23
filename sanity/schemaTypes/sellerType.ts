import { UsersIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const sellerType = defineType({
  name: "seller",
  title: "Seller",
  type: "document",
  icon: UsersIcon,
  groups: [
    { name: "details", title: "Seller Details", default: true },
    { name: "store", title: "Store Info" },
    { name: "payment", title: "Payment" },
  ],
  fields: [
    defineField({
      name: "name",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Name is required")],
    }),
    defineField({
      name: "email",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Email is required")],
    }),
    defineField({
      name: "clerkUserId",
      type: "string",
      group: "details",
      description: "Clerk user ID for authentication",
      validation: (rule) => [
        rule.required().error("Clerk User ID is required"),
      ],
    }),
    defineField({
      name: "storeName",
      type: "string",
      group: "store",
      validation: (rule) => [
        rule.required().error("Store name is required"),
      ],
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "store",
      options: {
        source: "storeName",
        maxLength: 96,
      },
      validation: (rule) => [
        rule.required().error("Slug is required for store URL"),
      ],
    }),
    defineField({
      name: "storeDescription",
      type: "text",
      group: "store",
      rows: 4,
      description: "Brief description of your store",
    }),
    defineField({
      name: "logo",
      type: "image",
      group: "store",
      options: { hotspot: true },
      description: "Store logo",
    }),
    defineField({
      name: "stripeAccountId",
      type: "string",
      group: "payment",
      readOnly: true,
      description: "Stripe Connect account ID for payouts",
    }),
    defineField({
      name: "bakongAccountName",
      type: "string",
      group: "payment",
      description: "Display name or account identifier used for Bakong transfers",
    }),
    defineField({
      name: "bakongQrImageUrl",
      type: "url",
      group: "payment",
      description: "Public QR image URL used for buyer payments",
      validation: (rule) => [rule.uri({ scheme: ["http", "https"] })],
    }),
    defineField({
      name: "isApproved",
      type: "boolean",
      group: "details",
      initialValue: false,
      description: "Has this seller been approved by the admin?",
    }),
    defineField({
      name: "createdAt",
      type: "datetime",
      group: "details",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "storeName",
      subtitle: "email",
      media: "logo",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title ?? "Unnamed Store",
        subtitle: subtitle ?? "",
        media,
      };
    },
  },
});
