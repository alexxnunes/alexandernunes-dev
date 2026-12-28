import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { Reveal } from "./Reveal";

export function ProductionBanner() {
  const { profile } = portfolioData;

  return (
    <section
      id="em-producao"
      className="relative overflow-hidden bg-[#1d1d1d] py-16 text-white sm:py-20"
    >
      {/* Classic Tomasz Gajda Oversized Geometric Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 -rotate-12 select-none font-display text-[15rem] font-extrabold leading-none tracking-tighter text-white/[0.035] lg:block"
      >
        AN
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal direction="left">
          <h2 className="font-display text-lg font-bold tracking-[0.22em] text-white uppercase sm:text-xl">
            {profile.productionHeadline}
          </h2>

          <p className="mt-5 max-w-[68ch] text-sm leading-[1.85] text-neutral-300 sm:text-[15px]">
            {profile.productionText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#projetos"
              className="tg-bar-btn text-white hover:bg-white hover:text-black"
            >
              Ver projetos
            </a>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tech text-neutral-400">
              <a
                href="https://confeita.online"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>confeita.online</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <span className="text-neutral-600">/</span>
              <a
                href="https://inflint.com.br"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>inflint.com.br</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
