import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { WerkwijzeData } from "@/lib/sjablonen/types";
import { Kop } from "./Kop";
import { heel } from "./heel";

/* WERKWIJZE ALS DRAAIBOEK · per stap twee kolommen: wat wij doen en wat we
   van jou nodig hebben. Dat is de vraag die een vakman bij een bureau
   werkelijk heeft ("hoeveel tijd kost mij dit?"), dus de vorm volgt de
   inhoud: een draaiboek, geen rij genummerde kaarten.

   De rail links vult zich met het scrollen waar de browser dat kan
   (animation-timeline, zie globals.css .draaiboek-vul). Zonder die steun
   staat hij gewoon vol: de beweging is een extraatje. */
export function Draaiboek({ werkwijze }: { werkwijze: WerkwijzeData }) {
  return (
    <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
          <Reveal>
            <Eyebrow>{heel(werkwijze.eyebrow)}</Eyebrow>
            <Kop regels={werkwijze.kop} className="mt-5 text-paper" tweedeRegel="text-blue-text" />
          </Reveal>
          {werkwijze.intro && (
            <Reveal delay={0.08}>
              <p className="max-w-lg text-lg leading-relaxed text-g300 lg:justify-self-end">{heel(werkwijze.intro)}</p>
            </Reveal>
          )}
        </div>

        <div className="relative mt-12 md:mt-16">
          {/* kolomkoppen: alleen op groot scherm, op mobiel staan ze per stap */}
          <div aria-hidden className="hidden border-b border-[var(--color-line-strong)] pb-3 lg:grid lg:grid-cols-[2.5rem_0.9fr_1.2fr_1fr] lg:gap-x-8">
            <span />
            <span />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-blue-text">{heel(werkwijze.kolommen.wij)}</span>
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-g500">{heel(werkwijze.kolommen.jij)}</span>
          </div>

          <div className="relative">
            {/* de rail */}
            <span aria-hidden className="absolute bottom-6 left-[7px] top-8 w-px bg-[var(--color-line-strong)] lg:left-[9px]" />
            <span aria-hidden className="draaiboek-vul absolute bottom-6 left-[7px] top-8 w-px origin-top bg-blue-text lg:left-[9px]" />

            <ol>
              {werkwijze.stappen.map((s, i) => (
                <Reveal as="li" key={s.titel} delay={Math.min(i, 4) * 0.04}>
                  <div className="group relative grid grid-cols-[2rem_1fr] gap-x-4 border-b border-[var(--color-line)] py-7 lg:grid-cols-[2.5rem_0.9fr_1.2fr_1fr] lg:gap-x-8 lg:py-8">
                    <span
                      aria-hidden
                      className="relative mt-1.5 h-[15px] w-[15px] border border-blue-text bg-s0 transition-colors duration-200 group-hover:bg-blue lg:h-[19px] lg:w-[19px]"
                    />
                    <div className="lg:pr-4">
                      <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight text-paper md:text-2xl">{heel(s.titel)}</h3>
                      {s.duur && <p className="mt-1.5 text-sm font-medium text-g500">{heel(s.duur)}</p>}
                    </div>
                    <div className="col-start-2 mt-4 lg:col-start-3 lg:mt-0">
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-blue-text lg:hidden">{heel(werkwijze.kolommen.wij)}</p>
                      <p className="mt-1.5 text-base leading-relaxed text-g100 lg:mt-0">{heel(s.wij)}</p>
                    </div>
                    <div className="col-start-2 mt-4 lg:col-start-4 lg:mt-0">
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-g500 lg:hidden">{heel(werkwijze.kolommen.jij)}</p>
                      <p className="mt-1.5 text-base leading-relaxed text-g400 lg:mt-0">{heel(s.jij)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {werkwijze.link && (
          <Reveal delay={0.1}>
            <Link href={werkwijze.link.href} className="group mt-8 flex w-fit items-center gap-2 text-sm font-semibold text-blue-text hover:underline">
              {heel(werkwijze.link.label)}
              <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
