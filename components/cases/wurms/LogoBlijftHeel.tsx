"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { IMG } from "@/lib/cases/wurms";
import { CREME, NACHT_DIEP, OUDROZE, fonkelPad, vlinderPad, vluchtlijnPad } from "./vormen";

/* ============================================================
   Het logo blijft heel.

   Hun brandbook zegt: het logo niet uit elkaar halen en niet
   omzetten in een lijnontwerp. Dus staat het hier zoals het is, als hun eigen bestand,
   en ernaast, duidelijk los ervan, de drie vormen die wij opnieuw
   tekenden in de geest van het logo: de vlinder, de fonkeling en de
   vluchtlijn. Geen pijlen, geen labels op het logo, geen ontleding.
   De vormen tekenen zich als ze in beeld komen.
   ============================================================ */

const REGELS = [
  "De lijn is dun en loopt door. Hij stopt nergens hard.",
  "Vlinders zijn alleen omlijnd, nooit gevuld.",
  "Ze stijgen op, van linksonder naar rechtsboven.",
];

const LB = 600;
const LH = 160;

export function LogoBlijftHeel() {
  const reduce = useReducedMotion();
  const teken = (duur: number, wacht = 0) => ({
    initial: reduce ? false : ({ pathLength: 0, opacity: 0 } as const),
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "-60px" },
    transition: { pathLength: { duration: duur, delay: wacht, ease: "easeInOut" as const }, opacity: { duration: 0.2, delay: wacht } },
  });
  const lijn = { fill: "none", stroke: OUDROZE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const vak = "chamf border p-5 sm:p-6";
  const vakStijl = { background: NACHT_DIEP, borderColor: "rgba(203,150,160,0.22)" };
  const kopje = "text-[0.7rem] font-bold uppercase tracking-[0.12em]";

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-0">
        {/* van hen: het logo, heel */}
        <div className="lg:pr-12">
          <p className={`${kopje} text-g500`}>Van hen · het logo, zoals het is</p>
          <figure className="mt-4">
            <div className="chamf chamf-lg px-7 py-9 sm:px-12 sm:py-12" style={{ background: CREME }}>
              <Image
                src={`${IMG}/logo-kleur.png`}
                alt="Het logo van Wurms Uitvaartzorg"
                width={900}
                height={598}
                sizes="(min-width: 1024px) 420px, 80vw"
                className="mx-auto block h-auto w-full max-w-[420px]"
              />
            </div>
            <figcaption className="mt-4 text-[0.95rem] leading-relaxed text-g400">
              Hun eigen bestand, onaangeroerd. Hun brandbook vraagt om het logo niet uit elkaar te halen en niet om te
              zetten in een lijnontwerp. Dat hebben we dus ook niet gedaan.
            </figcaption>
          </figure>
        </div>

        {/* van ons: drie losse vormen */}
        <div className="border-t border-[var(--color-line-strong)] pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <p className={kopje} style={{ color: OUDROZE }}>Van ons · drie vormen, opnieuw getekend</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className={`${vak} flex gap-5 sm:block`} style={vakStijl}>
              <svg aria-hidden viewBox="-70 -70 140 140" className="h-20 w-20 shrink-0 sm:h-28 sm:w-28">
                <g transform="rotate(-14)" {...lijn} strokeWidth={2.2}>
                  <motion.path d={vlinderPad()} {...teken(2.2)} />
                </g>
              </svg>
              <div className="sm:mt-4">
                <p className="font-display text-xl font-extrabold tracking-tight text-paper">De vlinder</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-g300">Van opzij gezien, in één dunne lijn. Open, zonder vulling.</p>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-g400">
                  <span className="font-semibold text-g200">Op de site:</span> vliegt mee in de nachtsectie en staat op de foutpagina.
                </p>
              </div>
            </div>

            <div className={`${vak} flex gap-5 sm:block`} style={vakStijl}>
              <svg aria-hidden viewBox="-14 -14 28 28" className="h-20 w-20 shrink-0 sm:h-28 sm:w-28">
                <motion.path d={fonkelPad(11)} {...lijn} strokeWidth={0.55} {...teken(1.4, 0.3)} />
                <g transform="translate(8.5 -8.5)"><motion.path d={fonkelPad(3)} {...lijn} strokeWidth={0.45} {...teken(0.8, 1.2)} /></g>
              </svg>
              <div className="sm:mt-4">
                <p className="font-display text-xl font-extrabold tracking-tight text-paper">De fonkeling</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-g300">Vier punten, in dezelfde lijndikte als de vlinder.</p>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-g400">
                  <span className="font-semibold text-g200">Op de site:</span> de sterren in de nachtsectie.
                </p>
              </div>
            </div>

            <div className={`${vak} sm:col-span-2`} style={vakStijl}>
              <svg aria-hidden viewBox={`0 0 ${LB} ${LH}`} className="block h-auto w-full">
                <g {...lijn}>
                  <motion.path d={vluchtlijnPad(LB, LH)} strokeWidth={2} {...teken(2.4, 0.4)} />
                  <g transform={`translate(${LB * 0.88 + 3.3} ${LH * 0.34 - 12.1}) rotate(18) scale(0.55)`}>
                    <motion.path d={vlinderPad()} strokeWidth={3.6} {...teken(1.4, 2.5)} />
                  </g>
                  <g transform={`translate(${LB * 0.76} ${LH * 0.16})`}><motion.path d={fonkelPad(6)} strokeWidth={1} {...teken(0.8, 3.2)} /></g>
                </g>
              </svg>
              <div className="mt-4 sm:grid sm:grid-cols-[auto_1fr] sm:items-baseline sm:gap-x-6">
                <p className="font-display text-xl font-extrabold tracking-tight text-paper">De vluchtlijn</p>
                <div>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-g300 sm:mt-0">Een rustige lijn die één keer omkrult en dan opstijgt.</p>
                  <p className="mt-2.5 text-[0.85rem] leading-relaxed text-g400">
                    <span className="font-semibold text-g200">Op de site:</span> de lijn waarop de vlinder vliegt, van linksonder naar rechtsboven.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* de drie regels */}
      <div className="mt-10 border-t border-[var(--color-line-strong)] pt-8">
        <p className={`${kopje} text-g500`}>Drie regels, en meer niet</p>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-8">
          {REGELS.map((r, i) => (
            <li key={r} className="flex gap-3 text-[1.02rem] leading-relaxed text-g200">
              <span aria-hidden className="font-display text-sm font-extrabold tabular-nums" style={{ color: OUDROZE }}>
                0{i + 1}
              </span>
              {r}
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl font-display text-2xl font-extrabold leading-tight tracking-tight text-paper sm:text-3xl">
          Het logo blijft van hen. Wij lieten de vlinder verder vliegen.
        </p>
      </div>
    </div>
  );
}
