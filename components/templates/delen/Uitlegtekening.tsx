"use client";

import { useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Onderdeel, PaginaDeel, ProfielDeel, TekeningData } from "@/lib/diensten/types";
import { Kop } from "./Kop";
import { heel } from "./heel";

/* ============================================================
   UITLEGTEKENING · de signatuursectie van de dienstpagina.

   Brandlift tekent wat het oplevert. Een dienst van een webbureau
   is voor een vakman onzichtbaar ("lokale SEO", "een profiel"), dus
   de pagina laat het ding zelf zien als werktekening: de doorsnede
   van een pagina, de anatomie van een Google-profiel, of twee
   platen voor en na. Welke tekening en welke onderdelen: dat komt
   uit de data van de dienst.

   Regels van de tekening (claimtaal):
   - Alleen onderdelen die in de data staan worden getekend; er
     staat dus niets op de tekening waar de tekst niets over zegt.
   - De volgorde is die van het echte ding, niet die van de data.
   - Draadlijnen, geen inhoud: geen namen, geen scores, geen
     getallen. Sterren zijn omlijnd, niet gevuld (geen cijfer).
   - Elk label is een woord uit de eigen tekst van de pagina.
   - Alles staat er zonder JavaScript; aanwijzen licht alleen bij.
   ============================================================ */

/* ── draadprimitieven: tekenen in currentColor ── */
function Lijn({ w, dik = false }: { w: string; dik?: boolean }) {
  return <span className={`block rounded-full bg-current ${dik ? "h-2" : "h-1"}`} style={{ width: w }} />;
}
function Arcering({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block rounded-[5px] border border-current ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 7px)" }}
    />
  );
}
function Sterren() {
  return (
    <span className="flex gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
          <path d="M12 3l2.7 5.6 6.1.8-4.4 4.3 1.1 6.1L12 16.9 6.5 19.8l1.1-6.1L3.2 9.4l6.1-.8L12 3z" />
        </svg>
      ))}
    </span>
  );
}

const PAGINA_VOLGORDE: PaginaDeel[] = ["kop", "formulier", "reviews", "diensten", "project", "prijs", "vragen", "contact"];
const PROFIEL_VOLGORDE: ProfielDeel[] = ["naam", "categorie", "reviews", "knoppen", "fotos", "diensten", "tijden", "werkgebied", "berichten"];

function draadPagina(deel: PaginaDeel): ReactNode {
  switch (deel) {
    case "kop":
      return (
        <span className="flex flex-col gap-1.5">
          <Lijn dik w="78%" />
          <Lijn dik w="52%" />
          <span className="mt-1 flex flex-col gap-1.5">
            <Lijn w="92%" />
            <Lijn w="66%" />
          </span>
        </span>
      );
    case "formulier":
      return (
        <span className="flex flex-col gap-1.5">
          <span className="block h-5 rounded-[5px] border border-current" />
          <span className="block h-5 rounded-[5px] border border-current" />
          <span className="block h-5 w-1/2 rounded-[5px] bg-current" />
        </span>
      );
    case "reviews":
      return (
        <span className="flex items-center gap-3">
          <Sterren />
          <Lijn w="34%" />
        </span>
      );
    case "diensten":
      return (
        <span className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="flex aspect-[4/3] flex-col justify-end gap-1 rounded-[5px] border border-current p-1.5">
              <Lijn w="70%" />
            </span>
          ))}
        </span>
      );
    case "project":
      return (
        <span className="flex flex-col gap-2">
          <Arcering className="h-16" />
          <Lijn w="46%" />
        </span>
      );
    case "prijs":
      return (
        <span className="flex flex-col gap-2.5">
          {["44%", "58%"].map((w) => (
            <span key={w} className="flex items-center gap-2">
              <Lijn w={w} />
              <span className="h-px flex-1 border-b border-dotted border-current" />
              <span className="block h-2 w-9 rounded-full bg-current" />
            </span>
          ))}
        </span>
      );
    case "vragen":
      return (
        <span className="flex flex-col gap-2">
          {["72%", "58%", "66%"].map((w) => (
            <span key={w} className="flex items-center justify-between gap-2">
              <Lijn w={w} />
              <span className="text-[0.7rem] font-bold leading-none">+</span>
            </span>
          ))}
        </span>
      );
    case "contact":
      return (
        <span className="flex items-center gap-2">
          <span className="block h-6 w-6 shrink-0 rounded-full border border-current" />
          <span className="block h-6 flex-1 rounded-[5px] bg-current" />
        </span>
      );
  }
}

function draadProfiel(deel: ProfielDeel): ReactNode {
  switch (deel) {
    case "naam":
      return (
        <span className="flex flex-col gap-1.5">
          <Lijn dik w="64%" />
          <Lijn w="38%" />
        </span>
      );
    case "categorie":
      return (
        <span className="flex flex-wrap gap-1.5">
          <span className="block h-4 w-[42%] rounded-full bg-current" />
          <span className="block h-4 w-[24%] rounded-full border border-current" />
          <span className="block h-4 w-[22%] rounded-full border border-current" />
        </span>
      );
    case "reviews":
      return (
        <span className="flex items-center gap-3">
          <Sterren />
          <Lijn w="30%" />
        </span>
      );
    case "knoppen":
      return (
        <span className="flex justify-between">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="flex w-10 flex-col items-center gap-1.5">
              <span className="block h-7 w-7 rounded-full border border-current" />
              <Lijn w="80%" />
            </span>
          ))}
        </span>
      );
    case "fotos":
      return (
        <span className="grid grid-cols-[1.4fr_1fr_1fr] gap-1.5">
          <Arcering className="h-14" />
          <Arcering className="h-14" />
          <Arcering className="h-14" />
        </span>
      );
    case "diensten":
      return (
        <span className="flex flex-col gap-2">
          {["60%", "48%", "54%"].map((w) => (
            <span key={w} className="flex items-center justify-between gap-2">
              <Lijn w={w} />
              <span className="text-[0.7rem] font-bold leading-none">›</span>
            </span>
          ))}
        </span>
      );
    case "tijden":
      return (
        <span className="flex items-center gap-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span className="flex flex-1 flex-col gap-1.5">
            <Lijn w="56%" />
            <Lijn w="40%" />
          </span>
        </span>
      );
    case "werkgebied":
      return (
        <svg viewBox="0 0 200 70" className="block h-auto w-full" fill="none" stroke="currentColor" aria-hidden>
          <rect x="0.5" y="0.5" width="199" height="69" rx="5" />
          <path d="M0 48 60 34 110 44 200 22M70 0 84 70M150 0 138 70" strokeWidth="1" opacity="0.6" />
          <path d="M52 14 122 8 162 30 148 58 76 62 40 40Z" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="104" cy="36" r="4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "berichten":
      return (
        <span className="grid grid-cols-[3.25rem_1fr] items-center gap-2.5">
          <Arcering className="h-12" />
          <span className="flex flex-col gap-1.5">
            <Lijn dik w="70%" />
            <Lijn w="92%" />
            <Lijn w="58%" />
          </span>
        </span>
      );
  }
}

/* ── de anatomietekening (pagina of profiel) ── */
function Anatomie<D extends string>({
  onderdelen,
  volgorde,
  draad,
  kader,
}: {
  onderdelen: readonly Onderdeel<D>[];
  volgorde: D[];
  draad: (deel: D) => ReactNode;
  kader: "pagina" | "profiel";
  }) {
  const delen = volgorde.map((d) => onderdelen.find((o) => o.deel === d)).filter((o): o is Onderdeel<D> => !!o);
  const [actief, setActief] = useState<D>(delen[0].deel);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
      {/* de tekening */}
      <div className="lg:sticky lg:top-28">
        <div
          className={`mx-auto w-full max-w-[340px] border border-white/20 bg-s0 p-3 shadow-[0_50px_100px_-50px_rgba(1,48,253,0.6)] ${
            kader === "pagina" ? "rounded-[26px]" : "rounded-[18px]"
          }`}
        >
          {kader === "pagina" ? (
            <div aria-hidden className="mb-3 flex items-center gap-1.5 px-1 pt-1 text-white/30">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-text" />
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              <span className="ml-1.5 h-4 flex-1 rounded-full border border-current" />
            </div>
          ) : (
            <div aria-hidden className="mb-3 flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-white/30">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span className="h-1 w-1/2 rounded-full bg-current" />
            </div>
          )}
          <div className="flex flex-col gap-2">
            {delen.map((o) => {
              const aan = o.deel === actief;
              return (
                <button
                  key={o.deel}
                  type="button"
                  aria-pressed={aan}
                  onClick={() => setActief(o.deel)}
                  onMouseEnter={() => setActief(o.deel)}
                  className={`block w-full rounded-[10px] border px-3 pb-3 pt-2.5 text-left transition-colors duration-200 ${
                    aan ? "border-blue-text bg-blue/20 text-blue-300" : "border-white/[0.14] bg-transparent text-white/30 hover:border-white/30"
                  }`}
                >
                  <span className={`mb-2.5 block text-[0.66rem] font-bold uppercase leading-tight tracking-[0.08em] ${aan ? "text-paper" : "text-g500"}`}>
                    {heel(o.label)}
                  </span>
                  {draad(o.deel)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* de onderdelen bij naam */}
      <ol className="border-t border-[var(--color-line-strong)]">
        {delen.map((o) => {
          const aan = o.deel === actief;
          return (
            <li key={o.deel} className="border-b border-[var(--color-line-strong)]">
              <button
                type="button"
                aria-pressed={aan}
                onClick={() => setActief(o.deel)}
                onMouseEnter={() => setActief(o.deel)}
                className="group relative block w-full py-5 pl-6 pr-2 text-left md:py-6 md:pl-8"
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-5 bottom-5 w-[3px] origin-top bg-blue-text transition-transform duration-300 ease-[var(--ease-brand)] md:top-6 md:bottom-6 ${
                    aan ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <span className={`block font-display text-xl font-extrabold leading-tight tracking-tight transition-colors duration-200 md:text-2xl ${aan ? "text-paper" : "text-g300"}`}>
                  {heel(o.label)}
                </span>
                <span className={`mt-2 block max-w-xl text-base leading-relaxed transition-colors duration-200 ${aan ? "text-g100" : "text-g500"}`}>
                  {heel(o.uitleg)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── twee platen: voor en na, regel voor regel gepaard ── */
function VoorNa({ voor, na, paren }: { voor: string; na: string; paren: readonly { voor: string; na: string }[] }) {
  return (
    <div>
      <div aria-hidden className="hidden lg:grid lg:grid-cols-[1fr_3.5rem_1fr]">
        <p className="rounded-t-[13px] border border-b-0 border-dashed border-white/20 px-7 py-4 font-display text-xl font-extrabold tracking-tight text-g400">{voor}</p>
        <span />
        <p className="rounded-t-[13px] bg-blue px-7 py-4 font-display text-xl font-extrabold tracking-tight text-white">{na}</p>
      </div>
      <ol className="flex flex-col gap-5 lg:gap-0">
        {paren.map((p, i) => {
          const laatste = i === paren.length - 1;
          return (
            <li key={p.na} className="grid lg:grid-cols-[1fr_3.5rem_1fr]">
              <div
                className={`rounded-t-[13px] border border-b-0 border-dashed border-white/20 px-5 py-4 lg:rounded-none lg:border-t-0 lg:px-7 lg:py-5 ${
                  laatste ? "lg:rounded-b-[13px] lg:border-b" : ""
                }`}
              >
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.08em] text-g500 lg:hidden">{voor}</p>
                <p className="mt-1 flex items-start gap-3 text-base leading-relaxed text-g400 lg:mt-0">
                  <span aria-hidden className="mt-[0.55rem] h-2 w-2 shrink-0 border border-g500" />
                  {heel(p.voor)}
                </p>
              </div>
              <span aria-hidden className="hidden items-center justify-center text-lg text-blue-text lg:flex">
                →
              </span>
              <div
                className={`rounded-b-[13px] border border-blue-text/50 bg-blue/20 px-5 py-4 lg:rounded-none lg:border-y-0 lg:px-7 lg:py-5 ${
                  laatste ? "lg:rounded-b-[13px] lg:border-b" : ""
                } ${i > 0 ? "lg:border-t lg:border-t-blue-text/25" : ""}`}
              >
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.08em] text-blue-300 lg:hidden">{na}</p>
                <p className="mt-1 flex items-start gap-3 text-base font-medium leading-relaxed text-paper lg:mt-0">
                  <span aria-hidden className="mt-[0.55rem] h-2 w-2 shrink-0 bg-blue-text" />
                  {heel(p.na)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Uitlegtekening({ data }: { data: TekeningData }) {
  const t = data.tekening;
  return (
    <section className="relative overflow-hidden bg-s1 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
          <Reveal>
            <Eyebrow>{heel(data.eyebrow)}</Eyebrow>
            <Kop regels={data.kop} className="mt-5 text-paper" tweedeRegel="text-g400" />
          </Reveal>
          {data.intro && (
            <Reveal delay={0.08}>
              <p className="max-w-lg text-lg leading-relaxed text-g300 lg:justify-self-end">{heel(data.intro)}</p>
            </Reveal>
          )}
        </div>

        <div className="mt-12 md:mt-16">
          {t.soort === "pagina" && <Anatomie onderdelen={t.onderdelen} volgorde={PAGINA_VOLGORDE} draad={draadPagina} kader="pagina" />}
          {t.soort === "profiel" && <Anatomie onderdelen={t.onderdelen} volgorde={PROFIEL_VOLGORDE} draad={draadProfiel} kader="profiel" />}
          {t.soort === "voor-na" && <VoorNa voor={t.voor} na={t.na} paren={t.paren} />}
        </div>

        {data.bijschrift && <p className="mt-8 max-w-2xl text-sm leading-relaxed text-g500">{heel(data.bijschrift)}</p>}
      </Container>
    </section>
  );
}
