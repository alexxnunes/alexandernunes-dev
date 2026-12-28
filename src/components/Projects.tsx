import { ArrowUpRight, Lock } from "lucide-react";
import { useState, type CSSProperties } from "react";
import {
  portfolioData,
  type Project,
  type ProjectCategory,
} from "../data/portfolioData";
import { cn } from "../lib/cn";
import { GithubIcon } from "./icons";
import { Reveal } from "./Reveal";

type FilterValue = "Todos" | ProjectCategory;

const categories: FilterValue[] = [
  "Todos",
  "Em produção",
  "Desktop & Mobile",
  "Open Source",
  "Em andamento",
  "Hackathon & Estudo",
];

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="group/live inline-flex items-center gap-1.5 bg-white px-4 py-2 font-display text-xs font-bold tracking-[0.1em] text-black uppercase transition-all duration-200 hover:bg-neutral-200 active:scale-95"
        >
          <span>{project.liveLabel ?? "Abrir"}</span>
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
          />
        </a>
      )}

      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2 font-display text-xs font-bold tracking-[0.1em] text-white uppercase transition-all duration-200 hover:bg-white hover:text-black active:scale-95"
        >
          <GithubIcon size={14} />
          <span>{project.showcase ? "Showcase" : "Código"}</span>
        </a>
      )}

      {project.privateRepo && !project.repoUrl && !project.liveUrl && (
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-neutral-400">
          <Lock size={12} />
          <span>Repositório privado</span>
        </span>
      )}
    </div>
  );
}

function CaseStudyCard({ project, index }: { project: Project; index: number }) {
  const cs = project.caseStudy;
  const style: CSSProperties = {
    ["--card-delay" as string]: `${index * 75}ms`,
  };

  return (
    <article
      style={style}
      className="project-card project-card-anim border border-white/15 bg-[#1d1d1d] p-6 sm:p-8 hover:border-white/30"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-2xl font-bold text-white">
              {project.title}
            </h3>
            <span className="inline-flex items-center gap-1.5 border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {project.status}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-neutral-300">{project.subtitle}</p>
        </div>

        <ProjectActions project={project} />
      </div>

      {cs && (
        <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-display text-xs font-bold text-white">
              Problema
            </dt>
            <dd className="mt-1.5 text-sm leading-[1.7] text-neutral-300">
              {cs.problem}
            </dd>
          </div>
          <div>
            <dt className="font-display text-xs font-bold text-white">
              Meu papel
            </dt>
            <dd className="mt-1.5 text-sm leading-[1.7] text-neutral-300">
              {cs.myRole}
            </dd>
          </div>
          <div>
            <dt className="font-display text-xs font-bold text-white">
              Apoio de IA
            </dt>
            <dd className="mt-1.5 text-sm leading-[1.7] text-neutral-300">
              {cs.aiRole}
            </dd>
          </div>
          <div>
            <dt className="font-display text-xs font-bold text-white">
              Situação atual
            </dt>
            <dd className="mt-1.5 text-sm leading-[1.7] text-neutral-200">
              {cs.outcome}
            </dd>
          </div>
        </dl>
      )}

      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-white/12 bg-black/40 px-2.5 py-0.5 font-mono-tech text-[11px] text-neutral-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

function CompactProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const style: CSSProperties = {
    ["--card-delay" as string]: `${(index % 6) * 50}ms`,
  };

  return (
    <article
      style={style}
      className="project-card project-card-anim flex h-full flex-col border border-white/10 bg-[#1b1b1b] p-6 hover:border-white/25 hover:bg-[#212121]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-neutral-300">
          {project.category}
        </span>

        <span className="inline-flex items-center gap-1.5 border border-white/15 bg-black/40 px-2.5 py-0.5 font-mono-tech text-[11px] text-neutral-200">
          {project.liveUrl && (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          )}
          {project.status}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold text-white">
        {project.title}
      </h3>

      <p className="mt-1 text-sm text-neutral-300">{project.subtitle}</p>

      <p className="mt-3 flex-1 text-sm leading-[1.72] text-neutral-300/90">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-white/10 bg-black/35 px-2 py-0.5 font-mono-tech text-[11px] text-neutral-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <ProjectActions project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<FilterValue>("Todos");
  const { projects, social } = portfolioData;

  const filtered =
    selected === "Todos"
      ? projects
      : projects.filter((p) => p.category === selected);

  const showCaseStudies = selected === "Todos" || selected === "Em produção";
  const featuredList = showCaseStudies
    ? filtered.filter((p) => p.featured && p.caseStudy)
    : [];
  const compactList = showCaseStudies
    ? filtered.filter((p) => !(p.featured && p.caseStudy))
    : filtered;

  return (
    <section id="projetos" className="bg-[#141414] text-white">
      {/* Dark Portfolio Header Banner */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#1a1a1a] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #ffffff 1px, transparent 1px), linear-gradient(45deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <Reveal direction="scale" className="relative z-10 text-center">
          <h2 className="tg-section-box text-white">Projetos</h2>
        </Reveal>
      </div>

      {/* Filter Bar with WCAG AA Contrast */}
      <div className="border-b border-white/10 bg-[#1a1a1a]">
        <div
          role="tablist"
          aria-label="Filtrar projetos"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-3 sm:gap-x-4"
        >
          {categories.map((category) => {
            const count =
              category === "Todos"
                ? projects.length
                : projects.filter((p) => p.category === category).length;
            const active = selected === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(category)}
                className={cn(
                  "relative px-3.5 py-2.5 font-display text-xs font-bold tracking-[0.08em] uppercase transition-colors",
                  active ? "text-white" : "text-neutral-300/75 hover:text-white",
                )}
              >
                <span>{category}</span>
                <span className="ml-1.5 font-mono-tech text-[11px] text-neutral-400">
                  {count}
                </span>
                <span
                  className={cn(
                    "absolute inset-x-2 bottom-0 h-[2px] bg-white transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Content */}
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        {featuredList.length > 0 && (
          <div key={`featured-${selected}`}>
            <p className="mb-6 font-display text-sm font-bold text-neutral-300">
              Principais sistemas em produção
            </p>
            <div className="space-y-6">
              {featuredList.map((project, idx) => (
                <CaseStudyCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          </div>
        )}

        {compactList.length > 0 && (
          <div
            key={`compact-${selected}`}
            className={featuredList.length > 0 ? "mt-16" : undefined}
          >
            {featuredList.length > 0 && (
              <p className="mb-6 font-display text-sm font-bold text-neutral-300">
                Outros projetos
              </p>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {compactList.map((project, idx) => (
                <CompactProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}

        {/* Bottom strip */}
        <div className="mt-16 border-t border-white/10 pt-10 text-center">
          <p className="text-sm text-neutral-300">
            Mais projetos e experimentos no GitHub
          </p>
          <a
            href={social.github}
            target="_blank"
            rel="noreferrer"
            className="tg-bar-btn mt-5 text-white hover:bg-white hover:text-black"
          >
            <GithubIcon size={15} />
            <span>Acessar GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
