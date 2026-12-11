"use client";

import { useEffect, useState } from "react";
import { MOBIEL, type ShowcaseProject } from "@/lib/showcase";

/* Gedeelde onderdelen voor de projectenrij op de homepage: de laptop,
   de telefoon, hoe ver een opname in een toestel mag scrollen en de
   voorkeur voor minder beweging. */


/* Verhouding van het zichtbare schermvlak (hoogte / breedte). */
const LAPTOP_SCHERM = 0.56;
const TELEFOON_SCHERM = 2.06;

/* Hoeveel procent van de eigen hoogte een opname hooguit omhoog schuift:
   nooit verder dan zijn onderkant, en nooit zo ver dat het beeld sneller
   gaat dan je kunt volgen. */
export function reisLaptop(p: ShowcaseProject) {
  const verhouding = p.desktopHoogte / 1440;
  return Math.min(52 * (3000 / p.desktopHoogte), (1 - LAPTOP_SCHERM / verhouding) * 100 - 1);
}
export const REIS_TELEFOON = Math.min(40, (1 - TELEFOON_SCHERM / (MOBIEL.hoogte / MOBIEL.breedte)) * 100 - 1);

export function altLaptop(p: ShowcaseProject) {
  return `Homepage van ${p.klant} op een laptop, de website die Brandlift bouwde`;
}
export function altTelefoon(p: ShowcaseProject) {
  return `Dezelfde website van ${p.klant} op een telefoon`;
}

/* Minder beweging, zonder hydratatieverschil: de server en de eerste
   clientrender gaan allebei uit van "beweging aan"; pas na het mounten
   lezen we de voorkeur. framer's eigen hook leest hem al tijdens de
   eerste render en geeft dan andere style-attributen dan de server. */
export function useMinderBeweging() {
  const [minder, setMinder] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => setMinder(mq.matches);
    zet();
    mq.addEventListener("change", zet);
    return () => mq.removeEventListener("change", zet);
  }, []);
  return minder;
}


/* ── de toestellen ─────────────────────────────────────────── */

export function Laptop({
  domein,
  children,
  className = "",
}: {
  domein: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="rounded-[4.2%/6.6%] bg-[#0b0c11] p-[1.5%] pb-[1.9%] shadow-[0_0_0_1px_rgba(255,255,255,0.07)_inset,0_50px_90px_-40px_rgba(1,26,138,0.55),0_30px_60px_-30px_rgba(0,0,0,0.55)]">
        <div className="overflow-hidden rounded-[1.6%/2.6%] bg-[#16181d]">
          {/* adresbalk: de site staat live, dus het domein staat erbij */}
          <div aria-hidden className="flex items-center gap-[1.1%] bg-[#16181d] px-[2%] py-[1.05%]">
            <span className="aspect-square w-[1.15%] rounded-full bg-blue" />
            <span className="aspect-square w-[1.15%] rounded-full bg-white/20" />
            <span className="aspect-square w-[1.15%] rounded-full bg-white/20" />
            <span className="ml-[1.5%] min-w-0 flex-1 truncate rounded-[4px] bg-white/[0.06] px-[1.6%] py-[0.35%] font-mono text-[clamp(0.42rem,0.85vw,0.66rem)] leading-[1.7] tracking-[0.04em] text-g400">
              {domein}
            </span>
          </div>
          <div className="relative overflow-hidden bg-white" style={{ aspectRatio: `1 / ${LAPTOP_SCHERM}` }}>
            {children}
          </div>
        </div>
      </div>
      {/* onderbak: het dek van de laptop, van voren gezien */}
      <div className="relative -mx-[6.5%] h-[clamp(7px,1.25vw,15px)] rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#c9ccd6] via-[#9da2b0] to-[#5d6170] shadow-[0_22px_30px_-14px_rgba(0,0,0,0.45)]">
        <span className="absolute left-1/2 top-0 h-[38%] w-[13%] -translate-x-1/2 rounded-b-[6px] bg-[#6e7488]/70" />
      </div>
    </div>
  );
}

export function Telefoon({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[15%/7.2%] bg-[#0b0c11] p-[4.2%] shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset,0_34px_60px_-24px_rgba(0,0,0,0.6),0_18px_40px_-18px_rgba(1,26,138,0.5)] ${className}`}
    >
      <div
        className="relative overflow-hidden rounded-[11.5%/5.6%] bg-white"
        style={{ aspectRatio: `1 / ${TELEFOON_SCHERM}` }}
      >
        {children}
        <span className="absolute left-1/2 top-[1.6%] z-10 h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-[#0b0c11]" />
      </div>
    </div>
  );
}

/* Hoe lang de site erover doet om naar beneden te scrollen: een vijfde
   seconde per procent reis, zodat je kunt lezen wat er langskomt, en
   nooit korter dan zeven seconden, zodat een korte site niet wegschiet. */
export function ritDuur(reis: number) {
  return Math.max(7, reis * 0.2);
}

