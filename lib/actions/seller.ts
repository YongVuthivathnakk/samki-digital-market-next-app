"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { client, writeClient } from "@/sanity/lib/client";

const SELLER_BY_CLERK_ID_QUERY = `*[_type == "seller" && clerkUserId == $clerkUserId][0]{
  _id,
  name,
  email,
  clerkUserId,
  storeName,
  "slug": slug.current,
  storeDescription,
  "logo": logo.asset->url,
  stripeAccountId,
  bakongAccountName,
  bakongQrImageUrl,
  approvalStatus,
  createdAt
}`;

export interface SellerProfile {
  _id: string;
  name: string;
  email: string;
  clerkUserId: string;
  storeName: string;
  slug: string;
  storeDescription: string | null;
  logo: string | null;
  stripeAccountId: string | null;
  bakongAccountName: string | null;
  bakongQrImageUrl: string | null;
  approvalStatus: string;
  createdAt: string;
}

export async function getSellerProfile(): Promise<SellerProfile | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const seller = await client.fetch(SELLER_BY_CLERK_ID_QUERY, {
    clerkUserId: userId,
  });

  return seller ?? null;
}

export async function registerAsSeller(formData: {
  storeName: string;
  storeDescription?: string;
  bakongAccountName?: string;
  bakongQrImageUrl?: string;
}) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return { success: false, error: "Not authenticated" };
  }

  // Check if already a seller
  const existing = await client.fetch(SELLER_BY_CLERK_ID_QUERY, {
    clerkUserId: userId,
  });

  if (existing) {
    return { success: false, error: "You are already registered as a seller" };
  }

  const email = user.emailAddresses[0]?.emailAddress ?? "";
  const name = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || email;

  const slug = formData.storeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const doc = {
    _type: "seller",
    name,
    email,
    clerkUserId: userId,
    storeName: formData.storeName,
    slug: { _type: "slug", current: slug },
    storeDescription: formData.storeDescription ?? "",
    bakongAccountName: formData.bakongAccountName ?? "",
    bakongQrImageUrl: formData.bakongQrImageUrl ?? "",
    approvalStatus: "pending",
    createdAt: new Date().toISOString(),
  };

  const result = await writeClient.create(doc);

  return { success: true, sellerId: result._id };
}
