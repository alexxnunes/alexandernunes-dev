import { Mail } from "lucide-react";
import { useRef, type CSSProperties, type MouseEvent } from "react";
import heroImg from "../assets/alex-studio-v2.jpg";
import { portfolioData } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./icons";

const delay = (ms: number): CSSProperties => ({
  ["--delay" as string]: `${ms}ms`,
});

export function Hero() {
  const { profile, social } = portfolioData;
  const tiltRef = useRef<HTMLDivElement>(null);

  function handlePortraitMove(e: MouseEvent<HTMLDivElement>) {
    const el = tiltRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
  }

  function resetTilt() {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#d7d7d7] pt-24 pb-0 lg:min-h-screen lg:py-0"
    >
      {/* Signature Tomasz Gajda Diagonal Black Split (Desktop) */}
      <div
        aria-hidden="true"
        className="hero-diagonal-enter pointer-events-none absolute inset-y-0 right-0 hidden w-[53%] bg-black lg:block xl:w-[49%]"
        style={{
          clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      >
        <div
          className="h-full w-full opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Side: Name (unbroken line), Role, Short Summary & 3 Social Tiles */}
        <div className="px-6 sm:px-10 lg:col-span-6 lg:px-0 lg:pr-4 xl:col-span-7">
          <p
            style={delay(60)}
            className="hero-cascade font-display text-lg font-bold text-neutral-900 sm:text-2xl"
          >
            {profile.greeting}
          </p>

          <h1
            style={delay(150)}
            className="hero-cascade mt-3 font-display text-[clamp(1.45rem,2.35vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-black sm:whitespace-nowrap"
          >
            {profile.name}
          </h1>

          <p
            style={delay(230)}
            className="hero-cascade mt-3.5 font-display text-base font-bold text-neutral-800 sm:text-lg"
          >
            {profile.role}
          </p>

          <p
            style={delay(290)}
            className="hero-cascade mt-2 max-w-[44ch] text-sm leading-relaxed text-neutral-600 sm:text-[15px]"
          >
            {profile.heroSummary}
          </p>

          {/* 3 Iconic Tomasz Gajda Square Social Tiles */}
          <div
            style={delay(360)}
            className="hero-cascade mt-9 flex items-center gap-5 sm:mt-12"
          >
            <a
              href={`mailto:${social.email}`}
              aria-label="Enviar e-mail"
              title={social.email}
              className="tg-social-tile inline-flex h-12 w-12 items-center justify-center rounded-[4px] sm:h-[54px] sm:w-[54px]"
            >
              <Mail size={22} />
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="tg-social-tile inline-flex h-12 w-12 items-center justify-center rounded-[4px] sm:h-[54px] sm:w-[54px]"
            >
              <GithubIcon size={22} />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="tg-social-tile inline-flex h-12 w-12 items-center justify-center rounded-[4px] sm:h-[54px] sm:w-[54px]"
            >
              <LinkedinIcon size={22} />
            </a>
          </div>
        </div>

        {/* Right Side: Clean Standalone Portrait Front & Center + Mobile Inclined Black Band */}
        <div className="relative flex justify-center pt-14 pb-16 lg:col-span-6 lg:justify-end lg:py-0 xl:col-span-5">
          {/* Mobile diagonal black backdrop behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-0 bg-black lg:hidden"
            style={{
              clipPath: "polygon(0 12%, 100% 0, 100% 100%, 0 100%)",
            }}
          />

          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetTilt}
            className="portrait-enter relative z-10"
          >
            <div ref={tiltRef} className="portrait-tilt">
              <div className="portrait-float relative">
                {/* Crisp offset geometric border frame behind photo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3.5 -bottom-3.5 h-full w-full border-2 border-white/30"
                />

                <div className="relative overflow-hidden bg-black shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)]">
                  <img
                    src={heroImg}
                    alt={profile.name}
                    className="h-[340px] w-[265px] object-cover object-top transition-transform duration-500 hover:scale-[1.03] sm:h-[410px] sm:w-[315px] lg:h-[460px] lg:w-[350px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#em-producao"
        aria-label="Rolar para baixo"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-neutral-600 transition-colors hover:text-black lg:flex"
      >
        <span className="h-7 w-[1.5px] overflow-hidden bg-neutral-400">
          <span className="block h-3 w-full animate-bounce bg-black" />
        </span>
      </a>
    </section>
  );
}
