"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LogOut, Pencil, Plus, Save, Settings2, Trash2, UploadCloud } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const fields = [
  { key: "developer", label: "Developer profile", placeholder: '{"fullName":"Abdelrahman Sameh","role":"Full-Stack Developer"}' },
  { key: "hero", label: "Hero content", placeholder: '{"tagline":"...","exploring":"AI Integration · SaaS Architecture"}' },
  { key: "about", label: "About & approach", placeholder: '{"bio":"...","journey":[]}' },
  { key: "services", label: "Services", placeholder: "[]" },
  { key: "stack", label: "Technology stack", placeholder: "[]" },
];

const imageSlots = [
  { key: "heroPortrait", label: "Hero portrait", src: "/images/abdelrahman-hero.jpg" },
  { key: "profilePortrait", label: "Profile portrait", src: "/images/abdelrahman-profile.jpg" },
  { key: "studioImage", label: "About studio image", src: "/images/impact-studio.jpg" },
  { key: "contactBanner", label: "Contact banner", src: "/images/contact-banner.jpg" },
];

const categories = ["Full-Stack SaaS", "E-Commerce", "Cloud & DevOps", "SEO & Analytics"] as const;
const projectTypes = ["Personal Project", "Client Project", "Concept / Prototype"] as const;

function blankProject(): ProjectItem {
  return { id: `project-${Date.now()}`, slug: "new-project", number: "07", title: "New Project", subtitle: "", category: "Full-Stack SaaS", year: new Date().getFullYear().toString(), image: "/images/project-placeholder.jpg", summary: "", challenge: "", solution: "", metrics: [], stack: [], liveUrl: "", repoUrl: "", featured: false, projectType: "Personal Project", architecture: "", features: [], decisions: "", results: "" };
}

export function AdminPanel() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [images, setImages] = useState<Record<string, string>>(() => Object.fromEntries(imageSlots.map((image) => [image.key, image.src])));
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [draft, setDraft] = useState<ProjectItem | null>(null);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/content").then((response) => response.ok ? response.json() : null).then((payload) => {
      const settings = payload?.settings ?? [];
      const savedImages = settings.find((item: { key?: string }) => item.key === "images")?.value;
      const savedProjects = settings.find((item: { key?: string }) => item.key === "projects")?.value;
      if (savedImages && typeof savedImages === "object") setImages((current) => ({ ...current, ...(savedImages as Record<string, string>) }));
      if (Array.isArray(savedProjects) && savedProjects.length) setProjects(savedProjects as ProjectItem[]);
      for (const item of settings) if (item.key !== "images" && item.key !== "projects") setValues((current) => ({ ...current, [item.key]: JSON.stringify(item.value, null, 2) }));
    }).catch(() => undefined);
  }, []);

  async function save(key: string, explicitValue?: unknown) {
    setMessage("");
    let value = explicitValue;
    if (value === undefined) { try { value = JSON.parse(values[key] || "{}"); } catch { setMessage(`Invalid JSON in ${key}.`); return; } }
    const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value }) });
    setMessage(response.ok ? `${key} saved.` : ((await response.json().catch(() => null))?.error ?? "Save failed."));
  }

  async function saveProjects(next: ProjectItem[]) { setProjects(next); await save("projects", next); }
  function updateDraft(key: keyof ProjectItem, value: string | boolean | string[]) { setDraft((current) => current ? { ...current, [key]: value } as ProjectItem : current); }

  async function uploadImage(key: string, file?: File) {
    if (!file) return;
    setMessage("Uploading image…");
    const presign = await fetch("/api/upload", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filename: file.name, contentType: file.type }) });
    const result = await presign.json().catch(() => null);
    if (!presign.ok || !result?.uploadUrl) { setMessage(result?.error ?? "Image upload failed."); return; }
    const uploaded = await fetch(result.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
    if (!uploaded.ok || !result.publicUrl) { setMessage("Upload succeeded, but R2_PUBLIC_URL is not configured."); return; }
    const nextImages = { ...images, [key]: result.publicUrl }; setImages(nextImages); await save("images", nextImages);
  }

  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); router.push("/admin/login"); }

  return (
    <main className="min-h-screen bg-[#ECEEEA] text-[#0D1F16]">
      <header className="border-b border-[#063B22]/10 bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] text-[#00944B]">Private area</p><h1 className="mt-1 font-display text-2xl font-bold">Portfolio Admin</h1></div><button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-[#063B22]/15 px-4 py-2 text-xs font-bold hover:bg-[#063B22] hover:text-white"><LogOut className="h-3.5 w-3.5" /> Log out</button></div></header>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="rounded-2xl bg-[#063B22] p-5 text-white"><div className="flex items-center gap-3"><Settings2 className="text-[#62EB2D]" /><div><h2 className="font-display text-xl font-bold">Content controls</h2><p className="mt-1 text-sm text-[#C6DAD0]">Edit text, projects, services, stack, and images. Supabase must be configured for persistence.</p></div></div></div>
        {message && <p className="mt-5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#00944B]">{message}</p>}

        <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-display text-xl font-bold">Projects manager</h3><p className="mt-1 text-sm text-[#4E5D55]">All {projects.length} projects are listed here. Add, edit, delete, then save.</p></div><button onClick={() => setDraft(blankProject())} className="inline-flex items-center gap-2 rounded-xl bg-[#62EB2D] px-4 py-2.5 text-xs font-bold text-[#063B22]"><Plus className="h-3.5 w-3.5" /> Add project</button></div>
          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <div key={project.id} className="rounded-xl border border-[#063B22]/10 p-4"><p className="font-mono text-[10px] font-bold text-[#00944B]">{project.number} · {project.projectType ?? "Personal Project"}</p><h4 className="mt-1 font-display font-bold">{project.title}</h4><p className="mt-1 text-xs text-[#4E5D55]">{project.category} · {project.year}</p><div className="mt-3 flex gap-2"><button onClick={() => setDraft({ ...project, stack: [...project.stack], features: [...(project.features ?? [])] })} className="inline-flex items-center gap-1.5 rounded-lg bg-[#E6EFE9] px-3 py-2 text-xs font-bold text-[#063B22]"><Pencil className="h-3 w-3" /> Edit</button><button onClick={() => { if (window.confirm(`Delete ${project.title}?`)) void saveProjects(projects.filter((item) => item.id !== project.id)); }} className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700"><Trash2 className="h-3 w-3" /> Delete</button></div></div>)}</div>
          <button onClick={() => void saveProjects(projects)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#063B22] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B5332]"><Save className="h-3.5 w-3.5" /> Save all projects</button>
        </section>

        {draft && <section className="mt-5 rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><h3 className="font-display text-xl font-bold">{projects.some((item) => item.id === draft.id) ? "Edit project" : "New project"}</h3><button onClick={() => setDraft(null)} className="text-xs font-bold text-[#4E5D55]">Cancel</button></div><div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold">Title<input value={draft.title} onChange={(e) => updateDraft("title", e.target.value)} className="admin-input" /></label><label className="text-xs font-bold">Slug<input value={draft.slug} onChange={(e) => updateDraft("slug", e.target.value)} className="admin-input" /></label><label className="text-xs font-bold">Subtitle<input value={draft.subtitle} onChange={(e) => updateDraft("subtitle", e.target.value)} className="admin-input" /></label><label className="text-xs font-bold">Year<input value={draft.year} onChange={(e) => updateDraft("year", e.target.value)} className="admin-input" /></label>
          <label className="text-xs font-bold">Category<select value={draft.category} onChange={(e) => updateDraft("category", e.target.value)} className="admin-input">{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-bold">Project status<select value={draft.projectType} onChange={(e) => updateDraft("projectType", e.target.value)} className="admin-input">{projectTypes.map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-bold sm:col-span-2">Image URL<input value={draft.image} onChange={(e) => updateDraft("image", e.target.value)} className="admin-input" /></label><label className="text-xs font-bold sm:col-span-2">Summary<textarea value={draft.summary} onChange={(e) => updateDraft("summary", e.target.value)} className="admin-input min-h-20" /></label><label className="text-xs font-bold">Challenge<textarea value={draft.challenge} onChange={(e) => updateDraft("challenge", e.target.value)} className="admin-input min-h-20" /></label><label className="text-xs font-bold">Solution<textarea value={draft.solution} onChange={(e) => updateDraft("solution", e.target.value)} className="admin-input min-h-20" /></label><label className="text-xs font-bold sm:col-span-2">Stack (comma separated)<input value={draft.stack.join(", ")} onChange={(e) => updateDraft("stack", e.target.value.split(",").map((item) => item.trim()).filter(Boolean))} className="admin-input" /></label><label className="text-xs font-bold">Live URL<input value={draft.liveUrl} onChange={(e) => updateDraft("liveUrl", e.target.value)} className="admin-input" /></label><label className="text-xs font-bold">Repository URL<input value={draft.repoUrl} onChange={(e) => updateDraft("repoUrl", e.target.value)} className="admin-input" /></label><label className="text-xs font-bold sm:col-span-2">Architecture<textarea value={draft.architecture ?? ""} onChange={(e) => updateDraft("architecture", e.target.value)} className="admin-input min-h-20" /></label><label className="text-xs font-bold sm:col-span-2">Features (comma separated)<input value={(draft.features ?? []).join(", ")} onChange={(e) => updateDraft("features", e.target.value.split(",").map((item) => item.trim()).filter(Boolean))} className="admin-input" /></label><label className="text-xs font-bold">Challenges & decisions<textarea value={draft.decisions ?? ""} onChange={(e) => updateDraft("decisions", e.target.value)} className="admin-input min-h-20" /></label><label className="text-xs font-bold">Results<textarea value={draft.results ?? ""} onChange={(e) => updateDraft("results", e.target.value)} className="admin-input min-h-20" /></label><label className="flex items-center gap-2 text-xs font-bold"><input type="checkbox" checked={draft.featured} onChange={(e) => updateDraft("featured", e.target.checked)} /> Featured project</label>
        </div><button onClick={() => { if (!draft.title.trim() || !draft.slug.trim()) { setMessage("Title and slug are required."); return; } const next = projects.some((item) => item.id === draft.id) ? projects.map((item) => item.id === draft.id ? draft : item) : [...projects, draft]; void saveProjects(next); setDraft(null); }} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#063B22] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B5332]"><Save className="h-3.5 w-3.5" /> Save project</button></section>}

        <div className="mt-6 grid gap-5 md:grid-cols-2">{fields.map((field) => <section key={field.key} className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><h3 className="font-display text-lg font-bold">{field.label}</h3><span className="font-mono text-[10px] uppercase tracking-wider text-[#7A8981]">{field.key}</span></div><textarea value={values[field.key] ?? ""} onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))} placeholder={field.placeholder} className="mt-4 min-h-36 w-full rounded-xl border border-[#063B22]/10 bg-[#F7F9F7] p-3 font-mono text-xs outline-none focus:border-[#00B25A]" /><button onClick={() => save(field.key)} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#063B22] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B5332]"><Save className="h-3.5 w-3.5" /> Save section</button></section>)}</div>
        <section className="mt-5 rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><h3 className="font-display text-lg font-bold">Image manager</h3><p className="mt-1 text-sm text-[#4E5D55]">Upload a replacement through Cloudflare R2 or paste a public image URL.</p></div><UploadCloud className="text-[#00944B]" /></div><div className="mt-5 grid gap-4 sm:grid-cols-2">{imageSlots.map((image) => <div key={image.key} className="rounded-xl border border-[#063B22]/10 p-3"><div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#ECEEEA]"><Image src={images[image.key] || image.src} alt={image.label} fill unoptimized sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" /></div><p className="mt-3 text-sm font-bold">{image.label}</p><input value={images[image.key] || ""} onChange={(event) => setImages((current) => ({ ...current, [image.key]: event.target.value }))} className="mt-2 w-full rounded-lg border border-[#063B22]/10 px-3 py-2 font-mono text-[11px]" /><label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#E6EFE9] px-3 py-2 text-xs font-bold text-[#063B22]"><UploadCloud className="h-3.5 w-3.5" /> Upload<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="hidden" onChange={(event) => uploadImage(image.key, event.target.files?.[0])} /></label></div>)}</div><button onClick={() => save("images", images)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#063B22] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B5332]"><Save className="h-3.5 w-3.5" /> Save image URLs</button></section>
      </div>
      <style jsx>{`.admin-input { margin-top: .5rem; width: 100%; border-radius: .65rem; border: 1px solid rgb(6 59 34 / .1); background: #f7f9f7; padding: .65rem .75rem; font-size: .75rem; font-weight: 400; outline: none; } .admin-input:focus { border-color: #00b25a; }`}</style>
    </main>
  );
}
