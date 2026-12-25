import { createSupabaseAdminClient } from "@/lib/supabase/server";

export type ImageOverrides = {
  heroPortrait?: string;
  profilePortrait?: string;
  studioImage?: string;
  contactBanner?: string;
};

export async function getImageOverrides(): Promise<ImageOverrides> {
  const supabase = createSupabaseAdminClient();
  if (!supabase) return {};
  const { data } = await supabase.from("site_settings").select("value").eq("key", "images").maybeSingle();
  return (data?.value as ImageOverrides | null) ?? {};
}
