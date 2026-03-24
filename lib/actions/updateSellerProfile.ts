"use server";

import { auth } from "@clerk/nextjs/server";
import { client, writeClient } from "@/sanity/lib/client";

interface UpdateSellerProfileData {
  storeName: string;
  storeDescription?: string;
  contactEmail?: string;
  contactPhone?: string;
  socialLinks?: {
    facebook?: string;
    telegram?: string;
    instagram?: string;
  };
  bakongAccountName?: string;
  bakongQrImageUrl?: string;
}

export async function updateSellerProfile(data: UpdateSellerProfileData) {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Not authenticated" };
  }

  // Find the seller doc for the current user
  const seller = await client.fetch(
    `*[_type == "seller" && clerkUserId == $clerkUserId][0]{ _id }`,
    { clerkUserId: userId },
  );

  if (!seller) {
    return { success: false, error: "Seller not found" };
  }

  if (!data.storeName?.trim()) {
    return { success: false, error: "Store name is required" };
  }

  const slug = data.storeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  await writeClient
    .patch(seller._id)
    .set({
      storeName: data.storeName.trim(),
      storeDescription: data.storeDescription?.trim() || "",
      slug: { _type: "slug", current: slug },
      contactEmail: data.contactEmail?.trim() || "",
      contactPhone: data.contactPhone?.trim() || "",
      socialLinks: {
        facebook: data.socialLinks?.facebook?.trim() || "",
        telegram: data.socialLinks?.telegram?.trim() || "",
        instagram: data.socialLinks?.instagram?.trim() || "",
      },
      bakongAccountName: data.bakongAccountName?.trim() || "",
      bakongQrImageUrl: data.bakongQrImageUrl?.trim() || "",
    })
    .commit();

  return { success: true };
}
