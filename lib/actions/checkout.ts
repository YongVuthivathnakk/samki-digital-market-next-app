"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { client, writeClient } from "@/sanity/lib/client";
import { PRODUCTS_BY_IDS_QUERY } from "@/lib/sanity/queries/products";
import { notifySellerNewOrder } from "@/lib/telegram/notify";

// Types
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

interface CheckoutResult {
  success: boolean;
  url?: string;
  error?: string;
}

function generateOrderNumber() {
  return `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

/**
 * Creates a pending order for manual Bakong transfer
 * Validates stock and prices against Sanity before creating order
 */
export async function createCheckoutSession(
  items: CartItem[],
  address?: ShippingAddress,
): Promise<CheckoutResult> {
  try {
    // 1. Verify user is authenticated
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return { success: false, error: "Please sign in to checkout" };
    }

    // 2. Validate cart is not empty
    if (!items || items.length === 0) {
      return { success: false, error: "Your cart is empty" };
    }

    // 3. Fetch current product data from Sanity to validate prices/stock
    const productIds = items.map((item) => item.productId);
    const products = await client.fetch(PRODUCTS_BY_IDS_QUERY, {
      ids: productIds,
    });

    // 4. Validate each item
    const validationErrors: string[] = [];
    const validatedItems: {
      product: (typeof products)[number];
      quantity: number;
    }[] = [];

    for (const item of items) {
      const product = products.find(
        (p: { _id: string }) => p._id === item.productId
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
          `Only ${product.stock} of "${product.name}" available`
        );
        continue;
      }

      validatedItems.push({ product, quantity: item.quantity });
    }

    if (validationErrors.length > 0) {
      return { success: false, error: validationErrors.join(". ") };
    }

    const sellerIds = Array.from(
      new Set(validatedItems.map((item) => item.product.seller?._id).filter(Boolean))
    );

    if (sellerIds.length !== 1) {
      return {
        success: false,
        error:
          "Your cart contains products from multiple sellers. Please checkout one seller at a time.",
      };
    }

    const seller = validatedItems[0].product.seller;

    if (!seller?._id) {
      return {
        success: false,
        error: "Seller payment details are missing for one or more products.",
      };
    }

    // 5. Build order details
    const userEmail = user.emailAddresses[0]?.emailAddress ?? "";
    const orderItems = validatedItems.map(({ product, quantity }, index) => ({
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

    const order = await writeClient.create({
      _type: "order",
      orderNumber: generateOrderNumber(),
      clerkUserId: userId,
      email: userEmail,
      seller: {
        _type: "reference",
        _ref: seller._id,
      },
      items: orderItems,
      total,
      status: "pending_payment",
      paymentMethod: "bakong_manual",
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

    // Notify seller via Telegram
    if (seller.telegramChatId) {
      const itemCount = orderItems.reduce((sum, i) => sum + i.quantity, 0);
      notifySellerNewOrder(seller.telegramChatId, order.orderNumber, total, itemCount).catch(() => {});
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
      "http://localhost:3000";

    return {
      success: true,
      url: `${baseUrl}/checkout/success?order_id=${order._id}`,
    };
  } catch (error) {
    console.error("Checkout error:", error);
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  }
}

/**
 * Retrieves a pending order by ID (for success page)
 */
export async function getCheckoutSession(sessionId: string) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Not authenticated" };
    }

    const order = await client.fetch(
      `*[_type == "order" && _id == $orderId][0]{
        _id,
        orderNumber,
        clerkUserId,
        email,
        total,
        status,
        paymentMethod,
        seller->{
          _id,
          storeName,
          bakongAccountName,
          bakongQrImageUrl
        },
        items[]{
          quantity,
          priceAtPurchase,
          "name": product->name
        }
      }`,
      { orderId: sessionId }
    );

    if (!order || order.clerkUserId !== userId) {
      return { success: false, error: "Session not found" };
    }

    return {
      success: true,
      session: {
        id: order._id,
        orderNumber: order.orderNumber,
        customerEmail: order.email,
        amountTotal: order.total,
        paymentStatus: order.status,
        paymentMethod: order.paymentMethod,
        seller: order.seller,
        lineItems: (order.items ?? []).map(
          (item: { name?: string; quantity?: number; priceAtPurchase?: number }) => ({
            name: item.name,
            quantity: item.quantity,
            amount: (item.priceAtPurchase ?? 0) * (item.quantity ?? 1),
          }),
        ),
      },
    };
  } catch (error) {
    console.error("Get session error:", error);
    return { success: false, error: "Could not retrieve order details" };
  }
}
