import { PackageIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { SKIN_TYPES_SANITY_LIST, CONCERNS_SANITY_LIST } from "@/lib/constants/filters";

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",
  icon: PackageIcon,
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "media", title: "Media" },
    { name: "inventory", title: "Inventory" },
  ],
  fields: [
    defineField({
      name: "name",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Product name is required")],
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "details",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) => [
        rule.required().error("Slug is required for URL generation"),
      ],
    }),
    defineField({
      name: "description",
      type: "text",
      group: "details",
      rows: 4,
      description: "Product description",
    }),
    defineField({
      name: "price",
      type: "number",
      group: "details",
      description: "Price in USD (e.g., 29.99)",
      validation: (rule) => [
        rule.required().error("Price is required"),
        rule.positive().error("Price must be a positive number"),
      ],
    }),
    defineField({
      name: "seller",
      type: "reference",
      to: [{ type: "seller" }],
      group: "details",
      description: "The seller who owns this product",
      validation: (rule) => [rule.required().error("Seller is required")],
    }),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      group: "details",
      validation: (rule) => [rule.required().error("Category is required")],
    }),
    defineField({
      name: "skinType",
      type: "string",
      group: "details",
      options: {
        list: SKIN_TYPES_SANITY_LIST,
        layout: "radio",
      },
    }),
    defineField({
      name: "concern",
      type: "string",
      group: "details",
      options: {
        list: CONCERNS_SANITY_LIST,
        layout: "radio",
      },
    }),
    defineField({
      name: "volume",
      type: "string",
      group: "details",
      description: 'e.g., "50ml", "100ml", "200ml"',
    }),
    defineField({
      name: "ingredients",
      type: "text",
      group: "details",
      rows: 3,
      description: "Key ingredients list",
    }),
    defineField({
      name: "images",
      type: "array",
      group: "media",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
      validation: (rule) => [
        rule.min(1).error("At least one image is required"),
      ],
    }),
    defineField({
      name: "stock",
      type: "number",
      group: "inventory",
      initialValue: 0,
      description: "Number of items in stock",
      validation: (rule) => [
        rule.min(0).error("Stock cannot be negative"),
        rule.integer().error("Stock must be a whole number"),
      ],
    }),
    defineField({
      name: "featured",
      type: "boolean",
      group: "inventory",
      initialValue: false,
      description: "Show on homepage and promotions",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category.title",
      media: "images.0",
      price: "price",
      seller: "seller.storeName",
    },
    prepare({ title, subtitle, media, price, seller }) {
      return {
        title,
        subtitle: `${seller ? seller + " • " : ""}${subtitle ? subtitle + " • " : ""}$${price ?? 0}`,
        media,
      };
    },
  },
});
