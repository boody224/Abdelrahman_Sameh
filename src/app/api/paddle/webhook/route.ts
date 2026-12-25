import { NextResponse } from "next/server";
import { verifyPaddleWebhookSignature } from "@/lib/paddle/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { captureSentryException } from "@/lib/sentry";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("paddle-signature");

    if (!process.env.PADDLE_WEBHOOK_SECRET) {
      return NextResponse.json(
        {
          ok: false,
          error: "PADDLE_WEBHOOK_SECRET is not configured in environment.",
        },
        { status: 503 }
      );
    }

    const valid = verifyPaddleWebhookSignature({
      rawBody,
      signatureHeader: signature,
    });

    if (!valid) {
      return NextResponse.json(
        { ok: false, error: "Invalid Paddle webhook signature." },
        { status: 401 }
      );
    }

    const event = JSON.parse(rawBody) as {
      event_type?: string;
      data?: {
        id?: string;
        status?: string;
        currency_code?: string;
        customer_id?: string;
        details?: { totals?: { total?: string } };
      };
    };

    const supabase = createSupabaseAdminClient();
    if (supabase && event.data?.id) {
      const amount = Number(event.data.details?.totals?.total ?? 0);
      await supabase.from("paddle_orders").upsert(
        {
          transaction_id: event.data.id,
          service_id: event.event_type ?? "paddle.event",
          amount_cents: Number.isFinite(amount) ? amount : 0,
          currency: event.data.currency_code ?? "USD",
          status: event.data.status ?? "received",
          raw_event: event,
        },
        { onConflict: "transaction_id" }
      );
    }

    return NextResponse.json({ ok: true, received: event.event_type ?? "unknown" });
  } catch (error) {
    captureSentryException(error, { route: "/api/paddle/webhook" });
    return NextResponse.json(
      { ok: false, error: "Webhook processing failed." },
      { status: 500 }
    );
  }
}
