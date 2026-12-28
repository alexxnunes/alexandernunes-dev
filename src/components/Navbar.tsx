import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../lib/cn";

const navLinks = [
  { id: "sobre", label: "Sobre", href: "#sobre" },
  { id: "fluxo-ia", label: "Fluxo IA", href: "#fluxo-ia" },
  { id: "habilidades", label: "Habilidades", href: "#habilidades" },
  { id: "projetos", label: "Projetos", href: "#projetos" },
  { id: "trajetoria", label: "Trajetória", href: "#trajetoria" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "contato"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#111111]/92 py-3.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
          : "bg-transparent py-6",
      )}
    >
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10"
      >
        {/* Geometric Monogram Logo */}
        <a
          href="#top"
          aria-label="Início"
          className={cn(
            "group inline-flex items-center gap-2.5 font-display text-sm font-extrabold tracking-[0.14em] transition-colors duration-300",
            scrolled ? "text-white" : "text-black",
          )}
        >
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center border-[2.5px] text-xs font-extrabold tracking-widest transition-all duration-300 group-hover:rotate-3 group-hover:scale-105",
              scrolled
                ? "border-white text-white group-hover:bg-white group-hover:text-black"
                : "border-black text-black group-hover:bg-black group-hover:text-white",
            )}
          >
            AN
          </span>
        </a>

        {/* Desktop Links (sit cleanly over pure black split at lg+ and dark bar on scroll) */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          <ul className="flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => {
              const active = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative py-1 font-display text-[13px] font-bold tracking-[0.04em] transition-colors",
                      active ? "text-white" : "text-neutral-300 hover:text-white",
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-white transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contato"
            className="rounded-full bg-white px-5 py-2.5 font-display text-xs font-bold tracking-[0.08em] text-black uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-200 hover:shadow-[0_10px_24px_rgba(255,255,255,0.18)] active:scale-95"
          >
            Contato
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden",
            scrolled
              ? "border-white/25 bg-white/5 text-white"
              : "border-black/30 bg-black/5 text-black",
          )}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "overflow-hidden bg-[#141414] transition-all duration-300 lg:hidden",
          open ? "max-h-[420px] border-t border-white/10" : "max-h-0",
        )}
      >
        <ul className="flex flex-col items-center gap-2 px-6 py-6">
          {navLinks.map((link) => (
            <li key={link.id} className="w-full text-center">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 font-display text-sm font-semibold tracking-[0.1em] text-neutral-200 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 w-full text-center">
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="inline-block rounded-full bg-white px-8 py-2.5 font-display text-xs font-bold tracking-[0.12em] text-black uppercase"
            >
              Contato
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
