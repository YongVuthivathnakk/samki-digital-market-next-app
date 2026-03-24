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
    { name: "attributes", title: "Attributes" },
    { name: "media", title: "Media" },
    { name: "inventory", title: "Inventory" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Product name is required")],
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "details",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => [
        rule.required().error("Slug is required for URL generation"),
      ],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      group: "details",
      rows: 4,
    }),
    defineField({
      name: "price",
      title: "Price (USD)",
      type: "number",
      group: "details",
      description: "e.g. 29.99",
      validation: (rule) => [
        rule.required().error("Price is required"),
        rule.positive().error("Price must be a positive number"),
      ],
    }),
    defineField({
      name: "seller",
      title: "Seller",
      type: "reference",
      to: [{ type: "seller" }],
      group: "details",
      validation: (rule) => [rule.required().error("Seller is required")],
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "details",
      validation: (rule) => [rule.required().error("Category is required")],
    }),
    defineField({
      name: "skinType",
      title: "Skin Type",
      type: "string",
      group: "attributes",
      options: { list: SKIN_TYPES_SANITY_LIST, layout: "radio" },
    }),
    defineField({
      name: "concern",
      title: "Concern",
      type: "string",
      group: "attributes",
      options: { list: CONCERNS_SANITY_LIST, layout: "radio" },
    }),
    defineField({
      name: "volume",
      title: "Volume",
      type: "string",
      group: "attributes",
      description: 'e.g. "50ml", "100ml", "200ml"',
    }),
    defineField({
      name: "ingredients",
      title: "Key Ingredients",
      type: "text",
      group: "attributes",
      rows: 3,
    }),
    defineField({
      name: "images",
      title: "Product Images",
      type: "array",
      group: "media",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (rule) => [
        rule.min(1).error("At least one image is required"),
      ],
    }),
    defineField({
      name: "stock",
      title: "Stock Quantity",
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
      title: "Featured Product",
      type: "boolean",
      group: "inventory",
      initialValue: false,
      description: "Show on homepage and promotions",
    }),
  ],
  preview: {
    select: {
      title: "name",
      category: "category.title",
      media: "images.0",
      price: "price",
      seller: "seller.storeName",
      stock: "stock",
    },
    prepare({ title, category, media, price, seller, stock }) {
      const stockLabel =
        stock === 0 ? "Out of stock" : stock < 10 ? `${stock} left` : "";
      return {
        title: title ?? "Untitled Product",
        subtitle: [seller, category, `$${(price ?? 0).toFixed(2)}`, stockLabel]
          .filter(Boolean)
          .join(" \u00b7 "),
        media,
      };
    },
  },
  orderings: [
    {
      title: "Name A\u2013Z",
      name: "nameAsc",
      by: [{ field: "name", direction: "asc" }],
    },
    {
      title: "Price (Low \u2192 High)",
      name: "priceAsc",
      by: [{ field: "price", direction: "asc" }],
    },
    {
      title: "Stock (Low \u2192 High)",
      name: "stockAsc",
      by: [{ field: "stock", direction: "asc" }],
    },
  ],
});
