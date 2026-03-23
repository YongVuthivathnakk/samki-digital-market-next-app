"use server";

import { auth } from "@clerk/nextjs/server";
import { client, writeClient } from "@/sanity/lib/client";

type PaymentActionResult = {
  success: boolean;
  error?: string;
};

function isValidHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function submitOrderPaymentProof(input: {
  orderId: string;
  paymentReference: string;
  paymentProofImageUrl: string;
}): Promise<PaymentActionResult> {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Please sign in first." };
    }

    const order = await client.fetch(
      `*[_type == "order" && _id == $orderId][0]{
        _id,
        clerkUserId,
        status
      }`,
      { orderId: input.orderId }
    );

    if (!order || order.clerkUserId !== userId) {
      return { success: false, error: "Order not found." };
    }

    if (!["pending_payment", "payment_submitted"].includes(order.status)) {
      return {
        success: false,
        error: "Payment proof can only be submitted for unpaid orders.",
      };
    }

    const paymentReference = input.paymentReference.trim();
    const paymentProofImageUrl = input.paymentProofImageUrl.trim();

    if (!paymentReference) {
      return { success: false, error: "Payment reference is required." };
    }

    if (!paymentProofImageUrl || !isValidHttpUrl(paymentProofImageUrl)) {
      return {
        success: false,
        error: "Please provide a valid payment proof image URL.",
      };
    }

    await writeClient
      .patch(input.orderId)
      .set({
        paymentReference,
        paymentProofImageUrl,
        paymentSubmittedAt: new Date().toISOString(),
        status: "payment_submitted",
      })
      .unset(["paymentVerifiedAt", "paymentVerificationNote"])
      .commit();

    return { success: true };
  } catch (error) {
    console.error("submitOrderPaymentProof error:", error);
    return {
      success: false,
      error: "Failed to submit payment proof. Please try again.",
    };
  }
}

export async function sellerReviewOrderPayment(input: {
  orderId: string;
  decision: "approve" | "reject";
  note?: string;
}): Promise<PaymentActionResult> {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Please sign in first." };
    }

    const seller = await client.fetch(
      `*[_type == "seller" && clerkUserId == $clerkUserId][0]{ _id }`,
      { clerkUserId: userId }
    );

    if (!seller?._id) {
      return { success: false, error: "Seller account not found." };
    }

    const order = await client.fetch(
      `*[_type == "order" && _id == $orderId][0]{
        _id,
        status,
        "isOwnedBySeller": count(items[product._ref in *[_type=="product" && seller._ref==$sellerId]._id]) > 0
      }`,
      { orderId: input.orderId, sellerId: seller._id }
    );

    if (!order || !order.isOwnedBySeller) {
      return { success: false, error: "You cannot review this order." };
    }

    if (order.status !== "payment_submitted") {
      return {
        success: false,
        error: "This order is not waiting for payment review.",
      };
    }

    const note = input.note?.trim() ?? "";

    if (input.decision === "approve") {
      await writeClient
        .patch(input.orderId)
        .set({
          status: "paid",
          paymentVerifiedAt: new Date().toISOString(),
          paymentVerificationNote: note,
        })
        .commit();

      return { success: true };
    }

    await writeClient
      .patch(input.orderId)
      .set({
        status: "pending_payment",
        paymentVerificationNote: note,
      })
      .unset(["paymentVerifiedAt"])
      .commit();

    return { success: true };
  } catch (error) {
    console.error("sellerReviewOrderPayment error:", error);
    return {
      success: false,
      error: "Failed to review payment. Please try again.",
    };
  }
}
