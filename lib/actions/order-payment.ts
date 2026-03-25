"use server";

import { auth } from "@clerk/nextjs/server";
import { client, writeClient } from "@/sanity/lib/client";
import {
  notifySellerPaymentVerified,
  notifySellerPayoutReleased,
} from "@/lib/telegram/notify";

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

export async function submitGroupPaymentProof(input: {
  orderGroupId: string;
  orderIds: string[];
  paymentReference: string;
  paymentProofImageUrl: string;
}): Promise<PaymentActionResult> {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Please sign in first." };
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

    // Verify all orders belong to this user and are pending
    const orders = await client.fetch(
      `*[_type == "order" && orderGroupId == $groupId && clerkUserId == $userId]{
        _id, status
      }`,
      { groupId: input.orderGroupId, userId },
    );

    if (!orders || orders.length === 0) {
      return { success: false, error: "No orders found for this group." };
    }

    const nonPendingOrders = orders.filter(
      (o: { status: string }) =>
        !["pending_payment", "payment_submitted"].includes(o.status),
    );
    if (nonPendingOrders.length > 0) {
      return {
        success: false,
        error: "Some orders are no longer pending payment.",
      };
    }

    // Update all orders in a transaction
    const tx = writeClient.transaction();
    const now = new Date().toISOString();

    for (const order of orders) {
      tx.patch(order._id, (patch) =>
        patch
          .set({
            paymentReference,
            paymentProofImageUrl,
            paymentSubmittedAt: now,
            status: "payment_submitted",
          })
          .unset(["paymentVerifiedAt", "paymentVerificationNote"]),
      );
    }

    await tx.commit();

    return { success: true };
  } catch (error) {
    console.error("submitGroupPaymentProof error:", error);
    return {
      success: false,
      error: "Failed to submit payment proof. Please try again.",
    };
  }
}

/**
 * Admin/seller verifies a group payment — approves or rejects ALL orders
 * in a group at once, and creates payout records on approval.
 */
export async function adminVerifyGroupPayment(input: {
  orderGroupId: string;
  decision: "approve" | "reject";
  note?: string;
}): Promise<PaymentActionResult> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Please sign in first." };
    }

    // Check user is a seller
    const seller = await client.fetch(
      `*[_type == "seller" && clerkUserId == $clerkUserId][0]{ _id }`,
      { clerkUserId: userId },
    );
    if (!seller?._id) {
      return { success: false, error: "Seller account not found." };
    }

    // Fetch orders in this group owned by this seller
    const orders = await client.fetch(
      `*[_type == "order" && orderGroupId == $groupId && status == "payment_submitted"]{
        _id, total, platformFee, sellerPayoutAmount, status,
        "isOwnedBySeller": count(items[product._ref in *[_type=="product" && seller._ref==$sellerId]._id]) > 0
      }`,
      { groupId: input.orderGroupId, sellerId: seller._id },
    );

    const sellerOrders = orders?.filter(
      (o: { isOwnedBySeller: boolean }) => o.isOwnedBySeller,
    );

    if (!sellerOrders || sellerOrders.length === 0) {
      return { success: false, error: "No reviewable orders found." };
    }

    const note = input.note?.trim() ?? "";
    const now = new Date().toISOString();
    const tx = writeClient.transaction();

    if (input.decision === "approve") {
      const holdDays = Number(process.env.PAYOUT_HOLD_DAYS) || 3;
      const holdUntil = new Date(
        Date.now() + holdDays * 24 * 60 * 60 * 1000,
      ).toISOString();

      let totalAmount = 0;
      let totalFee = 0;
      let totalNet = 0;

      for (const order of sellerOrders) {
        tx.patch(order._id, (patch) =>
          patch.set({
            status: "paid",
            paymentVerifiedAt: now,
            paymentVerificationNote: note,
          }),
        );
        totalAmount += order.total ?? 0;
        totalFee += order.platformFee ?? 0;
        totalNet += order.sellerPayoutAmount ?? order.total ?? 0;
      }

      // Create payout record
      tx.create({
        _type: "payout",
        seller: { _type: "reference", _ref: seller._id },
        orderGroupId: input.orderGroupId,
        orders: sellerOrders.map((o: { _id: string }) => ({
          _type: "reference",
          _ref: o._id,
          _key: o._id,
        })),
        amount: totalAmount,
        platformFee: totalFee,
        netAmount: totalNet,
        status: "held",
        holdUntil,
        createdAt: now,
      });

      await tx.commit();

      // Notify seller via Telegram
      const sellerDoc = await client.fetch(
        `*[_type == "seller" && _id == $id][0]{ telegramChatId }`,
        { id: seller._id },
      );
      if (sellerDoc?.telegramChatId) {
        notifySellerPaymentVerified(
          sellerDoc.telegramChatId,
          input.orderGroupId,
          totalNet,
        ).catch(() => {});
      }

      return { success: true };
    }

    // Reject — set back to pending
    for (const order of sellerOrders) {
      tx.patch(order._id, (patch) =>
        patch
          .set({
            status: "pending_payment",
            paymentVerificationNote: note,
          })
          .unset(["paymentVerifiedAt"]),
      );
    }

    await tx.commit();
    return { success: true };
  } catch (error) {
    console.error("adminVerifyGroupPayment error:", error);
    return {
      success: false,
      error: "Failed to verify payment. Please try again.",
    };
  }
}

/**
 * Customer confirms delivery — starts payout release countdown.
 */
export async function confirmDelivery(input: {
  orderId: string;
}): Promise<PaymentActionResult> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Please sign in first." };
    }

    const order = await client.fetch(
      `*[_type == "order" && _id == $orderId && clerkUserId == $userId][0]{
        _id, status, orderGroupId
      }`,
      { orderId: input.orderId, userId },
    );

    if (!order) {
      return { success: false, error: "Order not found." };
    }

    if (order.status !== "delivered") {
      return {
        success: false,
        error: "Order must be in delivered status to confirm.",
      };
    }

    await writeClient
      .patch(input.orderId)
      .set({
        status: "delivery_confirmed",
        deliveryConfirmedAt: new Date().toISOString(),
        deliveryConfirmedBy: "customer",
      })
      .commit();

    return { success: true };
  } catch (error) {
    console.error("confirmDelivery error:", error);
    return {
      success: false,
      error: "Failed to confirm delivery. Please try again.",
    };
  }
}

/**
 * Release held payouts whose hold period has expired.
 * Called by cron endpoint.
 */
export async function releaseExpiredPayouts(): Promise<{
  released: number;
  errors: number;
}> {
  const now = new Date().toISOString();

  const payouts = await client.fetch(
    `*[_type == "payout" && status == "held" && holdUntil <= $now]{
      _id,
      orders[]->{ _id, status }
    }`,
    { now },
  );

  let released = 0;
  let errors = 0;

  for (const payout of payouts ?? []) {
    try {
      // Check all orders are delivery_confirmed or delivered
      const allConfirmed = payout.orders?.every(
        (o: { status: string }) =>
          o.status === "delivery_confirmed" || o.status === "payout_released",
      );

      if (!allConfirmed) continue;

      const tx = writeClient.transaction();

      tx.patch(payout._id, (patch) =>
        patch.set({
          status: "released",
          releasedAt: now,
        }),
      );

      for (const order of payout.orders ?? []) {
        if (order.status !== "payout_released") {
          tx.patch(order._id, (patch) =>
            patch.set({ status: "payout_released" }),
          );
        }
      }

      await tx.commit();
      released++;

      // Notify seller via Telegram
      const payoutData = await client.fetch(
        `*[_type == "payout" && _id == $id][0]{
          netAmount, orderGroupId,
          seller->{ telegramChatId }
        }`,
        { id: payout._id },
      );
      if (payoutData?.seller?.telegramChatId) {
        notifySellerPayoutReleased(
          payoutData.seller.telegramChatId,
          payoutData.netAmount ?? 0,
          payoutData.orderGroupId ?? "",
        ).catch(() => {});
      }
    } catch {
      errors++;
    }
  }

  return { released, errors };
}
