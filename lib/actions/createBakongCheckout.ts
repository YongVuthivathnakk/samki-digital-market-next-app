"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { client, writeClient } from "@/sanity/lib/client";
import { PRODUCTS_BY_IDS_QUERY } from "@/lib/sanity/queries/products";
import { generatePlatformKHQR } from "@/lib/bakong/generate-khqr";
import { notifySellerNewOrder } from "@/lib/telegram/notify";

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: string;
}

interface BakongCheckoutResult {
  success: boolean;
  orderGroupId?: string;
  khqrString?: string;
  expiresAt?: string;
  grandTotal?: number;
  error?: string;
}

function generateOrderNumber() {
  return `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

function generateGroupId() {
  return `GRP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

const PLATFORM_FEE_PERCENT = Number(process.env.PLATFORM_FEE_PERCENT ?? "5");

/**
 * Creates one order per seller for unified Bakong KHQR checkout.
 * Groups cart items by seller, validates stock/prices,
 * creates separate order docs linked by orderGroupId,
 * and generates a single KHQR QR for the grand total.
 */
export async function createBakongCheckout(
  items: CartItem[],
  address?: ShippingAddress,
): Promise<BakongCheckoutResult> {
  try {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return { success: false, error: "Please sign in to checkout" };
    }

    if (!items || items.length === 0) {
      return { success: false, error: "Your cart is empty" };
    }

    // Fetch current product data to validate prices/stock
    const productIds = items.map((item) => item.productId);
    const products = await client.fetch(PRODUCTS_BY_IDS_QUERY, {
      ids: productIds,
    });

    // Validate each item
    const validationErrors: string[] = [];
    const validatedItems: {
      product: (typeof products)[number];
      quantity: number;
    }[] = [];

    for (const item of items) {
      const product = products.find(
        (p: { _id: string }) => p._id === item.productId,
      );

      if (!product) {
        validationErrors.push(`Product "${item.name}" is no longer available`);
        continue;
      }

      if ((product.stock ?? 0) === 0) {
        validationErrors.push(`"${product.name}" is out of stock`);
        continue;
      }

      if (item.quantity > (product.stock ?? 0)) {
        validationErrors.push(
          `Only ${product.stock} of "${product.name}" available`,
        );
        continue;
      }

      if (!product.seller?._id) {
        validationErrors.push(
          `"${product.name}" has no seller assigned`,
        );
        continue;
      }

      validatedItems.push({ product, quantity: item.quantity });
    }

    if (validationErrors.length > 0) {
      return { success: false, error: validationErrors.join(". ") };
    }

    // Group items by seller
    const sellerGroups = new Map<
      string,
      { sellerId: string; items: typeof validatedItems }
    >();

    for (const item of validatedItems) {
      const sellerId = item.product.seller!._id;
      const group = sellerGroups.get(sellerId);
      if (group) {
        group.items.push(item);
      } else {
        sellerGroups.set(sellerId, { sellerId, items: [item] });
      }
    }

    const userEmail = user.emailAddresses[0]?.emailAddress ?? "";
    const orderGroupId = generateGroupId();

    // Create one order per seller with platform fee calculation
    const transaction = writeClient.transaction();
    let grandTotal = 0;

    for (const [, group] of sellerGroups) {
      const orderItems = group.items.map(({ product, quantity }, index) => ({
        _key: `item-${index}`,
        product: {
          _type: "reference" as const,
          _ref: product._id,
        },
        quantity,
        priceAtPurchase: Number(product.price ?? 0),
      }));

      const total = orderItems.reduce(
        (sum, item) => sum + item.priceAtPurchase * item.quantity,
        0,
      );

      const platformFee = Math.round(total * PLATFORM_FEE_PERCENT) / 100;
      const sellerPayoutAmount = total - platformFee;
      grandTotal += total;

      transaction.create({
        _type: "order",
        orderNumber: generateOrderNumber(),
        orderGroupId,
        clerkUserId: userId,
        email: userEmail,
        seller: {
          _type: "reference",
          _ref: group.sellerId,
        },
        items: orderItems,
        total,
        platformFee,
        sellerPayoutAmount,
        status: "pending_payment",
        paymentMethod: "bakong_khqr",
        createdAt: new Date().toISOString(),
        ...(address && {
          address: {
            name: address.name,
            line1: address.line1,
            line2: address.line2 || undefined,
            city: address.city,
            postcode: address.postcode,
            country: address.country,
          },
        }),
      });
    }

    await transaction.commit();

    // Notify sellers via Telegram
    for (const [, group] of sellerGroups) {
      const sellerDoc = await client.fetch(
        `*[_type == "seller" && _id == $id][0]{ telegramChatId }`,
        { id: group.sellerId },
      );
      if (sellerDoc?.telegramChatId) {
        const itemCount = group.items.reduce((sum, i) => sum + i.quantity, 0);
        const sellerTotal = group.items.reduce(
          (sum, i) => sum + Number(i.product.price ?? 0) * i.quantity,
          0,
        );
        notifySellerNewOrder(sellerDoc.telegramChatId, orderGroupId, sellerTotal, itemCount).catch(() => {});
      }
    }

    // Generate a single KHQR QR code for the grand total
    const { khqrString, expiresAt } = generatePlatformKHQR(
      grandTotal,
      orderGroupId,
    );

    return { success: true, orderGroupId, khqrString, expiresAt, grandTotal };
  } catch (error) {
    console.error("Bakong checkout error:", error);
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  }
}
