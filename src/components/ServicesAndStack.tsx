"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  SERVICES,
  STACK_LAYERS,
  STACK_TOOLS,
  type ServiceHealth,
  type ServicePackage,
} from "@/data/portfolio";
import { StackIcon } from "./StackIcons";
import { EDITORIAL_EASE, MaskedTextReveal, Reveal } from "./MotionPrimitives";
import { JourneyStageBadge } from "./ScrollJourney";

interface ServicesAndStackProps {
  health: ServiceHealth;
  onNotify: (message: string) => void;
}

export function ServicesAndStack({ health, onNotify }: ServicesAndStackProps) {
  const [layer, setLayer] = useState<string>("All");
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredTools =
    layer === "All"
      ? STACK_TOOLS
      : STACK_TOOLS.filter((tool) => tool.layer === layer);

  const handleBookService = async (service: ServicePackage) => {
    setCheckoutLoading(service.id);
    try {
      onNotify(`Let’s discuss the scope, deliverables, and timeline for “${service.title}”.`);
      document
        .querySelector("#contact")
        ?.scrollIntoView({ behavior: "smooth" });
    } finally {
      setCheckoutLoading(null);
    }
  };

  return (
    <>
      {/* Services & Paddle Checkout Section */}
      <section id="services" className="bg-[#ECEEEA] py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <Reveal>
                <JourneyStageBadge stage="04" label="Services · Outcome Focused" />
              </Reveal>
              <MaskedTextReveal delay={0.08}>
                <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
                  <span className="text-[#0D1F16]">What</span>{" "}
                  <span className="text-[#7A8981]">I Build.</span>
                </h2>
              </MaskedTextReveal>
            </div>
            <Reveal delay={0.14}>
              <p className="max-w-md text-sm text-[#4E5D55]">
                Clear deliverables, practical scope, and a clean handoff. Every service starts with understanding the problem before choosing the tools.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {SERVICES.map((service, idx) => {
              const dark = Boolean(service.popular);
              return (
                <Reveal key={service.id} delay={idx * 0.08}>
                  <article
                    className={`h-full flex flex-col justify-between rounded-[26px] p-6 transition duration-300 hover:-translate-y-1.5 ${
                      dark
                        ? "bg-[#063B22] text-white bento-dot-pattern-dark shadow-xl shadow-[#063B22]/20"
                        : "bg-white text-[#0D1F16] border border-[#063B22]/8 shadow-sm hover:shadow-xl"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            dark ? "text-[#62EB2D]" : "text-[#00944B]"
                          }`}
                        >
                          {service.number}
                        </span>
                        {service.popular ? (
                          <span className="rounded-full bg-[#62EB2D] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#042415]">
                            Most Booked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECEEEA] px-2.5 py-0.5 text-[10px] font-semibold text-[#4E5D55]">
                            <Clock className="h-3 w-3" /> {service.delivery}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                        {service.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          dark ? "text-[#C6DAD0]" : "text-[#4E5D55]"
                        }`}
                      >
                        {service.tagline}
                      </p>

                      <div className="mt-5 pb-5 border-b border-current/10">
                        <p className="font-display text-2xl font-bold tracking-tight">Starting from a scoped brief</p>
                        <p
                          className={`text-[11px] ${
                            dark ? "text-[#A7C4B4]" : "text-[#7A8981]"
                          }`}
                        >
                          {service.billing} · {service.delivery}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs leading-snug"
                          >
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                dark
                                  ? "bg-[#62EB2D]/20 text-[#62EB2D]"
                                  : "bg-[#E6EFE9] text-[#00944B]"
                              }`}
                            >
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            <span
                              className={dark ? "text-[#E2EDE6]" : "text-[#2A3C33]"}
                            >
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookService(service)}
                      disabled={checkoutLoading === service.id}
                      className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition cursor-pointer ${
                        dark
                          ? "bg-[#62EB2D] text-[#042415] hover:bg-white"
                          : "bg-[#063B22] text-white hover:bg-[#0B5332]"
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      {checkoutLoading === service.id
                        ? "Opening Paddle..."
                          : "Discuss This Service"}
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#ECEEEA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal><JourneyStageBadge stage="05" label="Development Process" /></Reveal>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold uppercase leading-[.95] tracking-[-.035em]">How I <span className="text-[#7A8981]">Work.</span></h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["Discovery · Understanding the problem", "Planning · Designing the architecture", "Development · Building the product", "Testing · Ensuring reliability", "Deployment · Launching the application"].map((step, index) => <Reveal key={step} delay={index * .05}><div className="rounded-2xl border border-[#063B22]/10 bg-white p-5"><span className="font-mono text-xs font-bold text-[#00944B]">0{index + 1}</span><p className="mt-5 text-sm font-semibold leading-relaxed text-[#2A3C33]">{step}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      {/* Core technology matrix */}
      <section
        id="stack"
        className="bg-white py-16 sm:py-24 border-t border-[#063B22]/8 overflow-hidden"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <Reveal>
                <JourneyStageBadge
                  stage="06"
                  label="Technology · Organized by Role"
                />
              </Reveal>
              <MaskedTextReveal delay={0.08}>
                <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
                  <span className="text-[#0D1F16]">Core</span>{" "}
                  <span className="text-[#7A8981]">Tech Stack.</span>
                </h2>
              </MaskedTextReveal>
              <p className="mt-2.5 text-xs text-[#4E5D55] flex items-center gap-2">
                <Star className="h-3.5 w-3.5 fill-[#00B25A] text-[#00B25A]" />
                <span>
                  <strong className="text-[#063B22]">Dark green cards</strong>{" "}
                  highlight my primary core engineering stack.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {STACK_LAYERS.map((item) => {
                const active = layer === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLayer(item)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "bg-[#ECEEEA] text-[#4E5D55] hover:bg-[#DCE8E0]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="stackLayerPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#063B22]"
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredTools.map((tool, idx) => {
                const isActive = health[tool.statusKey];
                const isPrimary = Boolean(tool.primary);
                return (
                  <motion.a
                    key={tool.id}
                    layout
                    href={tool.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.03, 0.2),
                      ease: EDITORIAL_EASE,
                    }}
                    className={`group flex flex-col justify-between rounded-[22px] p-5 transition duration-300 hover:-translate-y-1 ${
                      isPrimary
                        ? "bg-[#063B22] text-white bento-dot-pattern-dark border border-[#62EB2D]/20 shadow-lg shadow-[#063B22]/15 hover:border-[#62EB2D]/60"
                        : "bg-[#ECEEEA]/75 text-[#0D1F16] border border-[#063B22]/8 hover:bg-white hover:border-[#00B25A]/50 hover:shadow-lg hover:shadow-[#063B22]/8"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                            isPrimary
                              ? "bg-white/12 text-[#62EB2D] group-hover:bg-[#62EB2D] group-hover:text-[#042415]"
                              : "bg-white text-[#063B22] shadow-sm group-hover:bg-[#063B22] group-hover:text-[#62EB2D]"
                          }`}
                        >
                          <StackIcon id={tool.id} className="h-5 w-5" />
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isPrimary && (
                            <span className="rounded-full bg-[#62EB2D] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#042415]">
                              Core
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              isPrimary
                                ? "bg-white/10 text-[#DCE9E0]"
                                : isActive
                                ? "bg-[#62EB2D]/30 text-[#063B22]"
                                : "bg-white text-[#4E5D55]"
                            }`}
                          >
                            <CheckCircle2
                              className={`h-3 w-3 ${
                                isActive
                                  ? isPrimary
                                    ? "text-[#62EB2D]"
                                    : "text-[#00944B]"
                                  : "text-[#9BA8A1]"
                              }`}
                            />
                            {isActive ? "Used in projects" : "Currently learning"}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <h3 className="font-display text-base font-bold">
                          {tool.name}
                        </h3>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 transition ${
                            isPrimary
                              ? "text-[#A7C4B4] group-hover:text-[#62EB2D]"
                              : "text-[#9BA8A1] group-hover:text-[#063B22]"
                          }`}
                        />
                      </div>
                      <p
                        className={`text-[11px] font-semibold ${
                          isPrimary ? "text-[#62EB2D]" : "text-[#00944B]"
                        }`}
                      >
                        {tool.role}
                      </p>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isPrimary ? "text-[#C6DAD0]" : "text-[#4E5D55]"
                        }`}
                      >
                        {tool.usedFor}
                      </p>
                    </div>

                    <div
                      className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 ${
                        isPrimary ? "border-white/12" : "border-[#063B22]/8"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                          isPrimary ? "text-[#A7C4B4]" : "text-[#7A8981]"
                        }`}
                      >
                        {tool.layer}
                      </span>
                      <span className={`text-[10px] font-semibold ${isPrimary ? "text-[#A7C4B4]" : "text-[#7A8981]"}`}>{isActive ? "Used in projects" : "Currently learning"}</span>
                    </div>
                  </motion.a>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <p className="mt-6 flex items-center gap-2 text-[11px] text-[#7A8981]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00B25A]" />
            <span>
              All backend credentials stay strictly server-side in{" "}
              <code className="font-mono text-[#063B22]">.env.local</code> — status
              badges report safe booleans from{" "}
              <code className="font-mono text-[#063B22]">/api/health</code>.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
