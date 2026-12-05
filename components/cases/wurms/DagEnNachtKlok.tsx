"use client";

import { useId, useSyncExternalStore } from "react";
import { BEIGE, CREME, MAANSIKKEL, NACHT, NACHT_DIEP, OUDROZE, STERLICHT, TAUPE, fonkelPad, vlinderPad } from "./vormen";

/* ============================================================
   "Het is nu 06:43 in Den Haag."

   Hun antwoord op de vraag wat een bezoeker in vijf seconden moet
   weten: dat ze dag en nacht klaarstaan. Op hun site loopt daarom een
   klok; dit kaartje doet hetzelfde op de casepagina. De tijd is die
   van Europe/Amsterdam, per minuut bijgewerkt, en de kleine hemel
   kleurt mee met het uur.

   Hydration-veilig: de server en de eerste render tonen een neutrale
   stand; de echte tijd komt pas in de browser (useSyncExternalStore).
   ============================================================ */

const fmt = new Intl.DateTimeFormat("nl-NL", { timeZone: "Europe/Amsterdam", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function tijdNu(): string {
  const d = fmt.formatToParts(new Date());
  const deel = (t: string) => d.find((x) => x.type === t)?.value ?? "00";
  return `${deel("hour").padStart(2, "0")}:${deel("minute").padStart(2, "0")}`;
}

function volgMinuut(cb: () => void) {
  let id: ReturnType<typeof setTimeout>;
  const plan = () => {
    id = setTimeout(() => { cb(); plan(); }, 60_000 - (Date.now() % 60_000) + 50);
  };
  plan();
  const zicht = () => { if (!document.hidden) cb(); };
  document.addEventListener("visibilitychange", zicht);
  return () => { clearTimeout(id); document.removeEventListener("visibilitychange", zicht); };
}

type Stand = "neutraal" | "nacht" | "ochtend" | "dag" | "avond";
function standVan(tijd: string | null): Stand {
  if (!tijd) return "neutraal";
  const u = Number(tijd.slice(0, 2));
  if (u < 6 || u >= 22) return "nacht";
  if (u < 10) return "ochtend";
  if (u < 17) return "dag";
  return "avond";
}

function Hemel({ stand }: { stand: Stand }) {
  const lucht: Record<Stand, [string, string]> = {
    neutraal: [NACHT, TAUPE],
    nacht: [NACHT_DIEP, NACHT],
    ochtend: [NACHT, "#DDBDC2"],
    dag: [CREME, BEIGE],
    avond: [TAUPE, OUDROZE],
  };
  const [boven, onder] = lucht[stand];
  const id = `klok-lucht-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 48 48" className="block h-12 w-12 shrink-0 rounded-[10px]" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={boven} />
          <stop offset="1" stopColor={onder} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill={`url(#${id})`} />
      {stand === "nacht" && (
        <>
          <path d={MAANSIKKEL} transform="translate(29 19) rotate(18) scale(0.24)" fill="#FFF7EC" />
          <path d={fonkelPad(3.2)} transform="translate(11 12)" fill={STERLICHT} />
          <circle cx="16" cy="31" r="0.9" fill={STERLICHT} />
          <circle cx="38" cy="36" r="0.7" fill={STERLICHT} />
          <circle cx="8" cy="40" r="0.6" fill={STERLICHT} opacity="0.7" />
        </>
      )}
      {stand === "ochtend" && (
        <>
          <circle cx="24" cy="50" r="15" fill="#FFF7EC" opacity="0.9" />
          <circle cx="24" cy="50" r="24" fill="#FFF7EC" opacity="0.22" />
          <path d={fonkelPad(2.4)} transform="translate(37 10)" fill={STERLICHT} opacity="0.8" />
        </>
      )}
      {stand === "dag" && (
        <g transform="translate(25 25) rotate(-14) scale(0.27)" fill="none" stroke={OUDROZE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d={vlinderPad()} />
        </g>
      )}
      {stand === "avond" && (
        <>
          <circle cx="24" cy="52" r="15" fill="#FFF7EC" opacity="0.55" />
          <path d={fonkelPad(2.8)} transform="translate(12 12)" fill={STERLICHT} />
          <circle cx="35" cy="18" r="0.8" fill={STERLICHT} />
        </>
      )}
    </svg>
  );
}

export function DagEnNachtKlok({ className = "" }: { className?: string }) {
  const tijd = useSyncExternalStore<string | null>(volgMinuut, tijdNu, () => null);
  const stand = standVan(tijd);

  return (
    <div
      className={`w-max max-w-[260px] rounded-2xl border px-3.5 py-3 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.75)] ${className}`}
      style={{ background: NACHT_DIEP, borderColor: "rgba(203,150,160,0.38)", color: CREME }}
    >
      <p className="flex items-center gap-3">
        <Hemel stand={stand} />
        <span className="min-w-0">
          <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.12em]" style={{ color: OUDROZE }}>
            Het is nu
          </span>
          <span className="flex items-baseline gap-1.5 whitespace-nowrap">
            {tijd ? (
              <time dateTime={tijd} className="font-display text-[1.7rem] font-extrabold leading-none tabular-nums">
                {tijd}
              </time>
            ) : (
              <span className="font-display text-[1.7rem] font-extrabold leading-none tabular-nums opacity-40">
                <span aria-hidden>··:··</span>
                <span className="sr-only">De huidige tijd wordt geladen</span>
              </span>
            )}
            <span className="text-[0.74rem] font-medium" style={{ color: "#E4D8D1" }}>
              in Den Haag
            </span>
          </span>
        </span>
      </p>
      <p className="mt-2 text-[0.74rem] leading-snug" style={{ color: "#E4D8D1" }}>
        Dag en nacht bereikbaar. 's Nachts neemt Natalie op.
      </p>
    </div>
  );
}
