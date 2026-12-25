import { Code2, Lightbulb, Sparkles } from "lucide-react";
import { DEVELOPMENT_JOURNEY, ENGINEERING_APPROACH, DEVELOPER } from "@/data/portfolio";
import { JourneyStageBadge } from "./ScrollJourney";
import { MaskedTextReveal, Reveal } from "./MotionPrimitives";

const icons = [Lightbulb, Code2, Sparkles];

export function ImpactBento() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#ECEEEA] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] space-y-12 px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7"><Reveal><JourneyStageBadge stage="02" label="About & Approach" /></Reveal><MaskedTextReveal delay={0.08}><h2 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,5rem)] font-bold uppercase leading-[.92] tracking-[-.045em]"><span>Beyond the</span><br /><span className="text-[#7A8981]">Code.</span></h2></MaskedTextReveal></div>
          <Reveal delay={0.12} className="lg:col-span-5"><p className="text-base leading-relaxed text-[#2A3C33]">I&apos;m {DEVELOPER.fullName}, a developer from Egypt passionate about building meaningful digital products. I enjoy exploring new technologies, solving real-world problems, and transforming ideas into functional web applications.</p><p className="mt-4 text-sm leading-relaxed text-[#4E5D55]">My journey revolves around Full-Stack Development, SaaS products, AI integration, and building technology that solves practical problems.</p></Reveal>
        </div>
        <div className="grid gap-5 md:grid-cols-3">{ENGINEERING_APPROACH.map((item, index) => { const Icon = icons[index]; return <Reveal key={item.title} delay={index * .08}><article className={`h-full rounded-[26px] p-6 sm:p-7 ${item.tone === "dark" ? "bg-[#063B22] text-white bento-dot-pattern-dark" : "border border-[#063B22]/10 bg-white text-[#0D1F16]"}`}><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.tone === "dark" ? "bg-white/10 text-[#62EB2D]" : "bg-[#E6EFE9] text-[#00944B]"}`}><Icon className="h-5 w-5" /></div><p className={`mt-8 font-mono text-[10px] font-bold uppercase tracking-[.2em] ${item.tone === "dark" ? "text-[#62EB2D]" : "text-[#00944B]"}`}>{item.number} / Approach</p><h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{item.title}</h3><p className={`mt-3 text-sm leading-relaxed ${item.tone === "dark" ? "text-[#C6DAD0]" : "text-[#4E5D55]"}`}>{item.description}</p></article></Reveal>; })}</div>
        <div className="rounded-[30px] bg-white p-6 sm:p-10"><Reveal><p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] text-[#00944B]">My Development Journey</p></Reveal><div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{DEVELOPMENT_JOURNEY.map((item, index) => <Reveal key={item.label} delay={index * .06}><div className="border-t border-[#063B22]/15 pt-4"><p className="font-display text-lg font-bold">{item.label}.</p><p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">{item.text}</p></div></Reveal>)}</div></div>
      </div>
    </section>
  );
}
