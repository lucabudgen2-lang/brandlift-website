import type { AanbodData } from "./types";

/* Het standaardaanbod voor ronde 2: de gratis groei-analyse als hoofdaanbod,
   het groeigesprek als tweede optie. Een datafile neemt dit over en past
   alleen aan wat voor die pagina anders moet:

     aanbod: { ...AANBOD_GROEI_ANALYSE, ondertitel: "..." }

   VOORBEELDTEKST: de teksten hieronder zijn een eerste voorzet en gaan
   samen met de paginateksten langs Luca. */
export const AANBOD_GROEI_ANALYSE: AanbodData = {
  naam: "Gratis groei-analyse",
  knop: "Vraag je gratis groei-analyse aan",
  ondertitel: "Van je website en je Google-profiel. Vrijblijvend.",
  punten: [
    "We bekijken je website en je Google-profiel",
    "Je hoort wat er goed staat en waar aanvragen blijven liggen",
    "Luca loopt de analyse persoonlijk met je door",
  ],
  formulier: {
    kop: "Laat je gegevens achter, dan gaan wij voor je aan het werk.",
    knop: "Vraag mijn analyse aan",
    noot: "Gratis en vrijblijvend. Reactie binnen één werkdag.",
    bedanktKop: "Bedankt, je aanvraag staat binnen.",
    bedanktTekst:
      "We nemen binnen één werkdag contact op over je gratis groei-analyse. Geen salespitch, dat beloven we.",
  },
  tweede: {
    knop: "Of plan een groeigesprek",
    ondertitel: "Liever eerst even praten? 30 minuten, geen salespitch.",
    href: "/contact",
  },
};
