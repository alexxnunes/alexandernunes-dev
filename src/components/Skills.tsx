import type { CSSProperties } from "react";
import { portfolioData } from "../data/portfolioData";
import { techIcons } from "../lib/techIcons";
import { Reveal } from "./Reveal";

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="habilidades"
      className="tg-light-section py-24 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal direction="scale" className="text-center">
          <h2 className="tg-section-box text-black">Habilidades</h2>
        </Reveal>

        <div className="mt-16 space-y-16">
          {skills.map((group) => (
            <div key={group.category}>
              <Reveal direction="left">
                <h3 className="font-display text-base font-bold text-black">
                  {group.category}
                </h3>
              </Reveal>

              <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
                {group.items.map((item, idx) => {
                  const meta = techIcons[item];
                  const Icon = meta?.icon;
                  const style: CSSProperties = {
                    ["--brand-color" as string]: meta?.color ?? "#000000",
                  };

                  return (
                    <Reveal key={item} delay={(idx % 4) * 65}>
                      <div
                        style={style}
                        className="skill-tile flex flex-col items-center gap-3 text-center"
                      >
                        <div className="skill-icon-wrap flex h-16 w-16 items-center justify-center rounded-xl border border-black/10 bg-white/80 text-neutral-800 shadow-[0_6px_18px_-12px_rgba(0,0,0,0.28)]">
                          {Icon && <Icon size={34} />}
                        </div>
                        <span className="font-display text-xs font-semibold text-neutral-800">
                          {item}
                        </span>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
