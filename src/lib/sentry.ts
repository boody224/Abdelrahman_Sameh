/**
 * Lightweight zero-dependency Sentry reporter compatible with Next.js 16 & Edge.
 * Replace or augment with @sentry/nextjs wizard when attaching a live DSN.
 */
export function captureSentryException(
  error: unknown,
  context?: Record<string, unknown>
) {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  const message = error instanceof Error ? error.message : String(error);

  if (!dsn) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[Sentry Preview]", message, context);
    }
    return;
  }

  try {
    const parsed = new URL(dsn);
    const projectId = parsed.pathname.replace("/", "");
    const storeUrl = `${parsed.protocol}//${parsed.host}/api/${projectId}/envelope/`;

    const envelopeHeader = JSON.stringify({
      dsn,
      sent_at: new Date().toISOString(),
    });
    const itemHeader = JSON.stringify({ type: "event" });
    const eventPayload = JSON.stringify({
      level: "error",
      platform: "javascript",
      timestamp: Date.now() / 1000,
      message,
      extra: context ?? {},
      tags: { app: "abdelrahman-portfolio" },
    });

    void fetch(storeUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-sentry-envelope" },
      body: `${envelopeHeader}\n${itemHeader}\n${eventPayload}`,
    }).catch(() => {});
  } catch {
    // Never let telemetry crash the user flow
  }
}
