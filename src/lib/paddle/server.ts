import crypto from "crypto";

export function isPaddleServerConfigured() {
  return Boolean(process.env.PADDLE_WEBHOOK_SECRET);
}

export function verifyPaddleWebhookSignature(options: {
  rawBody: string;
  signatureHeader: string | null;
  secret?: string;
}): boolean {
  const secret = options.secret || process.env.PADDLE_WEBHOOK_SECRET;
  if (!secret || !options.signatureHeader) return false;

  const parts = Object.fromEntries(
    options.signatureHeader.split(";").map((part) => {
      const [key, value] = part.split("=");
      return [key?.trim(), value?.trim()];
    })
  );

  const timestamp = parts.ts;
  const h1 = parts.h1;
  if (!timestamp || !h1) return false;

  const signedPayload = `${timestamp}:${options.rawBody}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(signedPayload, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  const actualBuf = Buffer.from(h1, "hex");

  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
