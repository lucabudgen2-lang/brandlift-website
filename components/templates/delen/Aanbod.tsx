import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { GroeigesprekForm } from "@/components/forms/GroeigesprekForm";
import { caseEykelenboom } from "@/lib/site";
import type { AanbodData, SlotData } from "@/lib/sjablonen/types";
import { Kop } from "./Kop";
import { heel } from "./heel";

/* ============================================================
   HET AANBOD · alle CTA's van de sjablonen op één plek.
   Knoptekst en ondertitel komen uit data (AanbodData). Het enige
   klantresultaat dat bij een knop mag staan, is het Eykelenboom-
   cijfer; dat staat hier één keer en komt uit lib/site.ts, zodat
   niemand het ergens los kan overtypen of er een ander cijfer naast
   kan zetten.
   ============================================================ */

/** Anker van het formulier in de hero. */
export const ANKER_HERO = "analyse";
/** Anker van het formulier in het slot. */
export const ANKER_SLOT = "analyse-slot";

const formulierAanbod = (a: AanbodData) => ({ naam: a.naam, ...a.formulier });

/* "Hovenier Eykelenboom: van 2 naar 24 aanvragen per maand", met link naar de case. */
export function EykelenboomCijfer({ tone = "dark", className = "" }: { tone?: "dark" | "light" | "blauw"; className?: string }) {
  const { from, to } = caseEykelenboom.stat;
  const kleur = tone === "dark" ? "text-g300 hover:text-paper" : tone === "light" ? "text-g700 hover:text-ink" : "text-white/85 hover:text-white";
  const cijfer = tone === "dark" ? "text-paper" : tone === "light" ? "text-ink" : "text-white";
  return (
    <Link
      href={`/cases/${caseEykelenboom.slug}`}
      className={`group inline-flex flex-wrap items-baseline gap-x-1.5 text-sm leading-snug transition-colors ${kleur} ${className}`}
    >
      <span>{caseEykelenboom.client}:</span>
      <span className={`font-semibold ${cijfer}`}>
        van {from} naar {to} aanvragen per maand
      </span>
      <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

/* De twee knoppen onder de herotekst: hoofdaanbod (naar het formulier) en
   de tweede optie (groeigesprek, opent de bestaande pop-up). */
export function AanbodKnoppen({ aanbod, anker = ANKER_HERO }: { aanbod: AanbodData; anker?: string }) {
  return (
    <div>
      <div className="flex flex-col gap-x-6 gap-y-4 sm:flex-row sm:items-center">
        <a
          href={`#${anker}`}
          className="group inline-flex items-center justify-center gap-2 chamf-sm bg-blue px-6 py-4 text-[0.95rem] font-semibold text-white transition-colors duration-150 hover:bg-blue-press"
        >
          {heel(aanbod.knop)}
          <span aria-hidden className="transition-transform duration-150 group-hover:translate-y-0.5">
            ↓
          </span>
        </a>
        <Link
          href={aanbod.tweede.href}
          className="group inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-g100 underline decoration-white/25 underline-offset-[6px] transition-colors hover:decoration-white"
        >
          {heel(aanbod.tweede.knop)}
          <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
      <p className="mt-3 text-sm text-g500">{heel(aanbod.ondertitel)}</p>
      {aanbod.toonEykelenboom && <EykelenboomCijfer className="mt-2" />}
    </div>
  );
}

/* Het formulier in de hero: een vel papier op de donkere hero, met wat je
   krijgt erboven. Zelfde formulier als in het slot, alleen andere id's. */
export function FormulierPaneel({ aanbod, id = ANKER_HERO, idPrefix = "hero-" }: { aanbod: AanbodData; id?: string; idPrefix?: string }) {
  return (
    <div id={id} className="on-light scroll-mt-28 overflow-hidden chamf chamf-lg shadow-[0_50px_120px_-50px_rgba(1,48,253,0.65)]">
      <div className="border-b border-ink/10 bg-blue-50 px-6 py-5 sm:px-8">
        <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink sm:text-2xl">{heel(aanbod.naam)}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-g700">{heel(aanbod.formulier.kop)}</p>
      </div>
      <div className="px-6 py-6 sm:px-8 sm:py-7">
        <GroeigesprekForm variant="bare" tone="light" aanbod={formulierAanbod(aanbod)} idPrefix={idPrefix} />
        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-ink/10 pt-4 text-sm text-g700">
          Liever bellen?
          <PhoneLink className="inline-flex items-center gap-1.5 font-semibold text-blue hover:underline" iconSize={14} />
        </p>
      </div>
    </div>
  );
}

/* SLOT · het blauwe moment. Links wat je krijgt en de tweede optie, rechts
   hetzelfde formulier op papier. */
export function SlotCta({ slot, aanbod }: { slot: SlotData; aanbod: AanbodData }) {
  return (
    <section className="relative overflow-hidden bg-blue py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-blue-press [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] lg:block" />

      <Container className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow !text-white/80">{heel(slot.eyebrow)}</p>
            <Kop regels={slot.kop} className="mt-5" tweedeRegel="text-white/70" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{heel(slot.tekst)}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-9 max-w-xl border-t border-white/25">
              {aanbod.punten.map((p) => (
                <li key={p} className="flex items-start gap-4 border-b border-white/25 py-4 text-base font-medium leading-snug text-white">
                  <span aria-hidden className="mt-[0.45rem] h-2 w-2 shrink-0 bg-white" />
                  {heel(p)}
                </li>
              ))}
            </ul>
            {aanbod.toonEykelenboom && <EykelenboomCijfer tone="blauw" className="mt-5" />}
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-col gap-x-8 gap-y-4 sm:flex-row sm:items-center">
              <Link
                href={aanbod.tweede.href}
                className="group inline-flex items-center justify-center gap-2 chamf-sm border border-white/50 px-6 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-blue"
              >
                {heel(aanbod.tweede.knop)}
                <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
              <PhoneLink className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-white hover:underline" />
            </div>
            <p className="mt-3 text-sm text-white/75">{heel(aanbod.tweede.ondertitel)}</p>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div id={ANKER_SLOT} className="on-light scroll-mt-28 overflow-hidden chamf chamf-lg shadow-[0_50px_100px_-40px_rgba(0,0,0,0.55)]">
            <div className="border-b border-ink/10 px-6 py-5 sm:px-8">
              <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink sm:text-2xl">{heel(aanbod.naam)}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-g700">{heel(aanbod.ondertitel)}</p>
            </div>
            <div className="px-6 py-6 sm:px-8 sm:py-7">
              <GroeigesprekForm variant="bare" tone="light" aanbod={formulierAanbod(aanbod)} idPrefix="slot-" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
