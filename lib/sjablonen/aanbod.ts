import type { AanbodData } from "./types";

/* Het standaardaanbod van ronde 2: de gratis groei-analyse als hoofdaanbod,
   het groeigesprek als tweede optie (ARCHITECTUUR besluit 7). Een datafile
   neemt dit over en past alleen aan wat voor die pagina anders moet:

     aanbod: { ...AANBOD_GROEI_ANALYSE, ondertitel: "..." }

   Dezelfde knopteksten staan in lib/site.ts (cta.primary en
   cta.secondaryContact), zodat sjablonen en de rest van de site hetzelfde
   zeggen.

   Bronnen per regel (seo-ronde-2 in de vault):
   - naam, knop, tweede.knop: REDIRECTS-EN-NAV.md §4 (tabel "Knoppen en aanbod").
   - Wat we bekijken en dat we het samen doorlopen in een half uur:
     app/contact/page.tsx r42-49 (stappen 3 en 4: "je huidige site, je Google
     Bedrijfsprofiel en wie er in jouw regio boven je staat", "In een half uur
     hoor je wat er goed gaat, waar aanvragen blijven liggen en wat wij zouden
     doen"); BOUWBRIEF regel 6.
   - Gratis en vrijblijvend: gbp/inhoud.json, dienst "Groei-analyse van je
     website" ("ook als je daarna niet met ons verdergaat").
   - Reactie binnen één werkdag: app/contact/page.tsx r38 en r60. Dit is de
     reactietijd op een aanvraag, geen levertermijn: de analyse wordt in een
     call gepresenteerd (Luca 4 dec, F1).
   - Geen salespitch: app/contact/page.tsx r128 en lib/site.ts hero.
   - Gepresenteerd in een call, geen rapport: Luca 4 dec 2026 (F1).
   Geen levertermijn, geen omvang, geen schaarste (REDIRECTS-EN-NAV.md §4,
   slot). */
export const AANBOD_GROEI_ANALYSE: AanbodData = {
  naam: "Gratis groei-analyse",
  knop: "Vraag je gratis groei-analyse aan",
  ondertitel: "Van je website en je Google-profiel. Gratis en vrijblijvend.",
  punten: [
    "We bekijken je website, je Google-profiel en wie er in je regio boven je staat",
    "Je hoort waar aanvragen blijven liggen en wat wij eraan zouden doen",
    "We laten het je zien in een call van een half uur",
  ],
  formulier: {
    kop: "Laat je gegevens en je website achter, dan gaan we kijken.",
    knop: "Vraag mijn groei-analyse aan",
    noot: "Gratis en vrijblijvend. We reageren binnen één werkdag.",
    bedanktKop: "Bedankt, je aanvraag is binnen.",
    bedanktTekst:
      "We nemen binnen één werkdag contact met je op over je groei-analyse. Geen salespitch, dat beloven we.",
  },
  tweede: {
    knop: "Of plan een groeigesprek van 30 minuten",
    ondertitel: "Liever eerst even praten? Dat kan ook, zonder salespitch.",
    href: "/contact",
  },
  toonEykelenboom: true,
};
