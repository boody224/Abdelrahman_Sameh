import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createR2PresignedUpload, isR2Configured } from "@/lib/r2/client";
import { captureSentryException } from "@/lib/sentry";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidAdminSession } from "@/lib/admin-auth";

const uploadRequestSchema = z.object({
  filename: z.string().trim().min(1).max(160),
  contentType: z
    .string()
    .trim()
    .regex(/^(image\/(jpeg|png|webp|avif|gif)|application\/pdf)$/, {
      message: "Only images and PDFs are permitted.",
    }),
});

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    if (!isValidAdminSession(cookieStore.get(ADMIN_COOKIE)?.value)) {
      return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
    }
    const body = await request.json();
    const parsed = uploadRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid file request." },
        { status: 400 }
      );
    }

    if (!isR2Configured()) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Cloudflare R2 credentials are not set yet. Configure R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, and R2_BUCKET_NAME in .env.local.",
        },
        { status: 503 }
      );
    }

    const safeName = parsed.data.filename.replace(/[^a-zA-Z0-9._-]/g, "-");
    const key = `portfolio/${Date.now()}-${crypto.randomBytes(4).toString("hex")}-${safeName}`;

    const result = await createR2PresignedUpload({
      key,
      contentType: parsed.data.contentType,
      expiresIn: 300,
    });

    return NextResponse.json({
      ok: true,
      configured: true,
      ...result,
    });
  } catch (error) {
    captureSentryException(error, { route: "/api/upload" });
    return NextResponse.json(
      { ok: false, error: "Unable to create Cloudflare R2 upload URL." },
      { status: 500 }
    );
  }
}
