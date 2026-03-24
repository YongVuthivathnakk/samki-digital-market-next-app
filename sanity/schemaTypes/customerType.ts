import { UserIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const customerType = defineType({
  name: "customer",
  title: "Customer",
  type: "document",
  icon: UserIcon,
  groups: [
    { name: "details", title: "Profile", default: true },
    { name: "stripe", title: "Stripe" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      group: "details",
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
      name: "stripeCustomerId",
      title: "Stripe Customer ID",
      type: "string",
      group: "stripe",
      readOnly: true,
      validation: (rule) => [
        rule.required().error("Stripe customer ID is required"),
      ],
    }),
  ],
  preview: {
    select: {
      name: "name",
      email: "email",
    },
    prepare({ name, email }) {
      return {
        title: name ?? email ?? "Unknown Customer",
        subtitle: name ? email ?? "" : "",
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
      title: "Name A\u2013Z",
      name: "nameAsc",
      by: [{ field: "name", direction: "asc" }],
    },
  ],
});
