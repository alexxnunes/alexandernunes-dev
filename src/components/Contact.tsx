import { Check, ChevronsUp, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { GeometricSeparator } from "./About";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Contact() {
  const { profile, social } = portfolioData;
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${social.email}`;
    }
  }

  return (
    <>
      <section
        id="contato"
        className="border-t border-black/10 bg-[#f2f2f2] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
          <Reveal direction="scale">
            <h2 className="tg-section-box text-black">Contato</h2>
          </Reveal>

          <Reveal delay={90}>
            <p className="mx-auto mt-10 max-w-[54ch] text-sm leading-[1.85] text-neutral-700 sm:text-[15px]">
              Se quiser conversar sobre um projeto, vaga ou parceria técnica, me chame por e-mail ou pelo LinkedIn.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <GeometricSeparator />
          </Reveal>

          <Reveal delay={180}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${social.email}`}
                className="tg-bar-btn text-black hover:bg-black hover:text-white"
              >
                <Mail size={15} />
                <span>Enviar e-mail</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-black/25 bg-white px-5 py-2.5 font-mono-tech text-xs font-medium text-black transition-all duration-200 hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-white active:scale-95"
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    <span>E-mail copiado</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>{social.email}</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Classic Tomasz Gajda Dark Footer */}
      <footer className="bg-[#1a1a1a] py-14 text-center text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-6">
          <a
            href="#top"
            className="group inline-flex flex-col items-center gap-1.5 font-display text-xs font-bold tracking-[0.22em] text-white uppercase transition-opacity hover:opacity-80"
          >
            <ChevronsUp
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
            <span>Voltar ao topo</span>
          </a>

          <div className="mt-8 flex items-center gap-6">
            <a
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={`mailto:${social.email}`}
              aria-label="E-mail"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              <Mail size={18} />
            </a>
          </div>

          <p className="mt-8 text-xs tracking-wide text-neutral-300">
            © {year} {profile.name}
          </p>
        </div>
      </footer>
    </>
  );
}
