import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TYPE_OPTIONS } from "@/lib/calculator";
import { site } from "@/lib/site";
import type { AanbodData, PrijsData, PrijsRegel } from "@/lib/sjablonen/types";
import { Kop } from "./Kop";
import { ANKER_SLOT } from "./Aanbod";
import { heel } from "./heel";

/* PRIJS ALS OFFERTEBLAD · de prijs staat op een blad papier zoals een
   vakman zijn eigen offerte opmaakt: regel, toelichting, stippellijn,
   bedrag. Regels van soort "calculator" lezen hun label en "vanaf"-prijs
   uit lib/calculator.ts, zodat pagina en calculator nooit uiteenlopen. */

function regel(r: PrijsRegel) {
  if (r.soort === "eigen") return r;
  const t = TYPE_OPTIONS.find((o) => o.id === r.type)!;
  return { label: t.label, toelichting: r.toelichting ?? t.desc, bedrag: t.vanafLabel };
}

export function Prijsblad({ prijs, aanbod }: { prijs: PrijsData; aanbod: AanbodData }) {
  return (
    <section className="relative overflow-hidden bg-g100 py-20 text-ink md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
        <Reveal className="lg:sticky lg:top-32">
          <Eyebrow className="!text-blue">{heel(prijs.eyebrow)}</Eyebrow>
          <Kop regels={prijs.kop} className="mt-5 text-ink" tweedeRegel="text-g600" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-g700">{heel(prijs.intro)}</p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <a
              href={`#${ANKER_SLOT}`}
              className="group inline-flex items-center gap-2 chamf-sm bg-blue px-6 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-150 hover:bg-blue-press"
            >
              {heel(aanbod.knop)}
              <span aria-hidden className="transition-transform duration-150 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            {prijs.link && (
              <Link href={prijs.link.href} className="group inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline">
                {heel(prijs.link.label)}
                <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative bg-paper shadow-[0_2px_0_rgba(0,0,0,0.04),0_40px_80px_-50px_rgba(10,11,16,0.45)]">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-blue" />
            <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 px-6 pb-5 pt-8 sm:px-10">
              <p className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{heel(prijs.bladTitel)}</p>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-g600">{site.name}</p>
            </div>

            <ul className="px-6 sm:px-10">
              {prijs.regels.map((r) => {
                const x = regel(r);
                return (
                  <li key={x.label} className="border-b border-ink/10 py-6">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-body text-lg font-bold leading-snug tracking-normal text-ink">{heel(x.label)}</h3>
                      <span aria-hidden className="mb-1 hidden min-w-8 flex-1 border-b-2 border-dotted border-ink/25 sm:block" />
                      <p className="w-full font-display text-2xl font-extrabold leading-none tracking-tight text-blue sm:w-auto">{heel(x.bedrag)}</p>
                    </div>
                    <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-g700">{heel(x.toelichting)}</p>
                  </li>
                );
              })}
            </ul>

            {prijs.inbegrepen && (
              <div className="px-6 pt-7 sm:px-10">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-g600">{heel(prijs.inbegrepen.kop)}</p>
                <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {prijs.inbegrepen.punten.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[0.95rem] leading-snug text-g800">
                      <span aria-hidden className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 bg-blue" />
                      {heel(p)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="px-6 pb-8 pt-7 text-sm leading-relaxed text-g600 sm:px-10">{heel(prijs.noot)}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
