import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { HoofdKnop } from "@/components/sections/home/HoofdKnop";
import { methode } from "@/lib/site";

/* BL-07 · DE BRANDLIFT METHODE · compacte strook voor de homepage.

   Dezelfde zeven stappen en dezelfde teksten als components/sections/
   Methode.tsx (de lange slinger, die op /diensten/website-laten-maken
   blijft staan), maar als één register naast de kop: links wat het is en
   de knop, rechts de stappen aan één doorlopende lijn. Zonder 01 t/m 07:
   de volgorde zit in de lijn, niet in een cijfer. De sectie eindigt met de
   knop, de bewijsregel en de microcopy (homepage-audit-2026-12).

   De knop staat in de HTML ná de stappen (zo leest een telefoon en een
   schermlezer het); op een breed scherm zet het raster hem links onder
   de kop. */
export function MethodeCompact() {
  return (
    <section id="methode" className="relative scroll-mt-24 overflow-hidden bg-s1 py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />

      <Container className="relative grid gap-x-16 gap-y-10 lg:grid-cols-[0.86fr_1.14fr] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1">
          <Reveal>
            <Eyebrow>{methode.eyebrow}</Eyebrow>
          </Reveal>
          <Kop
            regels={["Van groeigesprek", "naar een website die klopt."]}
            as="h2"
            className="mt-5 text-paper"
            tweedeRegel="text-blue-text"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-g300">{methode.intro}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-g500">{methode.aiNote}</p>
          </Reveal>
        </div>

        {/* de zeven stappen aan één lijn */}
        <ol className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-[var(--color-line-strong)]" />
          {methode.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.04}>
              <div className="relative grid gap-x-8 gap-y-1 border-b border-[var(--color-line)] py-4 pl-9 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline sm:py-[1.15rem]">
                <span aria-hidden className="absolute left-0 top-[1.45rem] h-[11px] w-[11px] bg-blue sm:top-[1.6rem]" />
                <h3 className="font-display text-lg font-extrabold leading-snug tracking-tight text-paper">{step.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-g300">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1} className="lg:col-start-1 lg:row-start-2 lg:self-end">
          <div className="border-t border-[var(--color-line-strong)] pt-7">
            <p className="mb-5 max-w-sm font-display text-xl font-extrabold leading-snug tracking-tight text-paper">{methode.outro}</p>
            <HoofdKnop />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
