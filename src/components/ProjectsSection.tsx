"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { GithubIcon } from "./StackIcons";
import {
  EDITORIAL_EASE,
  MaskedTextReveal,
  Reveal,
  TiltCard,
} from "./MotionPrimitives";
import { JourneyStageBadge } from "./ScrollJourney";

const CATEGORIES = [
  "All",
  "Full-Stack SaaS",
  "E-Commerce",
  "Cloud & DevOps",
  "SEO & Analytics",
] as const;

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  projects?: ProjectItem[];
}

export function ProjectsSection({ onSelectProject, projects = PROJECTS }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const prefersReduced = useReducedMotion();

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="bg-white py-16 sm:py-24 border-t border-[#063B22]/8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <Reveal>
              <JourneyStageBadge stage="03" label="Portfolio" />
            </Reveal>
            <MaskedTextReveal delay={0.08}>
              <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
                <span className="text-[#0D1F16]">Selected</span>{" "}
                <span className="text-[#7A8981]">Projects.</span>
              </h2>
            </MaskedTextReveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "bg-[#ECEEEA] text-[#4E5D55] hover:bg-[#DCE8E0] hover:text-[#063B22]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#063B22] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated 3D-Tilt Featured Product Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={
                  prefersReduced ? undefined : { opacity: 0, y: 24, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced ? undefined : { opacity: 0, scale: 0.94 }
                }
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: EDITORIAL_EASE,
                }}
              >
                <TiltCard
                  maxTilt={5}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group flex flex-col overflow-hidden rounded-[26px] bg-[#ECEEEA] border border-[#063B22]/8 p-3 hover:border-[#00B25A]/55 hover:shadow-2xl hover:shadow-[#063B22]/12 transition-shadow duration-300 cursor-pointer text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-white">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#063B22]/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#62EB2D] backdrop-blur-sm">
                      {project.number} · {project.year}
                    </span>
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#063B22] shadow-md group-hover:bg-[#62EB2D] group-hover:rotate-12 transition duration-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#00944B]">
                        {project.projectType ?? "Personal Project"} · {project.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0D1F16] group-hover:text-[#063B22]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D55] line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#063B22]/8">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#2A3C33]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span className="rounded-full bg-[#DCE8E0] px-2 py-0.5 text-[10px] font-bold text-[#063B22]">
                            +{project.stack.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="relative z-20 flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="text-[#063B22] group-hover:underline">
                          View Case Study
                        </span>
                        <div className="flex items-center gap-2">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[#0D1F16] hover:bg-[#063B22] hover:text-white transition"
                          >
                            <GithubIcon className="h-3 w-3" /> Code
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center gap-1 rounded-full bg-[#063B22] px-2.5 py-1 text-white hover:bg-[#00B25A] transition"
                            >
                              Live <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
