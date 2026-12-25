"use client";

import { useEffect } from "react";
import { captureSentryException } from "@/lib/sentry";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    captureSentryException(error, { digest: error.digest, boundary: "global-error" });
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#ECEEEA] text-[#0D1F16] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-white p-8 shadow-xl border border-[#063B22]/10 text-center space-y-4">
          <p className="inline-flex rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#063B22]">
            Sentry Error Boundary
          </p>
          <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
          <p className="text-sm text-[#4E5D55]">
            An unexpected error occurred and has been prepared for Sentry monitoring.
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-xl bg-[#063B22] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B5332] transition cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
