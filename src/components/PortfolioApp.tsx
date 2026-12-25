"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./StackIcons";
import { ScrollJourney } from "./ScrollJourney";
import {
  DEVELOPER,
  PROJECTS,
  type ProjectItem,
  type ServiceHealth,
} from "@/data/portfolio";
import { HeroSection } from "./HeroSection";
import { ImpactBento } from "./ImpactBento";
import { ProjectsSection } from "./ProjectsSection";
import { ServicesAndStack } from "./ServicesAndStack";
import { ContactSection } from "./ContactSection";
import { SearchModal } from "./SearchModal";
import { AuthModal } from "./AuthModal";
import { ProjectDrawer } from "./ProjectDrawer";
import type { ImageOverrides } from "@/lib/content";

interface PortfolioAppProps {
  initialHealth: ServiceHealth;
  initialImages: ImageOverrides;
  initialProjects: ProjectItem[];
}

export function PortfolioApp({ initialHealth, initialImages, initialProjects }: PortfolioAppProps) {
  const projects = initialProjects.length ? initialProjects : PROJECTS;
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [signedInUser, setSignedInUser] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 5500);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNextProject = () => {
    if (!selectedProject) return;
    const idx = projects.findIndex((p) => p.id === selectedProject.id);
    setSelectedProject(projects[(idx + 1) % projects.length]);
  };

  const handleSelectProjectBySlug = (slug: string) => {
    const found = projects.find((p) => p.slug === slug);
    if (found) setSelectedProject(found);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#ECEEEA] text-[#0D1F16]">
        <ScrollJourney />
        <main>
        <HeroSection
          onOpenMenu={() => setMenuOpen(true)}
          images={initialImages}
        />

        <ImpactBento />

        <ProjectsSection projects={projects} onSelectProject={setSelectedProject} />

        <ServicesAndStack health={initialHealth} onNotify={showToast} />

        <ContactSection images={initialImages} />
      </main>

      {/* Deep Forest Pine Editorial Footer */}
      <footer className="bg-[#042415] text-white pt-16 pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="md:col-span-5 space-y-4">
              <p className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
                {DEVELOPER.brand}
                <span className="h-2 w-2 rounded-full bg-[#62EB2D]" />
              </p>
              <p className="max-w-sm text-xs leading-relaxed text-[#A7C4B4]">
                  Full-stack developer from Egypt building modern web applications and SaaS products with thoughtful architecture and practical outcomes.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {[
                  { href: DEVELOPER.github, icon: GithubIcon, label: "GitHub" },
                  { href: DEVELOPER.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
                  { href: `mailto:${DEVELOPER.email}`, icon: Mail, label: "Email" },
                  { href: `tel:${DEVELOPER.phoneIntl}`, icon: Phone, label: "Phone" },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#62EB2D] hover:text-[#042415] transition"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
              <div className="pt-2 space-y-1 text-xs text-[#C6DAD0] font-mono">
                <a href={`mailto:${DEVELOPER.email}`} className="block hover:text-[#62EB2D] transition">
                  {DEVELOPER.email}
                </a>
                <a href={`tel:${DEVELOPER.phoneIntl}`} className="block hover:text-[#62EB2D] transition">
                  {DEVELOPER.phone}
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#62EB2D]">
                Navigation
              </p>
              <ul className="space-y-2 text-xs text-[#C6DAD0]">
                {[
                  ["Home", "#home"],
                  ["About & Approach", "#about"],
                  ["Selected Projects", "#work"],
                  ["Services", "#services"],
                  ["Tech Stack", "#stack"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-white transition">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#62EB2D]">
                SEO &amp; System Endpoints
              </p>
              <ul className="space-y-2 text-xs text-[#C6DAD0] font-mono">
                {[
                  ["/sitemap.xml", "XML Sitemap"],
                  ["/robots.txt", "Robots Policy"],
                  ["/manifest.webmanifest", "Web Manifest"],
                  ["/api/health", "Stack Health JSON"],
                  ["/api/search?q=next", "Search API"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#62EB2D] transition"
                    >
                      <span>{label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 pb-4 select-none overflow-hidden">
            <p className="font-display font-bold uppercase tracking-[-0.05em] leading-[0.82] text-white/[0.07] text-[13vw] whitespace-nowrap">
              {DEVELOPER.firstName}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#8AA797]">
            <p>
              © {DEVELOPER.year} {DEVELOPER.fullName}. All rights reserved.
            </p>
            <p>Built with Next.js 16 · Designed in Forest Pine &amp; Emerald</p>
          </div>
        </div>
      </footer>

      {/* Mobile / Full-Screen Editorial Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#042415]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm bg-[#063B22] text-white p-7 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold">
                {DEVELOPER.brand}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              {[
                ["01", "Home", "#home"],
                ["02", "About & Approach", "#about"],
                ["03", "Selected Work", "#work"],
                ["04", "Services", "#services"],
                ["05", "Development Process", "#services"],
                ["06", "Tech Stack", "#stack"],
                ["07", "Contact Me", "#contact"],
              ].map(([num, label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-white/10 pb-3 hover:border-[#62EB2D] transition"
                >
                  <span className="font-mono text-xs text-[#62EB2D]">{num}</span>
                  <span className="font-display text-2xl font-bold tracking-tight group-hover:translate-x-1 transition">
                    {label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setAuthOpen(true);
                }}
                className="w-full rounded-xl bg-[#62EB2D] py-3 text-xs font-bold uppercase tracking-wider text-[#042415] hover:bg-white transition cursor-pointer"
              >
                {signedInUser
                  ? `Signed in: ${signedInUser.name}`
                  : "Google Sign In"}
              </button>
              <p className="text-[11px] text-[#A7C4B4] text-center">
                {DEVELOPER.email}
              </p>
            </div>
          </div>
        </div>
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProject={handleSelectProjectBySlug}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSignedIn={(user) => {
          setSignedInUser(user);
          showToast(`Signed in via ${user.provider} as ${user.name}.`);
        }}
      />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNext={handleNextProject}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-md rounded-2xl bg-[#042415] border border-[#62EB2D]/40 p-4 text-xs leading-relaxed text-white shadow-2xl flex items-start justify-between gap-3"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      </div>
    </MotionConfig>
  );
}
