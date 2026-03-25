const TELEGRAM_API = "https://api.telegram.org";

function getBotToken(): string | null {
  return process.env.TELEGRAM_BOT_TOKEN ?? null;
}

async function sendMessage(chatId: string, text: string): Promise<boolean> {
  const token = getBotToken();
  if (!token || !chatId) return false;

  try {
    const res = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function notifySellerNewOrder(
  chatId: string,
  orderNumber: string,
  total: number,
  itemCount: number,
): Promise<boolean> {
  return sendMessage(
    chatId,
    `🛒 <b>New Order!</b>\n\nOrder: <code>${orderNumber}</code>\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}\n\nA customer has placed a new order. Payment proof will follow.`,
  );
}

export async function notifySellerPaymentSubmitted(
  chatId: string,
  orderGroupId: string,
  total: number,
): Promise<boolean> {
  return sendMessage(
    chatId,
    `💳 <b>Payment Proof Submitted</b>\n\nGroup: <code>${orderGroupId}</code>\nAmount: $${total.toFixed(2)}\n\nPlease review the payment proof in your seller dashboard.`,
  );
}

export async function notifySellerPaymentVerified(
  chatId: string,
  orderGroupId: string,
  netAmount: number,
): Promise<boolean> {
  return sendMessage(
    chatId,
    `✅ <b>Payment Verified</b>\n\nGroup: <code>${orderGroupId}</code>\nYour payout: $${netAmount.toFixed(2)}\n\nFunds are held and will be released after delivery confirmation.`,
  );
}

export async function notifySellerPayoutReleased(
  chatId: string,
  netAmount: number,
  orderGroupId: string,
): Promise<boolean> {
  return sendMessage(
    chatId,
    `💰 <b>Payout Released!</b>\n\nGroup: <code>${orderGroupId}</code>\nAmount: $${netAmount.toFixed(2)}\n\nFunds have been released to your account.`,
  );
}
