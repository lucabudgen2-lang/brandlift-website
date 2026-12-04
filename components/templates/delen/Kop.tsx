import type { CSSProperties } from "react";
import type { Kop as KopRegels } from "@/lib/sjablonen/types";
import { heel } from "./heel";

/* Kop die nooit een woord afbreekt.

   Een Nederlandse kop heeft al snel een woord van twintig letters
   ("Bedrijfsprofiel", "gevelrestauratie"). Afbreken mag nergens, dus de kop
   wordt kleiner tot het langste woord in zijn kolom past: de lettergrootte is
   het kleinste van de gewenste maat (--kop) en "kolombreedte gedeeld door het
   langste woord". 0.62em is de gemeten gemiddelde letterbreedte van Saira 800
   met marge. De omhullende div is de container waartegen gemeten wordt. */

const BREEDTE_PER_LETTER = 0.62;

export function langsteWoord(tekst: string) {
  return tekst.split(/\s+/).reduce((n, w) => Math.max(n, w.length), 0);
}

const MATEN = {
  h1: "[--kop:2.15rem] sm:[--kop:3rem] lg:[--kop:3.3rem]",
  h2: "[--kop:1.9rem] sm:[--kop:2.3rem] lg:[--kop:2.75rem]",
  h2klein: "[--kop:1.7rem] sm:[--kop:2rem] lg:[--kop:2.25rem]",
} as const;

export function Kop({
  regels,
  as: Tag = "h2",
  maat,
  className = "",
  tweedeRegel = "text-g500",
}: {
  regels: KopRegels | readonly string[];
  as?: "h1" | "h2" | "h3";
  maat?: keyof typeof MATEN;
  className?: string;
  /** Kleur van de tweede regel. */
  tweedeRegel?: string;
}) {
  const n = Math.max(8, ...regels.map(langsteWoord));
  const stijl: CSSProperties = {
    fontSize: `min(var(--kop), calc(100cqi / ${(n * BREEDTE_PER_LETTER).toFixed(2)}))`,
  };
  return (
    <div className={`@container ${className}`}>
      <Tag
        style={stijl}
        className={`font-display font-extrabold leading-[1.06] tracking-tight text-balance ${MATEN[maat ?? (Tag === "h1" ? "h1" : "h2")]}`}
      >
        {regels.map((r, i) => (
          <span key={i} className={`block ${i === 1 ? tweedeRegel : ""}`}>
            {heel(r)}
          </span>
        ))}
      </Tag>
    </div>
  );
}
