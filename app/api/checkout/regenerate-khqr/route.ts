import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";
import { generatePlatformKHQR } from "@/lib/bakong/generate-khqr";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 },
      );
    }

    const { orderGroupId } = await req.json();
    if (!orderGroupId || typeof orderGroupId !== "string") {
      return NextResponse.json(
        { error: "Missing orderGroupId" },
        { status: 400 },
      );
    }

    // Verify user owns these orders and they're still pending
    const orders = await client.fetch(
      `*[
        _type == "order"
        && orderGroupId == $orderGroupId
        && clerkUserId == $userId
      ]{ _id, total, status }`,
      { orderGroupId, userId },
    );

    if (!orders || orders.length === 0) {
      return NextResponse.json(
        { error: "Orders not found" },
        { status: 404 },
      );
    }

    const hasPendingOrders = orders.some(
      (o: { status: string }) =>
        o.status === "pending_payment" || o.status === "payment_submitted",
    );

    if (!hasPendingOrders) {
      return NextResponse.json(
        { error: "These orders are no longer awaiting payment" },
        { status: 400 },
      );
    }

    const grandTotal = orders.reduce(
      (sum: number, o: { total: number | null }) => sum + (o.total ?? 0),
      0,
    );

    const { khqrString, expiresAt } = generatePlatformKHQR(
      grandTotal,
      orderGroupId,
    );

    return NextResponse.json({ khqrString, expiresAt, grandTotal });
  } catch (error) {
    console.error("Regenerate KHQR error:", error);
    return NextResponse.json(
      { error: "Failed to regenerate QR code" },
      { status: 500 },
    );
  }
}
