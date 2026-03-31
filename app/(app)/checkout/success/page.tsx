import { redirect } from "next/navigation";
import { SuccessClient } from "./SuccessClient";
import { StripeSuccessClient } from "./StripeSuccessClient";
import { getCheckoutSession } from "@/lib/actions/checkout";

export const metadata = {
  title: "Order Confirmed | Samki Digital Market",
  description: "Your order has been placed successfully",
};

interface SuccessPageProps {
  searchParams: Promise<{ order_id?: string; stripe_session_id?: string }>;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;

  // Stripe card payment flow
  if (params.stripe_session_id) {
    return <StripeSuccessClient sessionId={params.stripe_session_id} />;
  }

  // Bakong payment flow
  const orderId = params.order_id;

  if (!orderId) {
    redirect("/");
  }

  const result = await getCheckoutSession(orderId);

  if (!result.success || !result.session) {
    redirect("/");
  }

  return <SuccessClient session={result.session} />;
}
