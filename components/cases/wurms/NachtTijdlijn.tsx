"use client";

import type React from "react";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { tijdlijn } from "@/lib/cases/wurms";
import { CREME, MAANSIKKEL, NACHT, NACHT_DIEP, OUDROZE, STERLICHT, fonkelPad, vlinderLijf, vlinderVleugel } from "./vormen";

/* ============================================================
   De tijdlijn als één nacht.

   Het traject loopt van het eerste telefoontje tot de livegang, en
   de hemel loopt mee: links nachtbruin, rechts het eerste ochtendroze.
   Elk moment is een lichtpunt op een dunne, doorlopende lijn. Een
   fonkeling in oudroze = Natalie of Marcel deed iets; een kleine ster
   = wij aan het werk. De vlinder (alleen omlijnd) vliegt over de lijn
   naar het moment dat je bekijkt.

   Breed scherm: de hemel ligt, met de lijn van linksonder naar
   rechtsboven. Telefoon: de nacht loopt van boven naar beneden en elk
   moment klapt open op zijn eigen plek.
   Tik of beweeg over een ster; met de pijltjes loop je erdoorheen.
   ============================================================ */

const AANTAL = tijdlijn.length;
const START = Math.max(0, tijdlijn.findIndex((m) => m.d === "4 dec")); // de livegang

/* ── de liggende hemel ── */
const B = 1000;
const H = 420;
const PER = 10; // tussenpunten per moment, voor een vloeiende lijn
const r1 = (n: number) => Math.round(n * 10) / 10;
const LIJN = Array.from({ length: (AANTAL - 1) * PER + 1 }, (_, s) => {
  const t = s / ((AANTAL - 1) * PER);
  return { x: r1(50 + t * 900), y: r1(H * 0.84 - t * H * 0.56 + Math.sin(t * Math.PI * 3) * H * 0.05) };
});
const LIJN_PAD = `M ${LIJN.map((p) => `${p.x} ${p.y}`).join(" L ")}`;
const AFSTAND = LIJN.reduce<number[]>((a, p, s) => {
  a.push(s === 0 ? 0 : a[s - 1] + Math.hypot(p.x - LIJN[s - 1].x, p.y - LIJN[s - 1].y));
  return a;
}, []);
const PUNT = tijdlijn.map((_, i) => ({ ...LIJN[i * PER], deel: AFSTAND[i * PER] / AFSTAND[AFSTAND.length - 1] }));
const lijnY = (x: number) => LIJN[Math.min(LIJN.length - 1, Math.max(0, Math.round(((x - 50) / 900) * (LIJN.length - 1))))].y;

/* verre sterren: vast zaad, alleen boven de lijn, en ze doven naar de ochtend toe */
const VERTE = (() => {
  let zaad = 7;
  const rnd = () => { zaad = (zaad * 9301 + 49297) % 233280; return zaad / 233280; };
  return Array.from({ length: 46 }, () => ({ x: Math.round(rnd() * B), y: Math.round(rnd() * 300), r: r1(0.7 + rnd() * 1.1) }))
    .filter((s) => s.y < lijnY(s.x) - 34 && Math.hypot(s.x - 118, s.y - 84) > 44)
    .map((s) => ({ ...s, o: r1(0.75 * (1 - s.x / (B * 1.15))) }));
})();

function Vlinder({ beweeg, streek }: { beweeg: boolean; streek: number }) {
  const slag = beweeg ? { scaleX: [1, 1, 0.5, 1, 0.66, 1] } : undefined;
  const ritme = { duration: 5.5, times: [0, 0.62, 0.74, 0.86, 0.92, 1], repeat: Infinity, ease: "easeInOut" as const };
  return (
    <g fill="none" stroke={CREME} strokeWidth={streek} strokeLinecap="round" strokeLinejoin="round">
      <motion.path d={vlinderVleugel(1)} style={{ originX: 1, originY: 0.5 }} animate={slag} transition={ritme} />
      <motion.path d={vlinderVleugel(-1)} style={{ originX: 0, originY: 0.5 }} animate={slag} transition={ritme} />
      <path d={vlinderLijf()} />
    </g>
  );
}

export function NachtTijdlijn() {
  const [actief, setActief] = useState(START);
  const reduce = useReducedMotion() ?? false;
  const uid = useId().replace(/:/g, "");
  const sterren = useRef<(HTMLButtonElement | null)[]>([]);
  const rijen = useRef<(HTMLButtonElement | null)[]>([]);
  const a = tijdlijn[actief];
  const p = PUNT[actief];

  const naar = (i: number, focus?: React.RefObject<(HTMLButtonElement | null)[]>) => {
    const n = Math.min(AANTAL - 1, Math.max(0, i));
    setActief(n);
    focus?.current[n]?.focus();
  };
  const toetsen = (lijst: React.RefObject<(HTMLButtonElement | null)[]>) => (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); naar(actief + 1, lijst); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); naar(actief - 1, lijst); }
    if (e.key === "Home") { e.preventDefault(); naar(0, lijst); }
    if (e.key === "End") { e.preventDefault(); naar(AANTAL - 1, lijst); }
  };

  return (
    <div>
      {/* ═══ breed: de liggende hemel met het tekstpaneel ernaast ═══ */}
      <div className="hidden gap-8 md:grid lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-12">
        <div>
          <div
            className="relative overflow-hidden chamf chamf-lg border border-white/10"
            style={{ aspectRatio: `${B} / ${H}`, background: NACHT_DIEP }}
            role="group"
            aria-label={`Tijdlijn van het traject, ${AANTAL} momenten`}
            onKeyDown={toetsen(sterren)}
          >
            <svg viewBox={`0 0 ${B} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <linearGradient id={`${uid}-nacht`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor={NACHT_DIEP} />
                  <stop offset="0.5" stopColor={NACHT} />
                  <stop offset="1" stopColor="#5E4747" />
                </linearGradient>
                <radialGradient id={`${uid}-ochtend`} gradientUnits="userSpaceOnUse" cx={B * 0.9} cy={H * 1.14} r={H * 0.9}>
                  <stop offset="0" stopColor="#EFDDE1" stopOpacity="0.85" />
                  <stop offset="0.4" stopColor={OUDROZE} stopOpacity="0.4" />
                  <stop offset="1" stopColor={OUDROZE} stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`${uid}-gloed`}>
                  <stop offset="0" stopColor={CREME} stopOpacity="0.5" />
                  <stop offset="1" stopColor={CREME} stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width={B} height={H} fill={`url(#${uid}-nacht)`} />
              <rect width={B} height={H} fill={`url(#${uid}-ochtend)`} />

              {VERTE.map((s) => <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill={STERLICHT} opacity={s.o} />)}
              <path d={MAANSIKKEL} transform="translate(118 84) rotate(18) scale(0.6)" fill="#FFF7EC" opacity="0.92" />

              {/* de lijn: dun en doorlopend; het stuk tot nu toe licht op */}
              <path d={LIJN_PAD} fill="none" stroke={CREME} strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <motion.path
                d={LIJN_PAD} fill="none" stroke={CREME} strokeOpacity="0.9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: Math.max(0.001, p.deel) }}
                transition={{ duration: reduce ? 0 : 0.8, ease: "easeInOut" }}
              />

              {/* de momenten */}
              {tijdlijn.map((m, i) => {
                const q = PUNT[i];
                const aan = i === actief;
                return (
                  <g key={m.d} transform={`translate(${q.x} ${q.y})`}>
                    {aan && <circle r="42" fill={`url(#${uid}-gloed)`} />}
                    {aan ? (
                      <path d={fonkelPad(22)} fill={CREME} />
                    ) : m.zelf ? (
                      <path d={fonkelPad(17)} fill={OUDROZE} stroke={NACHT_DIEP} strokeWidth="1" />
                    ) : (
                      <circle r="5.5" fill={STERLICHT} stroke={NACHT_DIEP} strokeWidth="1" />
                    )}
                  </g>
                );
              })}

              {/* de vlinder strijkt neer bij het moment dat je bekijkt */}
              <motion.g
                initial={false}
                animate={{ x: p.x + 9, y: p.y - 27 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 16, mass: 0.9 }}
              >
                <g transform="rotate(18) scale(0.42)">
                  <Vlinder beweeg={!reduce} streek={4.6} />
                </g>
              </motion.g>
            </svg>

            {tijdlijn.map((m, i) => (
              <button
                key={m.d}
                ref={(el) => { sterren.current[i] = el; }}
                type="button"
                onClick={() => setActief(i)}
                onMouseEnter={() => setActief(i)}
                onFocus={() => setActief(i)}
                aria-pressed={i === actief}
                aria-label={`${m.d}: ${m.kop}${m.zelf ? " (Natalie of Marcel aan zet)" : ""}`}
                tabIndex={i === actief ? 0 : -1}
                className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ left: `${(PUNT[i].x / B) * 100}%`, top: `${(PUNT[i].y / H) * 100}%` }}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-g600">
            <span>{tijdlijn[0].d}</span>
            <span>{tijdlijn[AANTAL - 1].d}</span>
          </div>
        </div>

        <div aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={a.d}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="lg:min-h-[11.5rem]"
            >
              <p className="font-display text-sm font-bold tabular-nums" style={{ color: OUDROZE }}>
                {a.d} 2026 · {actief + 1} van {AANTAL}
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-paper">{a.kop}</p>
              <p className="mt-3 text-lg leading-relaxed text-g300">{a.tekst}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => naar(actief + d)}
                disabled={d < 0 ? actief === 0 : actief === AANTAL - 1}
                aria-label={d < 0 ? "Vorig moment" : "Volgend moment"}
                className="grid h-10 w-10 place-items-center chamf-sm border border-[var(--color-line-strong)] text-paper transition-colors hover:border-[#CB96A0] hover:bg-[#CB96A0] hover:text-[#2E231E] disabled:opacity-30 disabled:hover:border-[var(--color-line-strong)] disabled:hover:bg-transparent disabled:hover:text-paper"
              >
                {d < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ telefoon: de nacht van boven naar beneden ═══ */}
      <div
        className="relative overflow-hidden chamf chamf-lg border border-white/10 pb-20 pt-14 md:hidden"
        style={{ background: `linear-gradient(180deg, ${NACHT_DIEP} 0%, ${NACHT} 45%, #6A5052 calc(100% - 5.5rem), #C99AA3 100%)` }}
        onKeyDown={toetsen(rijen)}
      >
        <span aria-hidden className="absolute bottom-16 left-6 top-16 w-px" style={{ background: "rgba(253,250,248,0.32)" }} />
        <svg aria-hidden viewBox="-50 -50 100 100" className="absolute right-5 top-3.5 h-8 w-8 opacity-90">
          <path d={MAANSIKKEL} transform="rotate(18)" fill="#FFF7EC" />
        </svg>
        <ol className="relative">
          {tijdlijn.map((m, i) => {
            const aan = i === actief;
            return (
              <li key={m.d} className="relative">
                <button
                  ref={(el) => { rijen.current[i] = el; }}
                  type="button"
                  onClick={() => setActief(i)}
                  aria-expanded={aan}
                  aria-controls={`${uid}-tekst-${i}`}
                  className="flex min-h-11 w-full items-center pr-14 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                >
                  <span className="grid w-12 shrink-0 place-items-center">
                    <svg aria-hidden viewBox="-16 -16 32 32" className="h-7 w-7">
                      {aan ? (
                        <path d={fonkelPad(14)} fill={CREME} />
                      ) : m.zelf ? (
                        <path d={fonkelPad(10)} fill={OUDROZE} stroke={NACHT_DIEP} strokeWidth="1" />
                      ) : (
                        <circle r="3.6" fill={STERLICHT} stroke={NACHT_DIEP} strokeWidth="1" />
                      )}
                    </svg>
                  </span>
                  <span className="w-[4.7rem] shrink-0 whitespace-nowrap font-display text-[0.78rem] font-extrabold tabular-nums" style={{ color: aan ? CREME : "#E9C7CE" }}>
                    {m.d}
                  </span>
                  <span className="text-[0.95rem] font-semibold leading-snug" style={{ color: aan ? "#ffffff" : "#E4D8D1" }}>
                    {m.kop}
                    {m.zelf && <span className="sr-only"> (Natalie of Marcel aan zet)</span>}
                  </span>
                </button>
                {aan && (
                  <motion.span
                    aria-hidden
                    layoutId={reduce ? undefined : `${uid}-vlinder`}
                    transition={{ type: "spring", stiffness: 70, damping: 16 }}
                    className="pointer-events-none absolute right-4 top-1.5 block h-8 w-8"
                  >
                    <svg viewBox="-70 -70 140 140" className="h-full w-full overflow-visible">
                      <g transform="rotate(18)">
                        <Vlinder beweeg={!reduce} streek={4.5} />
                      </g>
                    </svg>
                  </motion.span>
                )}
                <div id={`${uid}-tekst-${i}`} hidden={!aan} className="pb-3 pl-12 pr-5">
                  {aan && (
                    <motion.div initial={reduce ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                      <p className="text-[0.95rem] leading-relaxed" style={{ color: "#F1E6E1" }}>{m.tekst}</p>
                      <p className="mt-1.5 font-display text-[0.7rem] font-bold tabular-nums" style={{ color: "#E9C7CE" }}>
                        {m.d} 2026 · {i + 1} van {AANTAL}
                      </p>
                    </motion.div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* legenda */}
      <ul className="mt-7 flex flex-col gap-2 text-[0.8rem] text-g400 sm:flex-row sm:flex-wrap sm:gap-x-7">
        <li className="flex items-center gap-2.5">
          <svg aria-hidden viewBox="-12 -12 24 24" className="h-4 w-4 shrink-0"><path d={fonkelPad(11)} fill={OUDROZE} /></svg>
          Natalie of Marcel aan zet
        </li>
        <li className="flex items-center gap-2.5">
          <svg aria-hidden viewBox="-12 -12 24 24" className="h-4 w-4 shrink-0"><circle r="4.5" fill={STERLICHT} /></svg>
          Wij aan het werk
        </li>
        <li className="flex items-center gap-2.5">
          <svg aria-hidden viewBox="-70 -70 140 140" className="h-5 w-5 shrink-0">
            <g transform="rotate(18)"><Vlinder beweeg={false} streek={7} /></g>
          </svg>
          Het moment dat je bekijkt
        </li>
      </ul>
    </div>
  );
}
