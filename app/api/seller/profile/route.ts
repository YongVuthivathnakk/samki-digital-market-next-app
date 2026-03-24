import { getSellerProfile } from "@/lib/actions/seller";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const seller = await getSellerProfile();

    if (!seller) {
      return NextResponse.json({ isSeller: false, isApproved: false, seller: null });
    }

    return NextResponse.json({
      isSeller: true,
      isApproved: seller.approvalStatus === "approved",
      seller,
    });
  } catch (error) {
    console.error("[seller/profile] Failed to fetch seller profile:", error);
    return NextResponse.json(
      { isSeller: false, isApproved: false, seller: null, error: "Failed to fetch seller profile" },
      { status: 500 }
    );
  }
}
