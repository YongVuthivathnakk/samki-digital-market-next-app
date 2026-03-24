import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { client } from "@/sanity/lib/client";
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
        bakongQrImageUrl,
        "logo": logo{
          asset->{
            _id,
            url
          }
        }
      },
      paymentMethod,
      paymentProofImageUrl,
      paymentSubmittedAt,
      createdAt
    }`,
    { orderGroupId: group, clerkUserId: userId },
  );

  if (!orders || orders.length === 0) redirect("/checkout");

  return <PaymentPageClient orders={orders} orderGroupId={group} />;
}
