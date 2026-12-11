import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { heel } from "@/components/templates/delen/heel";
import { TYPE_OPTIONS, calcPrice } from "@/lib/calculator";
import { prijsDenHaag, site } from "@/lib/site";

/* PRIJSBLOK HOMEPAGE · "Wat kost een website laten maken in Den Haag?"

   Verhuisd van de vervallen stadspagina (ARCHITECTUUR besluit 1). Zelfde
   familie als het offerteblad van de dienstpagina's: regel, stippellijn,
   bedrag. Elk bedrag en elke regel "zit er altijd in" komt uit
   lib/calculator.ts, zodat dit blok en de calculator nooit uiteenlopen. */
export function PrijsDenHaag() {
  /* Wat er in de eenvoudigste configuratie al in zit. */
  const inbegrepen = calcPrice({ type: "eenvoudig", extras: [], seoUitgebreid: false, beeldKlaar: true }).included;
  const p = prijsDenHaag;

  return (
    <section id="kosten" className="relative overflow-hidden bg-g100 py-20 text-ink md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
        <Reveal className="lg:sticky lg:top-32">
          <Eyebrow className="!text-blue">{p.eyebrow}</Eyebrow>
          <Kop regels={p.kop} className="mt-5 text-ink" tweedeRegel="text-g600" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-g700">{heel(p.intro)}</p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-g700">
            {p.calculator.voor}
            <Link href={p.calculator.href} className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
              {p.calculator.anker}
            </Link>
            {p.calculator.na} {p.gids.voor}
            <Link href={p.gids.href} className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
              {p.gids.anker}
            </Link>
            {p.gids.na}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative bg-paper shadow-[0_2px_0_rgba(0,0,0,0.04),0_40px_80px_-50px_rgba(10,11,16,0.45)]">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-blue" />
            <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 px-6 pb-5 pt-8 sm:px-10">
              <p className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{p.bladTitel}</p>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-g600">{site.name}</p>
            </div>

            <ul className="px-6 sm:px-10">
              {TYPE_OPTIONS.map((t) => (
                <li key={t.id} className="border-b border-ink/10 py-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-body text-lg font-bold leading-snug tracking-normal text-ink">{t.label}</h3>
                    <span aria-hidden className="mb-1 hidden min-w-8 flex-1 border-b-2 border-dotted border-ink/25 sm:block" />
                    <p className="w-full whitespace-nowrap font-display text-2xl font-extrabold leading-none tracking-tight text-blue sm:w-auto">{t.vanafLabel}</p>
                  </div>
                  <p className="mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-g700">{t.desc}</p>
                </li>
              ))}
            </ul>

            <div className="px-6 pt-7 sm:px-10">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-g600">{p.inbegrepenKop}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {inbegrepen.map((punt) => (
                  <li key={punt} className="flex items-start gap-3 text-[0.95rem] leading-snug text-g800">
                    <span aria-hidden className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 bg-blue" />
                    <span>{heel(punt)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="px-6 pb-7 pt-6 text-sm leading-relaxed text-g600 sm:px-10">{p.noot}</p>

            {/* de garantie: groot en als slot van het blad, niet meer als kleine
                regel tussen de noten (homepage-audit-2026-12) */}
            <p className="bg-blue px-6 py-6 font-display text-[1.35rem] font-extrabold leading-[1.2] tracking-tight text-white [text-wrap:balance] sm:px-10 sm:py-7 sm:text-[1.6rem]">
              {p.garantie}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
