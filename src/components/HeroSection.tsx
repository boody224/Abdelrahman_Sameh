"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Phone,
  Sparkles,
} from "lucide-react";
import { DEVELOPER, STACK_TOOLS } from "@/data/portfolio";
import { StackIcon } from "./StackIcons";
import type { ImageOverrides } from "@/lib/content";
import {
  EDITORIAL_EASE,
  MagneticWrap,
  MaskedTextReveal,
} from "./MotionPrimitives";

interface HeroSectionProps {
  onOpenMenu: () => void;
  images?: ImageOverrides;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work (06)", href: "#work" },
  { label: "Services (04)", href: "#services" },
  { label: "Stack (13)", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function HeroSection({
  onOpenMenu,
  images,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Scroll-linked parallax for background watermark & portrait
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  // Subtle mouse-following emerald spotlight
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(42);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(98, 235, 45, 0.14), rgba(0, 178, 90, 0.06) 35%, transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* Full-bleed Forest Green Architectural Hero */}
      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative hero-pine-gradient min-h-[710px] sm:min-h-[780px] lg:min-h-[850px] w-full flex flex-col justify-between overflow-hidden"
      >
        {/* Interactive Mouse-Following Emerald Glow */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 z-[2]"
          />
        )}

        {/* Crisp Architectural Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hero-grid-overlay opacity-75"
        />

        {/* Subtle '+' crosshair intersection markers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] hidden md:block"
        >
          {["20%", "40%", "60%", "80%"].map((left) =>
            ["25%", "50%", "75%"].map((top) => (
              <span
                key={`${left}-${top}`}
                style={{ left, top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] text-white/30 select-none"
              >
                +
              </span>
            ))
          )}
        </div>

        {/* Top Editorial Navigation Bar */}
        <header className="relative z-30 w-full px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
            <a
              href="#home"
              className="flex items-center gap-2 font-display text-base sm:text-lg font-bold tracking-tight text-white shrink-0 group"
            >
              <span>{DEVELOPER.brand}</span>
              <span className="h-2 w-2 rounded-full bg-[#62EB2D] group-hover:scale-125 transition-transform" />
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-xs font-medium text-white/85"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative py-1 hover:text-[#62EB2D] transition-colors whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#62EB2D] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onOpenMenu}
                aria-label="Open navigation menu"
                className="flex h-9 w-9 flex-col items-end justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 transition cursor-pointer px-2"
              >
                <span className="h-[1.5px] w-4 rounded-full bg-white" />
                <span className="h-[1.5px] w-3 rounded-full bg-[#62EB2D]" />
              </button>
            </div>
          </div>
        </header>

        {/* Scroll-Parallax Animated Background Typography */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { x: watermarkX, y: watermarkY }}
          className="pointer-events-none select-none absolute inset-x-0 top-[14%] sm:top-[11%] lg:top-[8%] z-[3] flex justify-center overflow-hidden px-2"
        >
          <span className="font-display font-bold uppercase tracking-[-0.05em] leading-[0.82] text-white/[0.11] text-[15.5vw] lg:text-[14vw] whitespace-nowrap">
            {DEVELOPER.firstName}
          </span>
        </motion.div>

        {/* Center Editorial Hero Portrait (Abdelrahman's Real Photo) */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 py-6 lg:py-8">
          {/* Left Bio + Magnetic CTAs */}
          <div className="hidden md:flex flex-col gap-5 max-w-[285px] z-30">
            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
              className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#62EB2D] flex items-center gap-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#62EB2D] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#62EB2D]" />
              </span>
              {DEVELOPER.availability}
            </motion.p>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EDITORIAL_EASE }}
              className="text-[11.5px] font-medium uppercase leading-[1.68] tracking-[0.06em] text-white/90"
            >
              <span className="block text-white">{DEVELOPER.heroTagline}</span>
              <span className="mt-3 block normal-case tracking-normal text-white/65">Currently Exploring: AI Integration · SaaS Architecture · Cloud Infrastructure</span>
            </motion.p>

            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <MagneticWrap>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#62EB2D] px-4 py-2.5 text-xs font-bold text-[#042415] hover:bg-white transition shadow-lg shadow-[#62EB2D]/20"
                >
                  Explore My Work <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              </MagneticWrap>
              <MagneticWrap>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition"
                >
                  Let&apos;s Build Something
                </a>
              </MagneticWrap>
            </motion.div>

            <motion.a
              href={`tel:${DEVELOPER.phoneIntl}`}
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="inline-flex items-center gap-2 font-mono text-[11px] text-[#C6DAD0] hover:text-[#62EB2D] transition w-fit"
            >
              <Phone className="h-3 w-3 text-[#62EB2D]" />
              {DEVELOPER.phone}
            </motion.a>
          </div>

          {/* Real Portrait Framed in Editorial Emerald Glass Card */}
          <motion.div
            style={prefersReduced ? undefined : { y: portraitY }}
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
            className="group relative mx-auto w-[280px] sm:w-[335px] lg:w-[375px] shrink-0"
          >
            {/* Subtle ambient emerald halo behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#00B25A]/30 via-transparent to-[#62EB2D]/25 blur-2xl opacity-75 group-hover:opacity-100 transition duration-500"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] border border-white/20 bg-[#042415] p-2 shadow-2xl shadow-black/45">
              <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-[#063B22]">
                <Image
                  src={images?.heroPortrait || "/images/abdelrahman-hero.jpg"}
                  alt="Abdelrahman Sameh — Full-Stack Web Developer"
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 335px, 375px"
                  className="object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Editorial emerald-pine color harmony overlay (lifts on hover) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042415]/85 via-[#063B22]/15 to-[#063B22]/20 mix-blend-multiply group-hover:opacity-50 transition-opacity duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042415]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#62EB2D]">
                      Stage 01 / 06
                    </p>
                    <p className="font-display text-sm font-bold leading-tight">
                      {DEVELOPER.fullName}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-semibold">
                    Egypt 🇪🇬
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Floating Badge top-left of portrait */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex absolute -left-8 top-10 items-center gap-2 rounded-2xl bg-white px-3 py-2 text-[#063B22] shadow-xl shadow-black/25"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#00B25A]" />
              <span className="font-mono text-[10px] font-bold">
                Next.js 16 · Full-Stack
              </span>
            </motion.div>
          </motion.div>

          {/* Right Floating White Preview Card */}
          <motion.a
            href="#work"
            initial={prefersReduced ? undefined : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE }}
            className="hidden sm:block group ml-auto w-[148px] lg:w-[172px] overflow-hidden rounded-2xl bg-white p-2 shadow-2xl shadow-black/30 hover:-translate-y-1.5 transition duration-300 z-30 shrink-0"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#ECEEEA]">
              <Image
                src="/images/hero-macro-pad.jpg"
                alt="Custom green developer macro pad showcase"
                fill
                sizes="172px"
                className="object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="flex items-center justify-between px-1 pt-2 pb-0.5 font-mono text-[9.5px] font-semibold text-[#0D1F16]">
              <span className="text-[#00944B]">© {DEVELOPER.year}</span>
              <span className="text-[#4E5D55]">/Full-Stack</span>
            </div>
          </motion.a>
        </div>

        {/* Bottom Anchor Row: Masked Display Name + Dark Pine "Let's Talk" Floating Card */}
        <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col sm:flex-row sm:items-end justify-between gap-5 px-5 sm:px-8 lg:px-12 pb-7 sm:pb-10">
          <div className="min-w-0">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mb-1.5 flex items-center gap-3"
            >
              <span className="font-mono text-xs font-medium text-[#62EB2D]">
                ©{DEVELOPER.year}
              </span>
              <span className="h-[1px] w-8 bg-white/30" />
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/80">
                {DEVELOPER.lastName} · {DEVELOPER.role}
              </span>
            </motion.div>
            <MaskedTextReveal immediate delay={0.2}>
              <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-white text-[clamp(2.5rem,7.6vw,6.6rem)]">
                {DEVELOPER.fullName}
              </h1>
            </MaskedTextReveal>

            {/* Mobile CTAs */}
            <div className="mt-4 flex flex-wrap gap-2.5 md:hidden">
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#62EB2D] px-4 py-2 text-xs font-bold text-[#042415]"
              >
                 Explore My Work <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
              >
                 Let&apos;s Build Something
              </a>
            </div>
          </div>

          {/* Dark "Let's Talk" Floating Card with Abdelrahman's Real Avatar */}
          <motion.a
            href="#contact"
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: EDITORIAL_EASE }}
            className="group flex items-center justify-between gap-4 rounded-xl bg-[#042415]/95 border border-white/15 p-2.5 pr-3 backdrop-blur-md shadow-2xl shadow-black/40 hover:border-[#62EB2D]/60 transition self-start sm:self-end shrink-0"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-[#063B22] shrink-0">
                <Image
                  src={images?.heroPortrait || "/images/abdelrahman-hero.jpg"}
                  alt="Abdelrahman Sameh avatar"
                  fill
                  sizes="48px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
              <div className="pr-2">
                <p className="text-[10px] font-medium text-[#62EB2D]">
                  Let&apos;s Talk
                </p>
                <p className="font-display text-sm font-bold text-white leading-tight">
                  {DEVELOPER.fullName}
                </p>
                <p className="text-[10.5px] text-[#B7CBBF]">
                  {DEVELOPER.phone}
                </p>
              </div>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#063B22] group-hover:bg-[#62EB2D] transition shrink-0">
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </span>
          </motion.a>
        </div>
      </div>

      {/* Trusted Infrastructure / Tech Stack Strip */}
      <div className="border-b border-[#063B22]/10 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row lg:items-center gap-4 px-5 sm:px-8 lg:px-12 py-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4E5D55] shrink-0 lg:w-44 lg:border-r lg:border-[#063B22]/10 lg:pr-5 leading-snug">
            Powered by modern
            <br className="hidden lg:inline" /> full-stack tools
          </p>
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 xl:gap-x-5 gap-y-2.5 flex-1">
            {STACK_TOOLS.map((tool) => (
              <a
                key={tool.id}
                href="#stack"
                className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5C6B63] hover:text-[#063B22] transition-colors whitespace-nowrap shrink-0"
              >
                <StackIcon
                  id={tool.id}
                  className="h-3.5 w-3.5 text-[#8A9991] group-hover:text-[#00B25A] transition-colors shrink-0"
                />
                <span className="tracking-tight">{tool.shortName}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
