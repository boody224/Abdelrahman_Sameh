"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
    if (response.ok) router.push("/admin");
    else setError((await response.json().catch(() => null))?.error ?? "Login failed.");
    setLoading(false);
  }

  return <main className="flex min-h-screen items-center justify-center bg-[#042415] px-5 text-[#0D1F16]"><form onSubmit={submit} className="w-full max-w-md rounded-[28px] bg-white p-7 shadow-2xl sm:p-9"><div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EFE9] text-[#063B22]"><LockKeyhole /></div><p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] text-[#00944B]">Private area</p><h1 className="mt-2 font-display text-3xl font-bold">Admin Dashboard</h1><p className="mt-2 text-sm text-[#4E5D55]">Sign in to manage portfolio content.</p><label className="mt-7 block text-xs font-bold uppercase tracking-wider">Username<input value={username} onChange={(event) => setUsername(event.target.value)} className="mt-2 w-full rounded-xl border border-[#063B22]/15 px-4 py-3 text-sm outline-none focus:border-[#00B25A]" autoComplete="username" required /></label><label className="mt-4 block text-xs font-bold uppercase tracking-wider">Password<input value={password} onChange={(event) => setPassword(event.target.value)} type="password" className="mt-2 w-full rounded-xl border border-[#063B22]/15 px-4 py-3 text-sm outline-none focus:border-[#00B25A]" autoComplete="current-password" required /></label>{error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}<button disabled={loading} className="mt-6 w-full rounded-xl bg-[#063B22] px-4 py-3 text-sm font-bold text-white hover:bg-[#0B5332] disabled:opacity-60">{loading ? "Signing in…" : "Sign in"}</button></form></main>;
}
