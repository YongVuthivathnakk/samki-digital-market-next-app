import { NextResponse } from "next/server";
import { releaseExpiredPayouts } from "@/lib/actions/order-payment";

/**
 * Cron endpoint to auto-release held payouts.
 * Protect with a secret header in production (e.g., Vercel Cron).
 */
export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await releaseExpiredPayouts();

  return NextResponse.json({
    ok: true,
    released: result.released,
    errors: result.errors,
    timestamp: new Date().toISOString(),
  });
}
