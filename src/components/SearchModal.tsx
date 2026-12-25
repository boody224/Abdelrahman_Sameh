"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Search, X, Layers, Briefcase, Cpu } from "lucide-react";

interface SearchResult {
  id: string;
  type: "Project" | "Service" | "Stack";
  title: string;
  subtitle: string;
  href: string;
  slug?: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject?: (slug: string) => void;
}

export function SearchModal({ open, onClose, onSelectProject }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = (await res.json()) as { results?: SearchResult[] };
        setResults(data.results ?? []);
      } catch {
        // aborted
      } finally {
        setLoading(false);
      }
    }, 120);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  if (!open) return null;

  const handleSelect = (item: SearchResult) => {
    onClose();
    if (item.type === "Project" && item.slug && onSelectProject) {
      onSelectProject(item.slug);
      return;
    }
    const target = document.querySelector(item.href);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#042415]/60 backdrop-blur-sm p-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#063B22]/12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#063B22]/10 px-5 py-4">
          <Search className="h-5 w-5 text-[#00B25A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, Supabase, R2, Paddle, SEO..."
            className="w-full bg-transparent text-sm sm:text-base text-[#0D1F16] placeholder:text-[#7A8981] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-[#4E5D55] hover:bg-[#E6EFE9] transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3">
          {loading ? (
            <p className="px-3 py-6 text-center text-xs text-[#7A8981]">
              Searching portfolio index...
            </p>
          ) : results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[#7A8981]">
              No matching projects, services, or stack tools found.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="group flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left hover:bg-[#E6EFE9]/80 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F3F7F4] text-[#063B22] group-hover:bg-[#063B22] group-hover:text-white transition">
                        {item.type === "Project" ? (
                          <Layers className="h-4 w-4" />
                        ) : item.type === "Service" ? (
                          <Briefcase className="h-4 w-4" />
                        ) : (
                          <Cpu className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0D1F16]">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-[#4E5D55]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="rounded-full bg-[#DCE8E0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#063B22]">
                        {item.type}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#7A8981] group-hover:text-[#063B22] transition" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#063B22]/10 bg-[#F3F7F4] px-5 py-2.5 text-[11px] text-[#4E5D55]">
          <span>Indexed for Google Search &amp; Open SEO</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
