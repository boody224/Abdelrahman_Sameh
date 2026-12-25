"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { JOURNEY_STAGES } from "@/data/portfolio";

export function ScrollJourney() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState(JOURNEY_STAGES[0].id);

  useEffect(() => {
    const sections = JOURNEY_STAGES.map((stage) =>
      document.getElementById(stage.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeIndex = JOURNEY_STAGES.findIndex((s) => s.id === activeId);

  return (
    <>
      {/* Top Razor-Thin Continuous Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#063B22] via-[#00B25A] to-[#62EB2D]"
      />

      {/* Fixed Right-Edge Vertical Interactive Journey Map (desktop 2xl / xl) */}
      <nav
        aria-label="Scroll journey navigation"
        className="fixed right-4 xl:right-6 top-1/2 z-40 hidden xl:flex -translate-y-1/2 flex-col items-end"
      >
        <div className="relative flex flex-col gap-5 py-3 pr-2 rounded-full bg-[#042415]/80 border border-white/12 px-2.5 backdrop-blur-md shadow-xl shadow-black/20">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute right-[13.5px] top-5 bottom-5 w-[2px] rounded-full bg-white/15"
          />
          {/* Animated emerald progress path */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress }}
            className="absolute right-[13.5px] top-5 bottom-5 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#00B25A] to-[#62EB2D]"
          />

          {JOURNEY_STAGES.map((stage, idx) => {
            const isActive = stage.id === activeId;
            const isPast = idx < activeIndex;
            return (
              <a
                key={stage.id}
                href={stage.href}
                aria-label={`Jump to ${stage.label}`}
                className="group relative flex items-center justify-end gap-2.5"
              >
                <span
                  className={`pointer-events-none absolute right-6 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
                    isActive
                      ? "opacity-100 translate-x-0 bg-[#042415] text-[#62EB2D] border border-[#62EB2D]/40 shadow-lg"
                      : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#042415]/95 text-white border border-white/10"
                  }`}
                >
                  {stage.number} · {stage.label}
                </span>

                <span
                  className={`relative z-10 h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "scale-125 bg-[#62EB2D] border-[#62EB2D] shadow-[0_0_12px_rgba(98,235,45,0.85)]"
                      : isPast
                      ? "bg-[#00B25A] border-[#00B25A]"
                      : "bg-[#063B22] border-white/40 group-hover:border-[#62EB2D]"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}

interface JourneyStageBadgeProps {
  stage: string;
  label: string;
  dark?: boolean;
}

export function JourneyStageBadge({
  stage,
  label,
  dark = false,
}: JourneyStageBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
          dark
            ? "bg-[#62EB2D]/20 text-[#62EB2D] border border-[#62EB2D]/30"
            : "bg-[#063B22] text-[#62EB2D]"
        }`}
      >
        {stage} / 06
      </span>
      <span
        className={`h-[1px] w-6 ${
          dark ? "bg-[#62EB2D]/40" : "bg-[#063B22]/25"
        }`}
      />
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] ${
          dark
            ? "bg-white/10 text-white border border-white/15"
            : "bg-white text-[#063B22] border border-[#063B22]/10"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#00B25A]" />
        {label}
      </span>
    </div>
  );
}
