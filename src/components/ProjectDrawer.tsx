"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "./StackIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNext: () => void;
}

export function ProjectDrawer({ project, onClose, onNext }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#042415]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <aside
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-[#ECEEEA] shadow-2xl border-l border-[#063B22]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#ECEEEA]/92 backdrop-blur-md border-b border-[#063B22]/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#00944B]">
              CASE {project.number}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#063B22]">
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0D1F16] hover:bg-[#063B22] hover:text-white transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono text-xs text-[#4E5D55]">{project.year}</p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0D1F16]">
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[#4E5D55]">{project.subtitle}</p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-white border border-[#063B22]/10 shadow-sm">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 640px"
            />
          </div>

          <div className="rounded-2xl bg-[#063B22] p-5 text-white bento-dot-pattern-dark">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-[#62EB2D]">Project status</p>
            <p className="mt-2 font-display text-2xl font-bold">{project.projectType ?? "Personal Project"}</p>
            <p className="mt-1 text-sm text-[#C6DAD0]">A transparent case study: the context, decisions, and implementation are documented below.</p>
          </div>

          <div className="rounded-3xl bg-white p-6 space-y-5 border border-[#063B22]/8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#00944B]">
                Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2A3C33]">
                {project.summary}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#063B22]/8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#7A8981]">
                  The Challenge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#063B22]">The Solution</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 rounded-3xl bg-white p-6 sm:grid-cols-2 border border-[#063B22]/8">
            <div><h3 className="text-xs font-bold uppercase tracking-widest text-[#00944B]">Technical Architecture</h3><p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">{project.architecture ?? project.solution}</p></div>
            <div><h3 className="text-xs font-bold uppercase tracking-widest text-[#00944B]">Challenges & Decisions</h3><p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">{project.decisions ?? "Balanced a clear user flow with maintainable, production-minded implementation decisions."}</p></div>
            <div><h3 className="text-xs font-bold uppercase tracking-widest text-[#00944B]">Key Features</h3><ul className="mt-2 space-y-1 text-sm leading-relaxed text-[#4E5D55]">{(project.features ?? project.stack.slice(0, 4)).map((feature) => <li key={feature}>• {feature}</li>)}</ul></div>
            <div><h3 className="text-xs font-bold uppercase tracking-widest text-[#00944B]">Results</h3><p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">{project.results ?? "Results are presented qualitatively unless a metric is verified and ready to share."}</p></div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#4E5D55] mb-3">
              Stack Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white border border-[#063B22]/10 px-3.5 py-1.5 text-xs font-semibold text-[#063B22]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#063B22]/10">
            <div className="flex flex-wrap gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#063B22] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B5332] transition"
                >
                  Live Preview <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#063B22]/15 px-5 py-2.5 text-xs font-semibold text-[#0D1F16] hover:bg-[#DCE8E0] transition"
              >
                <GithubIcon className="h-3.5 w-3.5" /> Source Code
              </a>
            </div>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#DCE8E0] px-4 py-2.5 text-xs font-semibold text-[#063B22] hover:bg-[#00B25A] hover:text-white transition cursor-pointer"
            >
              Next Case <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
