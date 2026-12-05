"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { rasters } from "@/lib/cases/wurms";
import { OUDROZE } from "./vormen";

/* ============================================================
   De rankmap van Wurms: een raster van 11 bij 11 rond de vestiging
   in Ypenburg. Linksboven ligt de Noordzee; daar is niet gemeten.
   Die vakjes tekenen we als water, zodat de kust van Den Haag in het
   raster verschijnt en er 106 meetpunten op het land overblijven.

   Schakel tussen de termen: op de drie woorden voor hun vak alleen
   thuis in de top 3, op crematie en stervensbegeleiding nergens.
   Waarden letterlijk uit lib/cases/wurms.ts (meting 5 okt 2026).
   Blauw = de positie (zoals bij de andere cases), oudroze = hun adres.
   ============================================================ */

const N = 11;
const C = 10; // één vakje in de viewBox
const MIDDEN = 5;
const ZEE = "#7FA3B5";

function kleur(p: number) {
  if (p === 0) return { bg: "rgba(255,255,255,0.04)", rand: "rgba(255,255,255,0.07)", fg: "#6e7488" };
  if (p <= 3) return { bg: "#0130FD", rand: "rgba(91,120,255,0.6)", fg: "#ffffff" };
  if (p <= 10) return { bg: "rgba(1,48,253,0.38)", rand: "rgba(91,120,255,0.3)", fg: "#ffffff" };
  return { bg: "rgba(1,48,253,0.14)", rand: "rgba(255,255,255,0.1)", fg: "#c7c9d3" };
}

/* De zee is in elk raster hetzelfde: per rij het aantal vakjes vanaf links. */
const zeePerRij = rasters[0].grid.map((rij) => rij.filter((p) => p < 0).length);
const PUNTEN = N * N - zeePerRij.reduce((a, b) => a + b, 0);
const zeePad = (() => {
  const p: [number, number][] = [[0, 0]];
  let r = 0;
  for (; r < N && zeePerRij[r] > 0; r++) {
    p.push([zeePerRij[r] * C, r * C], [zeePerRij[r] * C, (r + 1) * C]);
  }
  p.push([0, r * C]);
  return `M ${p.map(([x, y]) => `${x} ${y}`).join(" L ")} Z`;
})();
const golf = (x: number, y: number) => `M ${x} ${y} q 1.5 -1.3 3 0 t 3 0`;
const GOLVEN = [golf(25, 6), golf(8, 24), golf(20, 27), golf(5, 36), golf(2, 52)];

const LEGENDA = [
  { p: 2, l: "Top 3: in het kaartje bovenaan" },
  { p: 6, l: "Plek 4 tot 10" },
  { p: 15, l: "Plek 11 tot 20" },
  { p: 0, l: "Niet in de top 20" },
];

export function KustRaster() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = rasters[i];
  const leeg = r.top3 === 0;

  const kies = (k: number) => {
    const n = (k + rasters.length) % rasters.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="chamf chamf-lg border border-[var(--color-line-strong)] bg-s1/70 p-5 backdrop-blur-sm sm:p-7 md:p-9">
      <div
        role="tablist"
        aria-label="Zoekterm"
        className="flex flex-wrap gap-2"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); kies(i + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); kies(i - 1); }
        }}
      >
        {rasters.map((x, k) => (
          <button
            key={x.term}
            ref={(el) => { tabs.current[k] = el; }}
            id={`kust-tab-${k}`}
            role="tab"
            type="button"
            aria-selected={k === i}
            aria-controls="kust-paneel"
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
            className={`chamf-sm border px-3.5 py-2 text-sm font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white ${
              k === i ? "border-blue bg-blue text-white" : "border-[var(--color-line-strong)] text-g300 hover:text-paper"
            }`}
          >
            {x.term}
          </button>
        ))}
      </div>

      <div
        id="kust-paneel"
        role="tabpanel"
        aria-labelledby={`kust-tab-${i}`}
        className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-center md:gap-10"
      >
        {/* het raster, met de kust */}
        <div className="mx-auto w-full max-w-[460px]">
          <svg
            viewBox={`-1 -1 ${N * C + 2} ${N * C + 2}`}
            className="block h-auto w-full font-display"
            role="img"
            aria-label={`Rankmap voor ${r.term}: in de top 3 op ${r.top3} van de ${PUNTEN} meetpunten, in de top 20 op ${r.top20} punten. Linksboven ligt de zee, daar is niet gemeten.`}
          >
            {/* de zee */}
            <path d={zeePad} fill={ZEE} fillOpacity={0.13} stroke={ZEE} strokeOpacity={0.4} strokeWidth={0.5} strokeLinejoin="round" />
            <g fill="none" stroke={ZEE} strokeOpacity={0.45} strokeWidth={0.45} strokeLinecap="round">
              {GOLVEN.map((d) => <path key={d} d={d} />)}
            </g>
            <text x={4} y={14.5} fontSize={3.4} fontWeight={700} letterSpacing={0.5} fill={ZEE} fillOpacity={0.85}>
              NOORDZEE
            </text>

            {/* de meetpunten */}
            {r.grid.map((rij, y) =>
              rij.map((p, x) => {
                if (p < 0) return null;
                const c = kleur(p);
                return (
                  <motion.g
                    key={`${i}-${x}-${y}`}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35, delay: reduce ? 0 : (Math.abs(x - MIDDEN) + Math.abs(y - MIDDEN)) * 0.03 }}
                  >
                    <rect x={x * C + 0.6} y={y * C + 0.6} width={C - 1.2} height={C - 1.2} rx={1.4} fill={c.bg} stroke={c.rand} strokeWidth={0.35} />
                    {p === 0 ? (
                      <circle cx={x * C + C / 2} cy={y * C + C / 2} r={0.55} fill={c.fg} />
                    ) : (
                      <text x={x * C + C / 2} y={y * C + C / 2} dy="0.36em" textAnchor="middle" fontSize={4.2} fontWeight={800} fill={c.fg}>
                        {p}
                      </text>
                    )}
                  </motion.g>
                );
              }),
            )}

            {/* de vestiging in Ypenburg */}
            <rect x={MIDDEN * C - 0.4} y={MIDDEN * C - 0.4} width={C + 0.8} height={C + 0.8} rx={2} fill="none" stroke={OUDROZE} strokeWidth={1.1} />
            {!reduce && (
              <motion.rect
                x={MIDDEN * C - 2} y={MIDDEN * C - 2} width={C + 4} height={C + 4} rx={3}
                fill="none" stroke={OUDROZE} strokeWidth={0.6}
                animate={{ opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </svg>
          <div className="mt-3 flex justify-between text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-g600">
            <span>West</span>
            <span style={{ color: OUDROZE }}>◆ Ypenburg</span>
            <span>Oost</span>
          </div>
        </div>

        {/* de uitleg */}
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-g500">In de top 3 van Google Maps</p>
          <motion.p
            key={r.term}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-1 whitespace-nowrap font-display text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl ${leeg ? "text-g500" : "text-paper"}`}
          >
            {r.top3} van {PUNTEN}
          </motion.p>
          <p className="mt-2 text-sm leading-relaxed text-g500">
            meetpunten. In de top 20 op {r.top20 === 0 ? "geen enkel punt" : `${r.top20} punten`}.
            <br />
            {r.volume.toLocaleString("nl-NL")} zoekopdrachten per maand op “{r.zoekzin}”.
          </p>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-g300">{r.tekst}</p>

          <ul className="mt-6 space-y-2 text-[0.8rem] text-g400">
            {LEGENDA.map((x) => (
              <li key={x.l} className="flex items-center gap-2.5">
                <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-[3px] border" style={{ background: kleur(x.p).bg, borderColor: kleur(x.p).rand }} />
                {x.l}
              </li>
            ))}
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-[3px] border-2" style={{ borderColor: OUDROZE }} />
              Hun vestiging in Ypenburg
            </li>
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-[3px] border" style={{ background: "rgba(127,163,181,0.2)", borderColor: "rgba(127,163,181,0.45)" }} />
              Zee: daar is niet gemeten
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
