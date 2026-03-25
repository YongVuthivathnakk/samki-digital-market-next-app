import { NextResponse } from "next/server";
import { writeClient, client } from "@/sanity/lib/client";

const TELEGRAM_API = "https://api.telegram.org";

function getBotToken(): string | null {
  return process.env.TELEGRAM_BOT_TOKEN ?? null;
}

async function sendMessage(chatId: string | number, text: string) {
  const token = getBotToken();
  if (!token) return;

  await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
}

/**
 * Handles incoming Telegram webhook updates.
 * Supports /start <sellerSlug> to link a Telegram chat to a seller account.
 */
export async function POST(request: Request) {
  const token = getBotToken();
  if (!token) {
    return NextResponse.json({ error: "Bot not configured" }, { status: 500 });
  }

  // Verify webhook secret if configured
  const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (webhookSecret) {
    const headerSecret = request.headers.get("x-telegram-bot-api-secret-token");
    if (headerSecret !== webhookSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const body = await request.json();
  const message = body?.message;

  if (!message?.text || !message.chat?.id) {
    return NextResponse.json({ ok: true });
  }

  const chatId = String(message.chat.id);
  const text = message.text.trim();

  // Handle /start command with seller slug
  const startMatch = text.match(/^\/start\s+(.+)$/);
  if (startMatch) {
    const sellerSlug = startMatch[1].trim();

    // Find seller by slug
    const seller = await client.fetch(
      `*[_type == "seller" && slug.current == $slug][0]{ _id, name }`,
      { slug: sellerSlug },
    );

    if (!seller) {
      await sendMessage(chatId, "❌ Seller not found. Please check the link and try again.");
      return NextResponse.json({ ok: true });
    }

    // Link Telegram chat to seller
    await writeClient
      .patch(seller._id)
      .set({ telegramChatId: chatId })
      .commit();

    await sendMessage(
      chatId,
      `✅ <b>Linked successfully!</b>\n\nYou will now receive notifications for <b>${seller.name}</b>.\n\nYou'll be notified about:\n• New orders\n• Payment submissions\n• Payment verifications\n• Payout releases`,
    );

    return NextResponse.json({ ok: true });
  }

  // Handle /start without argument
  if (text === "/start") {
    await sendMessage(
      chatId,
      "👋 <b>Welcome to Samki Digital Market!</b>\n\nTo link your seller account, use the link from your Seller Dashboard → Store Profile → Telegram Notifications.",
    );
    return NextResponse.json({ ok: true });
  }

  // Handle /status
  if (text === "/status") {
    const seller = await client.fetch(
      `*[_type == "seller" && telegramChatId == $chatId][0]{ name }`,
      { chatId },
    );

    if (seller) {
      await sendMessage(chatId, `✅ Connected as <b>${seller.name}</b>`);
    } else {
      await sendMessage(chatId, "❌ No seller account linked to this chat.");
    }

    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: true });
}
