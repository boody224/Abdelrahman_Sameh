import { NextResponse } from "next/server";
import { PROJECTS, SERVICES, STACK_TOOLS } from "@/data/portfolio";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "").trim().toLowerCase();

  const matches = (text: string) =>
    !query || text.toLowerCase().includes(query);

  const projects = PROJECTS.filter(
    (p) =>
      matches(p.title) ||
      matches(p.subtitle) ||
      matches(p.category) ||
      matches(p.summary) ||
      p.stack.some(matches)
  ).map((p) => ({
    id: p.id,
    type: "Project" as const,
    title: p.title,
    subtitle: `${p.category} · ${p.year}`,
    href: `#work`,
    slug: p.slug,
  }));

  const services = SERVICES.filter(
    (s) =>
      matches(s.title) ||
      matches(s.tagline) ||
      s.features.some(matches) ||
      s.tools.some(matches)
  ).map((s) => ({
    id: s.id,
    type: "Service" as const,
    title: s.title,
    subtitle: `$${s.price.toLocaleString()} · ${s.delivery}`,
    href: `#services`,
  }));

  const tools = STACK_TOOLS.filter(
    (t) =>
      matches(t.name) ||
      matches(t.layer) ||
      matches(t.role) ||
      matches(t.usedFor)
  ).map((t) => ({
    id: t.id,
    type: "Stack" as const,
    title: t.name,
    subtitle: `${t.layer} · ${t.role}`,
    href: `#stack`,
  }));

  return NextResponse.json({
    query,
    total: projects.length + services.length + tools.length,
    results: [...projects, ...services, ...tools].slice(0, 18),
  });
}
