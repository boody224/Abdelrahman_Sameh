import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/StackIcons";
import { DEVELOPER, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · ${DEVELOPER.fullName}`,
      description: project.summary,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#ECEEEA] text-[#0D1F16] py-12 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#063B22] border border-[#063B22]/10 hover:bg-[#063B22] hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>
          <span className="font-mono text-xs font-semibold text-[#00944B]">
            CASE {project.number} · {project.year}
          </span>
        </div>

        <header className="space-y-3">
          <span className="inline-flex rounded-full bg-[#DCE8E0] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#063B22]">
            {project.category}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            {project.title}
          </h1>
          <p className="text-lg text-[#4E5D55]">{project.subtitle}</p>
        </header>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-white border border-[#063B22]/10 shadow-lg">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {project.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`rounded-3xl p-6 ${
                idx === 0
                  ? "bg-[#063B22] text-white bento-dot-pattern-dark"
                  : "bg-white text-[#0D1F16] border border-[#063B22]/8"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`text-xs font-medium ${
                    idx === 0 ? "text-[#C6DAD0]" : "text-[#4E5D55]"
                  }`}
                >
                  {metric.label}
                </p>
                {metric.delta && (
                  <span className="rounded-full bg-[#62EB2D] px-2 py-0.5 text-[10px] font-bold text-[#042415]">
                    {metric.delta}
                  </span>
                )}
              </div>
              <p className="mt-2 font-display text-3xl font-bold">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <section className="rounded-3xl bg-white p-7 sm:p-9 space-y-6 border border-[#063B22]/8">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#00944B]">
              Summary
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#2A3C33]">
              {project.summary}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#063B22]/8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#7A8981]">
                The Challenge
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#063B22]">
                The Solution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5D55]">
                {project.solution}
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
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
          <div className="flex gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#063B22] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B5332] transition"
              >
                Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#063B22]/15 px-5 py-2.5 text-xs font-semibold text-[#0D1F16] hover:bg-[#DCE8E0] transition"
            >
              <GithubIcon className="h-3.5 w-3.5" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
