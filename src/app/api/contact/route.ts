import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { sendPortfolioInquiryEmail } from "@/lib/resend/client";
import { sendViaGmail, isGmailConfigured } from "@/lib/gmail/client";
import { captureSentryException } from "@/lib/sentry";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject (3+ characters).")
    .max(140),
  projectType: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .optional()
    .default("Full-Stack Web Project"),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (10+ characters).")
    .max(3000),
  // Honeypot field — real users leave this empty
  website: z.string().optional().default(""),
  // Client timestamp guard against instant bot submissions
  elapsedMs: z.number().optional(),
});

// Lightweight in-memory rate limit & duplicate guard per runtime instance
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

function getClientIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error: parsed.error.issues[0]?.message || "Invalid form submission.",
        },
        { status: 400 }
      );
    }

    const { fullName, email, subject, projectType, message, website, elapsedMs } =
      parsed.data;

    // 1. Spam protection: honeypot or instant submit
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, code: "SPAM_DETECTED", error: "Submission rejected." },
        { status: 400 }
      );
    }

    if (typeof elapsedMs === "number" && elapsedMs < 1500) {
      return NextResponse.json(
        {
          ok: false,
          code: "TOO_FAST",
          error: "Please take a moment to review your message before sending.",
        },
        { status: 429 }
      );
    }

    // 2. Per-IP rate limiting
    const now = Date.now();
    const ip = getClientIp(request);
    const recentHits = (ipHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
    if (recentHits.length >= RATE_LIMIT_MAX) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error: "Too many messages sent recently. Please wait a few minutes or email me directly.",
        },
        { status: 429 }
      );
    }

    // 3. Duplicate submission prevention (same email + subject + message within 5 min)
    const fingerprint = crypto
      .createHash("sha256")
      .update(`${email.toLowerCase()}|${subject.toLowerCase()}|${message}`)
      .digest("hex");
    const lastSent = recentFingerprints.get(fingerprint);
    if (lastSent && now - lastSent < 5 * 60 * 1000) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_SUBMISSION",
          error: "This exact message was already submitted. Please avoid duplicate sends.",
        },
        { status: 409 }
      );
    }

    const messageId = crypto.randomUUID();
    let storedInSupabase = false;
    let deliveredProvider: string | null = null;
    let emailError: string | null = null;

    // 4. Persist to Supabase if configured (best effort alongside real email delivery)
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase.from("contact_messages").insert({
        id: messageId,
        full_name: fullName,
        email,
        project_type: `${projectType} — ${subject}`,
        message,
        source: "portfolio-web",
      });
      if (error) {
        captureSentryException(error, { route: "/api/contact", step: "supabase" });
      } else {
        storedInSupabase = true;
      }
    }

    // 5. Real email delivery: Gmail API OAuth2 / Gmail SMTP -> Resend fallback
    if (isGmailConfigured()) {
      try {
        const gmailRes = await sendViaGmail({
          fullName,
          email,
          subject,
          projectType,
          message,
          messageId,
        });
        if (gmailRes) {
          deliveredProvider = gmailRes.provider;
        }
      } catch (err) {
        emailError =
          err instanceof Error ? err.message : "Gmail delivery failed.";
        captureSentryException(err, { route: "/api/contact", step: "gmail" });
      }
    }

    if (!deliveredProvider && process.env.RESEND_API_KEY) {
      try {
        const resendRes = await sendPortfolioInquiryEmail({
          fullName,
          email,
          projectType: `${projectType} — ${subject}`,
          message,
          messageId,
        });
        if (resendRes.sent) {
          deliveredProvider = "resend";
        }
      } catch (err) {
        emailError =
          err instanceof Error ? err.message : "Email delivery failed.";
        captureSentryException(err, { route: "/api/contact", step: "resend" });
      }
    }

    // NEVER pretend the message was sent if no backend mail provider succeeded
    if (!deliveredProvider) {
      if (emailError) {
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            error:
              "Your message could not be delivered right now. Please try again or reach out directly via Gmail or WhatsApp.",
            storedInSupabase,
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Gmail backend credentials are not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD (or Gmail OAuth2 keys) in .env.local to deliver directly to samehboody2@gmail.com.",
          storedInSupabase,
        },
        { status: 503 }
      );
    }

    recentHits.push(now);
    ipHits.set(ip, recentHits);
    recentFingerprints.set(fingerprint, now);

    return NextResponse.json({
      ok: true,
      messageId,
      delivery: {
        provider: deliveredProvider,
        storedInSupabase,
      },
      summary:
        "Message delivered straight to Abdelrahman's Gmail inbox. Expect a reply soon!",
    });
  } catch (error) {
    captureSentryException(error, { route: "/api/contact" });
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        error: "Could not process your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
