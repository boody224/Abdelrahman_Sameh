import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { ADMIN_COOKIE, isValidAdminSession } from "@/lib/admin-auth";

async function authorized() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(ADMIN_COOKIE)?.value);
}

export async function GET() {
  if (!(await authorized())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = createSupabaseAdminClient();
  if (!supabase) return NextResponse.json({ error: "Configure Supabase to enable content storage." }, { status: 503 });
  const { data, error } = await supabase.from("site_settings").select("key, value").order("key");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ settings: data ?? [] });
}

export async function PUT(request: Request) {
  if (!(await authorized())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { key?: string; value?: unknown } | null;
  if (!body?.key || body.value === undefined || !/^[a-z0-9_-]{2,80}$/.test(body.key)) {
    return NextResponse.json({ error: "A valid key and value are required." }, { status: 400 });
  }
  const supabase = createSupabaseAdminClient();
  if (!supabase) return NextResponse.json({ error: "Configure Supabase to enable content storage." }, { status: 503 });
  const { error } = await supabase.from("site_settings").upsert({ key: body.key, value: body.value, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
