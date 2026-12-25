"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, X, CheckCircle2, AlertCircle } from "lucide-react";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import {
  isFirebaseConfigured,
  signInWithFirebaseGoogle,
} from "@/lib/firebase/client";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSignedIn?: (user: { name: string; email: string; provider: string }) => void;
}

export function AuthModal({ open, onClose, onSignedIn }: AuthModalProps) {
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "error" | "success";
    text: string;
  }>({ type: "idle", text: "" });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const supabaseReady = isSupabaseConfigured();
  const firebaseReady = isFirebaseConfigured();

  const handleSupabaseGoogle = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatus({
        type: "error",
        text: "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable live Supabase Google OAuth.",
      });
      return;
    }

    setStatus({ type: "loading", text: "Redirecting to Google via Supabase..." });
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });
    if (error) {
      setStatus({ type: "error", text: error.message });
    }
  };

  const handleFirebaseGoogle = async () => {
    if (!firebaseReady) {
      setStatus({
        type: "error",
        text: "Add NEXT_PUBLIC_FIREBASE_* keys to .env.local to enable live Firebase Google Sign-In.",
      });
      return;
    }

    setStatus({ type: "loading", text: "Opening Firebase Google popup..." });
    try {
      const cred = await signInWithFirebaseGoogle();
      onSignedIn?.({
        name: cred.user.displayName || "Client",
        email: cred.user.email || "",
        provider: "Firebase Google Auth",
      });
      setStatus({
        type: "success",
        text: `Signed in as ${cred.user.displayName || cred.user.email}`,
      });
      setTimeout(onClose, 800);
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Google Sign-In cancelled.",
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#042415]/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Client portal Google sign in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#063B22]/12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-br from-[#0B5332] to-[#042415] p-6 text-white flex items-start justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#62EB2D]">
              <ShieldCheck className="h-3 w-3" /> Client Portal
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">
              Sign in with Google
            </h2>
            <p className="mt-1 text-xs text-[#C6DAD0]">
              Access project proposals, Cloudflare R2 uploads, and Paddle invoices.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="rounded-xl p-1.5 text-white/70 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          <button
            type="button"
            onClick={handleSupabaseGoogle}
            className="flex w-full items-center justify-between rounded-2xl border border-[#063B22]/15 bg-[#F3F7F4] px-4 py-3.5 text-sm font-semibold text-[#0D1F16] hover:bg-[#DCE8E0] transition cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <GoogleGlyph />
              Continue with Supabase OAuth
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                supabaseReady
                  ? "bg-[#62EB2D]/30 text-[#063B22]"
                  : "bg-[#DCE8E0] text-[#4E5D55]"
              }`}
            >
              {supabaseReady ? "Live" : "Env Ready"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleFirebaseGoogle}
            className="flex w-full items-center justify-between rounded-2xl border border-[#063B22]/15 bg-white px-4 py-3.5 text-sm font-semibold text-[#0D1F16] hover:bg-[#F3F7F4] transition cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <GoogleGlyph />
              Continue with Firebase Auth
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                firebaseReady
                  ? "bg-[#62EB2D]/30 text-[#063B22]"
                  : "bg-[#DCE8E0] text-[#4E5D55]"
              }`}
            >
              {firebaseReady ? "Live" : "Env Ready"}
            </span>
          </button>

          {status.type !== "idle" && (
            <div
              className={`mt-3 flex items-start gap-2 rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                status.type === "error"
                  ? "bg-amber-50 text-amber-900 border border-amber-200"
                  : status.type === "success"
                  ? "bg-[#E6EFE9] text-[#063B22] border border-[#00B25A]/30"
                  : "bg-[#F3F7F4] text-[#4E5D55]"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#00B25A]" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <p className="pt-2 text-center text-[11px] text-[#7A8981]">
            Protected by Google Auth 2.0 &amp; PKCE session callbacks (`/api/auth/callback`).
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
