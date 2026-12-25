"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Save, Settings2, UploadCloud } from "lucide-react";

const fields = [
  { key: "developer", label: "Developer profile", placeholder: '{"fullName":"Abdelrahman Sameh","role":"Full-Stack Developer"}' },
  { key: "hero", label: "Hero content", placeholder: '{"tagline":"...","exploring":"AI Integration · SaaS Architecture"}' },
  { key: "about", label: "About & approach", placeholder: '{"bio":"...","journey":[]}' },
  { key: "services", label: "Services", placeholder: "[]" },
  { key: "projects", label: "Projects", placeholder: "[]" },
  { key: "stack", label: "Technology stack", placeholder: "[]" },
];

const imageSlots = [
  { key: "heroPortrait", label: "Hero portrait", src: "/images/abdelrahman-hero.jpg" },
  { key: "profilePortrait", label: "Profile portrait", src: "/images/abdelrahman-profile.jpg" },
  { key: "studioImage", label: "About studio image", src: "/images/impact-studio.jpg" },
  { key: "contactBanner", label: "Contact banner", src: "/images/contact-banner.jpg" },
];

export function AdminPanel() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [images, setImages] = useState<Record<string, string>>(() => Object.fromEntries(imageSlots.map((image) => [image.key, image.src])));
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/content").then((response) => response.ok ? response.json() : null).then((payload) => {
      const saved = payload?.settings?.find((item: { key?: string }) => item.key === "images")?.value;
      if (saved && typeof saved === "object") setImages((current) => ({ ...current, ...(saved as Record<string, string>) }));
    }).catch(() => undefined);
  }, []);

  async function save(key: string, explicitValue?: unknown) {
    setMessage("");
    let value = explicitValue;
    if (value === undefined) {
      try { value = JSON.parse(values[key] || "{}"); } catch { setMessage(`Invalid JSON in ${key}.`); return; }
    }
    const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value }) });
    setMessage(response.ok ? `${key} saved.` : ((await response.json().catch(() => null))?.error ?? "Save failed."));
  }

  async function uploadImage(key: string, file?: File) {
    if (!file) return;
    setMessage("Uploading image…");
    const presign = await fetch("/api/upload", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filename: file.name, contentType: file.type }) });
    const result = await presign.json().catch(() => null);
    if (!presign.ok || !result?.uploadUrl) { setMessage(result?.error ?? "Image upload failed."); return; }
    const uploaded = await fetch(result.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
    if (!uploaded.ok || !result.publicUrl) { setMessage("Upload succeeded, but R2_PUBLIC_URL is not configured."); return; }
    const nextImages = { ...images, [key]: result.publicUrl };
    setImages(nextImages);
    await save("images", nextImages);
  }

  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); router.push("/admin/login"); }

  return (
    <main className="min-h-screen bg-[#ECEEEA] text-[#0D1F16]">
      <header className="border-b border-[#063B22]/10 bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] text-[#00944B]">Private area</p><h1 className="mt-1 font-display text-2xl font-bold">Portfolio Admin</h1></div><button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-[#063B22]/15 px-4 py-2 text-xs font-bold hover:bg-[#063B22] hover:text-white"><LogOut className="h-3.5 w-3.5" /> Log out</button></div></header>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="rounded-2xl bg-[#063B22] p-5 text-white"><div className="flex items-center gap-3"><Settings2 className="text-[#62EB2D]" /><div><h2 className="font-display text-xl font-bold">Content controls</h2><p className="mt-1 text-sm text-[#C6DAD0]">Edit text, projects, services, stack, and images. Supabase must be configured for persistence.</p></div></div></div>
        {message && <p className="mt-5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#00944B]">{message}</p>}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {fields.map((field) => <section key={field.key} className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><h3 className="font-display text-lg font-bold">{field.label}</h3><span className="font-mono text-[10px] uppercase tracking-wider text-[#7A8981]">{field.key}</span></div><textarea value={values[field.key] ?? ""} onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))} placeholder={field.placeholder} className="mt-4 min-h-36 w-full rounded-xl border border-[#063B22]/10 bg-[#F7F9F7] p-3 font-mono text-xs outline-none focus:border-[#00B25A]" /><button onClick={() => save(field.key)} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#063B22] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B5332]"><Save className="h-3.5 w-3.5" /> Save section</button></section>)}
          <section className="rounded-2xl bg-white p-5 shadow-sm md:col-span-2"><div className="flex items-center justify-between"><div><h3 className="font-display text-lg font-bold">Image manager</h3><p className="mt-1 text-sm text-[#4E5D55]">Upload a replacement through Cloudflare R2 or paste a public image URL.</p></div><UploadCloud className="text-[#00944B]" /></div><div className="mt-5 grid gap-4 sm:grid-cols-2">{imageSlots.map((image) => <div key={image.key} className="rounded-xl border border-[#063B22]/10 p-3"><div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#ECEEEA]"><img src={images[image.key] || image.src} alt={image.label} className="h-full w-full object-cover" /></div><p className="mt-3 text-sm font-bold">{image.label}</p><input value={images[image.key] || ""} onChange={(event) => setImages((current) => ({ ...current, [image.key]: event.target.value }))} className="mt-2 w-full rounded-lg border border-[#063B22]/10 px-3 py-2 font-mono text-[11px]" /><label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#E6EFE9] px-3 py-2 text-xs font-bold text-[#063B22]"><UploadCloud className="h-3.5 w-3.5" /> Upload<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="hidden" onChange={(event) => uploadImage(image.key, event.target.files?.[0])} /></label></div>)}</div><button onClick={() => save("images", images)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#063B22] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B5332]"><Save className="h-3.5 w-3.5" /> Save image URLs</button></section>
        </div>
      </div>
    </main>
  );
}
