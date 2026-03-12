import { getSellerProfile } from "@/lib/actions/seller";
import { NextResponse } from "next/server";

export async function GET() {
  const seller = await getSellerProfile();

  if (!seller) {
    return NextResponse.json({ isSeller: false, isApproved: false, seller: null });
  }

  return NextResponse.json({
    isSeller: true,
    isApproved: seller.isApproved,
    seller,
  });
}
