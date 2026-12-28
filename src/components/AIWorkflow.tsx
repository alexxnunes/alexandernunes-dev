import { Bot, Cpu, Layers, Server, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { Reveal } from "./Reveal";

const groupIcons = [Terminal, Cpu, Layers, Bot, Server];

export function AIWorkflow() {
  const { aiWorkflow } = portfolioData;
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const el = lineRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setLineVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLineVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="fluxo-ia"
      className="relative overflow-hidden border-y border-white/10 bg-[#141414] py-24 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal direction="scale" className="text-center">
          <h2 className="tg-section-box text-white">Como trabalho com IA</h2>
        </Reveal>

        <Reveal
          delay={80}
          className="mx-auto mt-10 max-w-[68ch] space-y-4 text-center"
        >
          {aiWorkflow.intro.map((paragraph, i) => (
            <p
              key={i}
              className="text-sm leading-[1.85] text-neutral-300 sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        {/* 5-step horizontal pipeline (vertical on mobile) */}
        <div ref={lineRef} className="relative mt-16">
          {/* Animated horizontal connecting line (desktop) */}
          <div
            aria-hidden="true"
            data-visible={lineVisible ? "true" : "false"}
            className="pipeline-line pointer-events-none absolute top-6 right-12 left-12 hidden h-[2px] bg-white/25 lg:block"
          />

          <ol className="relative space-y-6 border-l border-white/20 pl-6 lg:grid lg:grid-cols-5 lg:gap-5 lg:space-y-0 lg:border-l-0 lg:pl-0">
            {aiWorkflow.steps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 90} direction="up">
                <li className="relative flex h-full flex-col lg:items-start">
                  {/* Step node */}
                  <div className="relative z-10 flex items-center gap-3 lg:flex-col lg:items-start">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-white bg-[#141414] font-mono-tech text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black">
                      {item.step}
                    </span>
                    <span className="border border-white/15 bg-[#1d1d1d] px-2.5 py-0.5 font-mono-tech text-[11px] text-neutral-200 lg:mt-4">
                      {item.tool}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.75] text-neutral-300 sm:text-[13px]">
                    {item.detail}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Confirmed tooling groups */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiWorkflow.stack.map((group, idx) => {
            const Icon = groupIcons[idx % groupIcons.length];
            return (
              <Reveal
                key={group.group}
                delay={(idx % 3) * 75}
                className={idx === 1 ? "sm:col-span-2 lg:col-span-2" : undefined}
              >
                <div className="flex h-full flex-col border border-white/12 bg-[#1d1d1d] p-6 transition-colors duration-250 hover:border-white/30">
                  <div className="flex items-center gap-2.5">
                    <Icon size={18} className="shrink-0 text-neutral-300" />
                    <h3 className="font-display text-sm font-bold text-white">
                      {group.group}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-white/12 bg-black/40 px-2.5 py-1 font-mono-tech text-xs text-neutral-200 transition-colors hover:border-white/35 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
