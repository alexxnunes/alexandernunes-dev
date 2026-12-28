import { portfolioData } from "../data/portfolioData";
import { Reveal } from "./Reveal";

export function Timeline() {
  const { timeline } = portfolioData;

  return (
    <section id="trajetoria" className="bg-[#dcdcdc] py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <Reveal direction="scale" className="text-center">
          <h2 className="tg-section-box text-black">Trajetória</h2>
        </Reveal>

        <ol className="relative mt-16 space-y-8 border-l-2 border-black pl-7 sm:pl-10">
          {timeline.map((item, idx) => (
            <Reveal key={`${item.year}-${idx}`} delay={idx * 100} direction="left">
              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] top-1.5 h-3.5 w-3.5 border-2 border-black bg-[#dcdcdc] sm:-left-[47px]"
                />

                <div className="border border-black/15 bg-white/85 p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="inline-block bg-black px-2.5 py-0.5 font-mono-tech text-xs font-medium text-white">
                    {item.year}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-black">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.8] text-neutral-700">
                    {item.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
