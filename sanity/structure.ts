import type { StructureResolver } from "sanity/structure";
import {
  PackageIcon,
  BasketIcon,
  UsersIcon,
  UserIcon,
  TagIcon,
  StarIcon,
  WarningOutlineIcon,
  ClockIcon,
  CheckmarkCircleIcon,
  TrolleyIcon,
  CloseCircleIcon,
  CreditCardIcon,
  DocumentsIcon,
  ArchiveIcon,
  TransferIcon,
  ThListIcon,
} from "@sanity/icons";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Samki Digital Market")
    .items([
      // ── Catalog ──
      S.listItem()
        .title("Products")
        .icon(PackageIcon)
        .child(
          S.list()
            .title("Products")
            .items([
              S.listItem()
                .title("All Products")
                .icon(DocumentsIcon)
                .child(S.documentTypeList("product").title("All Products")),
              S.divider(),
              S.listItem()
                .title("Featured")
                .icon(StarIcon)
                .child(
                  S.documentList()
                    .title("Featured Products")
                    .filter('_type == "product" && featured == true'),
                ),
              S.listItem()
                .title("Low Stock")
                .icon(WarningOutlineIcon)
                .child(
                  S.documentList()
                    .title("Low Stock (< 10)")
                    .filter('_type == "product" && stock < 10 && stock > 0')
                    .defaultOrdering([{ field: "stock", direction: "asc" }]),
                ),
              S.listItem()
                .title("Out of Stock")
                .icon(CloseCircleIcon)
                .child(
                  S.documentList()
                    .title("Out of Stock")
                    .filter('_type == "product" && stock == 0'),
                ),
            ]),
        ),

      S.listItem()
        .title("Categories")
        .icon(TagIcon)
        .child(S.documentTypeList("category").title("Categories")),

      S.divider(),

      // ── Orders ──
      S.listItem()
        .title("Orders")
        .icon(BasketIcon)
        .child(
          S.list()
            .title("Orders")
            .items([
              S.listItem()
                .title("All Orders")
                .icon(DocumentsIcon)
                .child(
                  S.documentTypeList("order")
                    .title("All Orders")
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.divider(),
              S.listItem()
                .title("Pending Payment")
                .icon(ClockIcon)
                .child(
                  S.documentList()
                    .title("Pending Payment")
                    .filter('_type == "order" && status == "pending_payment"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Needs Review")
                .icon(CreditCardIcon)
                .child(
                  S.documentList()
                    .title("Payment Submitted — Needs Review")
                    .filter(
                      '_type == "order" && status == "payment_submitted"',
                    )
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Paid")
                .icon(CheckmarkCircleIcon)
                .child(
                  S.documentList()
                    .title("Paid Orders")
                    .filter('_type == "order" && status == "paid"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Shipped")
                .icon(TrolleyIcon)
                .child(
                  S.documentList()
                    .title("Shipped Orders")
                    .filter('_type == "order" && status == "shipped"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Delivered")
                .icon(ArchiveIcon)
                .child(
                  S.documentList()
                    .title("Delivered Orders")
                    .filter('_type == "order" && status == "delivered"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Delivery Confirmed")
                .icon(CheckmarkCircleIcon)
                .child(
                  S.documentList()
                    .title("Delivery Confirmed")
                    .filter('_type == "order" && status == "delivery_confirmed"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Payout Released")
                .icon(TransferIcon)
                .child(
                  S.documentList()
                    .title("Payout Released")
                    .filter('_type == "order" && status == "payout_released"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Cancelled")
                .icon(CloseCircleIcon)
                .child(
                  S.documentList()
                    .title("Cancelled Orders")
                    .filter('_type == "order" && status == "cancelled"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
            ]),
        ),

      // ── Payouts ──
      S.listItem()
        .title("Payouts")
        .icon(CreditCardIcon)
        .child(
          S.list()
            .title("Payouts")
            .items([
              S.listItem()
                .title("All Payouts")
                .icon(DocumentsIcon)
                .child(
                  S.documentTypeList("payout")
                    .title("All Payouts")
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.divider(),
              S.listItem()
                .title("Held")
                .icon(ClockIcon)
                .child(
                  S.documentList()
                    .title("Held Payouts")
                    .filter('_type == "payout" && status == "held"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
              S.listItem()
                .title("Released")
                .icon(CheckmarkCircleIcon)
                .child(
                  S.documentList()
                    .title("Released Payouts")
                    .filter('_type == "payout" && status == "released"')
                    .defaultOrdering([
                      { field: "createdAt", direction: "desc" },
                    ]),
                ),
            ]),
        ),

      S.divider(),

      // ── People ──
      S.listItem()
        .title("Sellers")
        .icon(UsersIcon)
        .child(
          S.list()
            .title("Sellers")
            .items([
              S.listItem()
                .title("All Sellers")
                .icon(DocumentsIcon)
                .child(S.documentTypeList("seller").title("All Sellers")),
              S.divider(),
              S.listItem()
                .title("Approved")
                .icon(CheckmarkCircleIcon)
                .child(
                  S.documentList()
                    .title("Approved Sellers")
                    .filter('_type == "seller" && approvalStatus == "approved"'),
                ),
              S.listItem()
                .title("Pending Approval")
                .icon(ClockIcon)
                .child(
                  S.documentList()
                    .title("Pending Approval")
                    .filter(
                      '_type == "seller" && (approvalStatus == "pending" || !defined(approvalStatus))',
                    ),
                ),
              S.listItem()
                .title("Rejected")
                .icon(CloseCircleIcon)
                .child(
                  S.documentList()
                    .title("Rejected Sellers")
                    .filter('_type == "seller" && approvalStatus == "rejected"'),
                ),
            ]),
        ),

      S.listItem()
        .title("Customers")
        .icon(UserIcon)
        .child(S.documentTypeList("customer").title("Customers")),
    ]);
