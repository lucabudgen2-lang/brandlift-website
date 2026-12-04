"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Zone, ZoekgedragData } from "@/lib/branches/types";
import { Kop } from "./Kop";
import { heel } from "./heel";

/* ============================================================
   ZO ZOEKT JOUW KLANT · de signatuursectie van de branchepagina.

   Een getekende zoekpagina op een telefoon, in de lijnen van
   Brandlift en niet in die van Google. Links de zoekopdrachten
   van deze branche; kies er een en de tekening laat zien wáár op
   de pagina het antwoord vandaan komt: uit het kaartblok (je
   Google-profiel) of uit de gewone resultaten (een pagina op je
   site). Rechts drie aantekeningen, elk op de hoogte van zijn
   eigen zone.

   Wat de tekening bewust NIET beweert:
   - geen echte bedrijven, namen, scores of aantallen reviews;
   - geen positie van een concurrent en geen positie van de lezer;
   - geen klikcijfers of percentages.
   Wat hij wel beweert, en wat dus in de tekst moet staan:
   - het kaartblok toont drie bedrijven, de rest zit achter de
     knop "Meer bedrijven";
   - onder het kaartblok staan de gewone resultaten.
   Sterren zijn omlijnd (geen cijfer), regels zijn draadlijnen.
   ============================================================ */

function Sterren() {
  return (
    <span className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden>
          <path d="M12 3l2.7 5.6 6.1.8-4.4 4.3 1.1 6.1L12 16.9 6.5 19.8l1.1-6.1L3.2 9.4l6.1-.8L12 3z" />
        </svg>
      ))}
    </span>
  );
}

function Speld({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0c-5-6.5-8-10-8-14a8 8 0 1 1 16 0c0 4-3 7.5-8 14z" fill="currentColor" />
      <circle cx="0" cy="-14" r="2.8" fill="#fff" />
    </g>
  );
}

/* Eén aantekening naast de tekening: een haarlijn naar de telefoon, een
   label en een zin. `aan` = deze zone beantwoordt de gekozen zoekopdracht. */
function Aantekening({ label, uitleg, aan, rustig = false }: { label: string; uitleg: string; aan: boolean; rustig?: boolean }) {
  return (
    <div className="relative flex h-full flex-col justify-center py-3 pl-10">
      <span
        aria-hidden
        className={`absolute left-0 top-1/2 h-px w-7 transition-colors duration-300 ${aan ? "bg-blue" : "bg-ink/25"} ${rustig ? "border-t border-dashed border-ink/30 bg-transparent" : ""}`}
      />
      <span aria-hidden className={`absolute left-7 top-1/2 h-1.5 w-1.5 -translate-y-1/2 transition-colors duration-300 ${aan ? "bg-blue" : "bg-ink/30"}`} />
      <p className={`font-display font-extrabold leading-tight tracking-tight transition-colors duration-300 ${rustig ? "text-base text-g700" : "text-xl"} ${aan ? "text-blue" : rustig ? "" : "text-ink"}`}>
        {label}
      </p>
      <p className={`mt-1.5 max-w-xs leading-relaxed text-g700 ${rustig ? "text-sm" : "text-[0.95rem]"}`}>{uitleg}</p>
    </div>
  );
}

export function ZoZoektJouwKlant({ data }: { data: ZoekgedragData }) {
  const [index, setIndex] = useState(0);
  const gekozen = data.zoekopdrachten[index];
  const zone: Zone = gekozen.antwoord;

  const zoneKlas = (z: Zone) =>
    `transition-[opacity,background-color,box-shadow] duration-300 ${
      zone === z ? "bg-blue-50 opacity-100 shadow-[inset_0_0_0_2px_var(--color-blue)]" : "opacity-45"
    }`;

  return (
    <section className="on-light relative overflow-hidden py-20 md:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
          <Reveal>
            <Eyebrow>{heel(data.eyebrow)}</Eyebrow>
            <Kop regels={data.kop} className="mt-5 text-ink" tweedeRegel="text-g600" />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-lg text-lg leading-relaxed text-g700 lg:justify-self-end">{heel(data.intro)}</p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-[0.9fr_1.5fr] lg:gap-10">
          {/* ── de zoekopdrachten ── */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-g600">{heel(data.lijstKop)}</p>
            {/* Onder lg: de zoekopdrachten als rij knoppen vlak boven het toestel, met
                alleen de uitleg van de gekozen opdracht eronder. Zo zie je de tekening
                veranderen op het moment dat je tikt. Vanaf lg: de volledige lijst. */}
            <ol className="mt-4 flex flex-wrap gap-2 lg:block lg:border-t lg:border-ink/15">
              {data.zoekopdrachten.map((z, i) => {
                const aan = i === index;
                return (
                  <li key={z.term} className="lg:border-b lg:border-ink/15">
                    <button
                      type="button"
                      aria-pressed={aan}
                      onClick={() => setIndex(i)}
                      onMouseEnter={() => setIndex(i)}
                      className={`group relative block rounded-[9px] border px-3.5 py-2.5 text-left transition-colors duration-200 lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:py-5 lg:pl-5 lg:pr-2 ${
                        aan ? "border-blue bg-blue-50" : "border-ink/20 bg-white"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute bottom-5 left-0 top-5 hidden w-[3px] origin-top bg-blue transition-transform duration-300 ease-[var(--ease-brand)] lg:block ${aan ? "scale-y-100" : "scale-y-0"}`}
                      />
                      <span className={`flex items-center gap-2 font-display text-base font-extrabold leading-tight tracking-tight transition-colors duration-200 lg:gap-2.5 lg:text-xl ${aan ? "text-ink" : "text-g700"}`}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className={`shrink-0 ${aan ? "text-blue" : ""}`} aria-hidden>
                          <circle cx="11" cy="11" r="7" />
                          <path d="m21 21-4.3-4.3" />
                        </svg>
                        {heel(z.term)}
                      </span>
                      <span className={`mt-2 hidden text-[0.95rem] leading-relaxed transition-colors duration-200 lg:block ${aan ? "text-g800" : "text-g600"}`}>{heel(z.uitleg)}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p aria-live="polite" className="mt-5 min-h-[4.5rem] border-l-[3px] border-blue pl-4 text-base leading-relaxed text-g800 lg:hidden">
              {heel(gekozen.uitleg)}
            </p>
          </div>

          {/* ── de tekening: telefoon links, aantekeningen rechts, rij voor rij uitgelijnd ── */}
          <div>
            <div className="relative mx-auto grid w-full max-w-[330px] grid-cols-1 md:mx-0 md:max-w-none md:grid-cols-[300px_1fr] lg:grid-cols-[310px_1fr]">
              {/* het toestel: een kader achter de eerste kolom */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-full rounded-[34px] border-[7px] border-s2 bg-paper shadow-[0_50px_90px_-45px_rgba(10,11,16,0.55)] md:w-[300px] lg:w-[310px]"
              />

              {/* zoekbalk */}
              <div className="relative px-[19px] pb-3 pt-7">
                <span aria-hidden className="mx-auto mb-4 block h-1.5 w-16 rounded-full bg-s2" />
                <div className="flex items-center gap-2 rounded-full border border-ink/20 bg-white px-3.5 py-2.5 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.25)]">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className="shrink-0 text-blue" aria-hidden>
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  {/* aria-live: wie de lijst met het toetsenbord bedient, hoort de zoekopdracht wisselen */}
                  <span aria-live="polite" className="min-w-0 flex-1 truncate text-[0.82rem] font-semibold text-ink">
                    {heel(gekozen.term)}
                  </span>
                  <span aria-hidden className="h-3.5 w-px animate-pulse bg-blue" />
                </div>
              </div>
              <span className="hidden md:block" />

              {/* zone 1 · het kaartblok */}
              <div className="relative px-[19px] py-1.5">
                <div className={`rounded-[12px] p-2.5 ${zoneKlas("kaartblok")}`}>
                  <svg viewBox="0 0 240 86" className="block h-auto w-full rounded-[8px] bg-g100 text-blue" fill="none" aria-hidden>
                    <path d="M0 58 70 40 128 52 240 24M84 0 100 86M178 0 164 86M0 20 240 70" stroke="#c7c9d3" strokeWidth="2" />
                    <path d="M0 58 70 40 128 52 240 24" stroke="#fff" strokeWidth="5" />
                    <Speld x={62} y={38} />
                    <Speld x={132} y={62} />
                    <Speld x={188} y={36} />
                  </svg>
                  <ul className="mt-1 text-ink/45">
                    {["62%", "48%", "56%"].map((w) => (
                      <li key={w} className="flex items-center justify-between gap-3 border-b border-ink/10 py-2.5">
                        <span className="flex flex-1 flex-col gap-1.5">
                          <span className="block h-2 rounded-full bg-ink/70" style={{ width: w }} />
                          <span className="flex items-center gap-2">
                            <Sterren />
                            <span className="block h-1 w-10 rounded-full bg-current" />
                          </span>
                        </span>
                        <span className="h-6 w-6 shrink-0 rounded-full border border-current" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="hidden md:block">
                <Aantekening label={data.zones.kaartblok.label} uitleg={data.zones.kaartblok.uitleg} aan={zone === "kaartblok"} />
              </div>

              {/* de knop: wie niet bij de eerste drie staat */}
              <div className="relative self-center px-[19px] py-1.5">
                <div className="mx-2.5 flex items-center justify-center gap-2 rounded-full border border-dashed border-ink/35 px-3 py-2 text-[0.74rem] font-semibold text-g700">
                  Meer bedrijven
                  <span aria-hidden>→</span>
                </div>
              </div>
              <div className="hidden md:block">
                <Aantekening label={data.zones.rest.label} uitleg={data.zones.rest.uitleg} aan={false} rustig />
              </div>

              {/* zone 2 · de gewone resultaten */}
              <div className="relative px-[19px] pb-9 pt-1.5">
                <div className={`rounded-[12px] p-2.5 ${zoneKlas("pagina")}`}>
                  <ul className="text-ink/35">
                    {["74%", "60%", "68%"].map((w, i) => (
                      <li key={w} className={`flex flex-col gap-1.5 py-2.5 ${i > 0 ? "border-t border-ink/10" : ""}`}>
                        <span className="flex items-center gap-1.5">
                          <span className="h-3 w-3 rounded-full border border-current" />
                          <span className="block h-1 w-20 rounded-full bg-current" />
                        </span>
                        <span className="block h-2 rounded-full bg-blue" style={{ width: w }} />
                        <span className="block h-1 w-full rounded-full bg-current" />
                        <span className="block h-1 w-4/5 rounded-full bg-current" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="hidden md:block">
                <Aantekening label={data.zones.pagina.label} uitleg={data.zones.pagina.uitleg} aan={zone === "pagina"} />
              </div>
            </div>

            {/* op mobiel staan de aantekeningen onder het toestel, in de volgorde van de tekening */}
            <dl className="mt-8 border-t border-ink/15 md:hidden">
              {([
                ["kaartblok", data.zones.kaartblok],
                ["rest", data.zones.rest],
                ["pagina", data.zones.pagina],
              ] as const).map(([k, z]) => (
                <div key={k} className="border-b border-ink/15 py-4">
                  <dt className={`font-display text-lg font-extrabold leading-tight tracking-tight ${k === zone ? "text-blue" : "text-ink"}`}>{heel(z.label)}</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-g700">{heel(z.uitleg)}</dd>
                </div>
              ))}
            </dl>

            {data.bijschrift && <p className="mt-8 max-w-xl text-sm leading-relaxed text-g600">{heel(data.bijschrift)}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}
