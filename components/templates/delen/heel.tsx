import type { ReactNode } from "react";

/* Houdt woorden met een koppelteken heel.

   De browser mag een regel afbreken na een koppelteken, en dan staat er
   "groei-" aan het eind van de regel en "analyse" op de volgende. Dat leest
   als een afgebroken woord, en dat mag nergens. Elk woord met een
   koppelteken tussen twee letters krijgt daarom white-space: nowrap; de
   tekst zelf blijft letterlijk wat in de data staat.

   Alles komt in één omhullende span. Zonder die span maakt een flex-ouder
   (knop, lijstpunt) van elk los tekststuk een eigen flex-item, en dan valt
   de zin in kolommen uiteen (gezien op /groei-analyse, 3 dec 2026). */
export function heel(tekst: string): ReactNode {
  if (!/\p{L}-\p{L}/u.test(tekst)) return tekst;
  /* Eén omhullende span: in een flex-container (knoppen, lijstpunten) zou
     elk los stuk anders een eigen flex-item worden, met gaten ertussen. */
  return (
    <span>
      {tekst.split(/(\s+)/).map((deel, i) =>
        /\p{L}-\p{L}/u.test(deel) ? (
          <span key={i} className="whitespace-nowrap">
            {deel}
          </span>
        ) : (
          deel
        ),
      )}
    </span>
  );
}
