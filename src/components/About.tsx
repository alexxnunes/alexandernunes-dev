import { Award, BadgeCheck, Cloud, Server, Sparkles } from "lucide-react";
import { portfolioData, type Capability } from "../data/portfolioData";
import { Reveal } from "./Reveal";

const capabilityIcons: Record<Capability["icon"], typeof Server> = {
  server: Server,
  sparkles: Sparkles,
  cloud: Cloud,
};

export function GeometricSeparator({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? "#ffffff" : "#000000";
  return (
    <div className="my-12 flex items-center justify-center" aria-hidden="true">
      <svg
        width="170"
        height="16"
        viewBox="0 0 170 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="0" y1="8" x2="62" y2="8" stroke={stroke} strokeWidth="2" />
        <polyline
          points="70,13 78,3 85,13 92,3 100,13"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
          strokeLinejoin="round"
        />
        <line x1="108" y1="8" x2="170" y2="8" stroke={stroke} strokeWidth="2" />
      </svg>
    </div>
  );
}

export function About() {
  const { profile } = portfolioData;

  return (
    <section id="sobre" className="tg-light-section py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal direction="scale" className="text-center">
          <h2 className="tg-section-box text-black">Sobre</h2>
        </Reveal>

        <Reveal
          delay={90}
          className="mx-auto mt-12 max-w-[66ch] space-y-4 text-center"
        >
          {profile.about.map((paragraph, i) => (
            <p
              key={i}
              className="text-sm leading-[1.85] text-neutral-700 sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={140} className="mt-10 flex justify-center">
          <a
            href="#fluxo-ia"
            className="tg-bar-btn text-black hover:bg-black hover:text-white"
          >
            Ver fluxo com IA
          </a>
        </Reveal>

        <Reveal delay={180}>
          <GeometricSeparator />
        </Reveal>

        <div className="mt-6 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {profile.capabilities.map((cap, i) => {
            const Icon = capabilityIcons[cap.icon];
            return (
              <Reveal key={cap.title} delay={i * 100}>
                <div className="group relative pt-4">
                  <Icon
                    size={54}
                    strokeWidth={1.3}
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -left-3 text-black/[0.08] transition-transform duration-500 group-hover:scale-110 group-hover:text-black/[0.14]"
                  />
                  <h3 className="relative z-10 font-display text-base font-bold text-black">
                    {cap.title}
                  </h3>
                  <p className="relative z-10 mt-3 text-sm leading-[1.78] text-neutral-700">
                    {cap.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Credentials strip */}
        <Reveal delay={180}>
          <div className="mt-14 grid gap-4 border-t border-black/15 pt-10 sm:grid-cols-2">
            {profile.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-3.5 border border-black/15 bg-white/70 px-5 py-4 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <BadgeCheck size={20} className="shrink-0 text-black" />
                <div>
                  <p className="text-xs font-semibold text-neutral-600">
                    Certificação
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-black">
                    {cert}
                  </p>
                </div>
              </div>
            ))}
            {profile.awards.map((award) => (
              <div
                key={award}
                className="flex items-center gap-3.5 border border-black/15 bg-white/70 px-5 py-4 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Award size={20} className="shrink-0 text-black" />
                <div>
                  <p className="text-xs font-semibold text-neutral-600">
                    Premiação
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-black">
                    {award}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
