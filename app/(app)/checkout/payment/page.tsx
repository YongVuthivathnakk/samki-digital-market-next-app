import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { client } from "@/sanity/lib/client";
import { generatePlatformKHQR } from "@/lib/bakong/generate-khqr";
import { PaymentPageClient } from "./PaymentPageClient";

interface PaymentPageProps {
  searchParams: Promise<{ group?: string }>;
}

export default async function PaymentPage({ searchParams }: PaymentPageProps) {
  const { group } = await searchParams;

  if (!group) redirect("/checkout");

  const { userId } = await auth();
  if (!userId) redirect("/checkout");

  const orders = await client.fetch(
    `*[
      _type == "order"
      && orderGroupId == $orderGroupId
      && clerkUserId == $clerkUserId
    ] | order(createdAt desc) {
      _id,
      orderNumber,
      orderGroupId,
      total,
      status,
      items[]{
        _key,
        quantity,
        priceAtPurchase,
        product->{
          _id,
          name,
          "slug": slug.current,
          "image": images[0]{
            asset->{
              _id,
              url
            }
          }
        }
      },
      seller->{
        _id,
        storeName,
        "slug": slug.current,
        bakongAccountName,
        "logo": logo{
          asset->{
            _id,
            url
          }
        }
      },
      paymentMethod,
      paymentProofImageUrl,
      paymentReference,
      paymentSubmittedAt,
      createdAt
    }`,
    { orderGroupId: group, clerkUserId: userId },
  );

  if (!orders || orders.length === 0) redirect("/checkout");

  const grandTotal = orders.reduce(
    (sum: number, o: { total: number | null }) => sum + (o.total ?? 0),
    0,
  );

  // Generate KHQR for pending orders
  const isPending = orders.some(
    (o: { status: string | null }) =>
      o.status === "pending_payment" || o.status === "payment_submitted",
  );

  let khqrString: string | null = null;
  let expiresAt: string | null = null;

  if (isPending) {
    try {
      const khqr = generatePlatformKHQR(grandTotal, group);
      khqrString = khqr.khqrString;
      expiresAt = khqr.expiresAt;
    } catch {
      // KHQR generation failed — page will show fallback
    }
  }

  return (
    <PaymentPageClient
      orders={orders}
      orderGroupId={group}
      grandTotal={grandTotal}
      initialKhqrString={khqrString}
      initialExpiresAt={expiresAt}
    />
  );
}
