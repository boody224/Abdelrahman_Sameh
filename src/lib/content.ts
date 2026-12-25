import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { ProjectItem } from "@/data/portfolio";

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

export async function getProjectOverrides(): Promise<ProjectItem[]> {
  const supabase = createSupabaseAdminClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "projects")
    .maybeSingle();
  return Array.isArray(data?.value) ? (data.value as ProjectItem[]) : [];
}
