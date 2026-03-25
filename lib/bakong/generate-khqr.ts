/* eslint-disable @typescript-eslint/no-require-imports */

interface KHQRResponse {
  status: { code: number; errorCode: number | null; message: string | null };
  data: { qr: string } | null;
}

// bakong-khqr exports classes/values but @types/bakong-khqr declares them as
// interfaces, so we use require() to get the runtime values.
const {
  BakongKHQR,
  khqrData,
  IndividualInfo,
  MerchantInfo,
} = require("bakong-khqr") as {
  BakongKHQR: {
    new (): {
      generateIndividual(info: unknown): KHQRResponse;
      generateMerchant(info: unknown): KHQRResponse;
    };
    verify(qr: string): { isValid: boolean };
    decode(qr: string): KHQRResponse;
  };
  khqrData: { currency: { usd: number; khr: number } };
  IndividualInfo: new (
    bakongAccountID: string,
    merchantName: string,
    merchantCity: string,
    optional?: Record<string, unknown>,
  ) => unknown;
  MerchantInfo: new (
    bakongAccountID: string,
    merchantName: string,
    merchantCity: string,
    merchantID: string,
    acquiringBank: string,
    optional?: Record<string, unknown>,
  ) => unknown;
};

interface KHQRResult {
  khqrString: string;
  expiresAt: string;
}

const QR_EXPIRY_MINUTES = 30;

/**
 * Generate a KHQR string for platform payment.
 * Uses IndividualInfo by default (no NBC merchant registration needed).
 * If PLATFORM_MERCHANT_ID is set, uses MerchantInfo instead.
 */
export function generatePlatformKHQR(
  amountUSD: number,
  billNumber: string,
): KHQRResult {
  const accountId = process.env.PLATFORM_BAKONG_ACCOUNT_ID;
  if (!accountId) {
    throw new Error("PLATFORM_BAKONG_ACCOUNT_ID is not configured");
  }

  const displayName =
    process.env.PLATFORM_BAKONG_NAME ?? "Samki Digital Market";
  const city = process.env.PLATFORM_BAKONG_CITY ?? "Phnom Penh";
  const merchantId = process.env.PLATFORM_MERCHANT_ID;
  const acquiringBank = process.env.PLATFORM_ACQUIRING_BANK;

  const expirationTimestamp = Date.now() + QR_EXPIRY_MINUTES * 60 * 1000;

  const optionalData = {
    currency: khqrData.currency.usd,
    amount: amountUSD,
    billNumber,
    storeLabel: displayName,
    terminalLabel: "Online",
    expirationTimestamp,
  };

  const khqr = new BakongKHQR();
  let response: KHQRResponse;

  if (merchantId && acquiringBank) {
    const merchantInfo = new MerchantInfo(
      accountId,
      displayName,
      city,
      merchantId,
      acquiringBank,
      optionalData,
    );
    response = khqr.generateMerchant(merchantInfo);
  } else {
    const individualInfo = new IndividualInfo(
      accountId,
      displayName,
      city,
      optionalData,
    );
    response = khqr.generateIndividual(individualInfo);
  }

  if (!response.data?.qr) {
    throw new Error(
      `KHQR generation failed: ${response.status.message ?? "Unknown error"}`,
    );
  }

  return {
    khqrString: response.data.qr,
    expiresAt: new Date(expirationTimestamp).toISOString(),
  };
}

/**
 * Verify a KHQR string is valid.
 */
export function verifyKHQR(khqrString: string): boolean {
  return BakongKHQR.verify(khqrString).isValid;
}
