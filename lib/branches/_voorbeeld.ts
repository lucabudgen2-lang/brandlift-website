/* ============================================================
   VOORBEELD · VOORBEELDTEKST · NIET PUBLICEREN
   Demodata voor het sjabloon BranchePagina. Alleen te zien op
   /sjabloon-preview/branche (noindex, niet in de sitemap).

   De lopende tekst is VOORBEELDTEKST: geschreven om het sjabloon te
   vullen, niet goedgekeurd door Luca. De zoekopdrachten zijn
   voorbeelden en komen in de echte pagina uit het zoekwoordonderzoek.
   De feiten zijn wel echt en staan al openbaar op de site:
   - Hovenier Eykelenboom: lib/site.ts (caseEykelenboom, cases) en
     /cases/hovenier-eykelenboom. Het cijfer "van 2 naar 24 aanvragen
     per maand" typen we hier NIET over: toonEykelenboom haalt het op.
   - Het citaat van Sebastiaan Eykelenboom: woordelijk fragment van
     zijn Google-review, lib/site.ts reviews.items.
   - Prijzen: lib/calculator.ts.
   - Foto's: eigen werkfoto's uit public/images/cases/eykelenboom.
   ============================================================ */

import type { BrancheData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const voorbeeldBranche: BrancheData = {
  pad: "/sjabloon-preview/branche",
  naam: "Website voor hoveniers",
  meta: {
    titel: "Voorbeeld branchepagina (sjabloon)",
    beschrijving: "Voorbeeldtekst bij het sjabloon voor branchepagina's. Deze pagina is een preview en wordt niet geïndexeerd.",
  },
  bijgewerkt: "2026-12-03",

  hero: {
    eyebrow: "Voorbeeldtekst · Voor hoveniers",
    h1: "Een website voor hoveniers die aanvragen oplevert",
    intro:
      "Je werk is buiten te zien, in de tuinen van je klanten. Online is dat vaak een ander verhaal. Wij bouwen een site die je vakwerk laat zien en gevonden wordt door wie in jouw regio een hovenier zoekt.",
    voordelen: ["Een pagina per dienst en per plaats", "Je eigen foto's, geen stock", "Website en Google-profiel in één keer"],
    beeld: { src: "/images/cases/eykelenboom/foto/muur-metselen.jpg", positie: "60% 40%" },
  },

  zoekgedrag: {
    eyebrow: "Zo zoekt jouw klant",
    kop: ["Niemand zoekt op je bedrijfsnaam.", "Ze zoeken op de klus."],
    intro:
      "Wie een tuin wil laten aanleggen, typt de klus in en zijn plaats erachter. Google geeft dan twee soorten antwoorden. Kies een zoekopdracht en je ziet uit welk deel van de pagina het antwoord komt.",
    lijstKop: "Zo typt een klant het in",
    zoekopdrachten: [
      { term: "hovenier den haag", antwoord: "kaartblok", uitleg: "Een vak met een plaats erachter. Google laat eerst de kaart zien, met drie bedrijven uit de buurt." },
      { term: "tuin laten aanleggen", antwoord: "pagina", uitleg: "Hier zoekt iemand een dienst. Wie daar een eigen pagina over heeft, kan in de gewone resultaten staan." },
      { term: "hovenier in de buurt", antwoord: "kaartblok", uitleg: "Zonder plaatsnaam kijkt Google waar de zoeker is. Weer antwoordt de kaart." },
      { term: "schutting laten plaatsen", antwoord: "pagina", uitleg: "Een losse klus. Staat hij alleen als regel op je dienstenpagina, dan heeft Google niets om te laten zien." },
    ],
    zones: {
      kaartblok: { label: "Het kaartblok", uitleg: "Drie bedrijven op een kaart. Wat hier staat, komt uit je Google-profiel." },
      rest: { label: "Meer bedrijven", uitleg: "Wie niet bij de eerste drie staat, zit achter deze knop." },
      pagina: { label: "De gewone resultaten", uitleg: "Hier staat een pagina van je website. Per dienst een eigen pagina, anders valt er niets te tonen." },
    },
    bijschrift: "Een tekening van een zoekpagina, geen schermafbeelding. Er staan geen echte bedrijven, scores of posities in.",
  },

  eisen: {
    eyebrow: "Wat een goede hovenierssite heeft",
    kop: ["Vijf dingen die", "op elke hovenierssite horen."],
    intro: "Naast de lijst zie je de site die we voor Hovenier Eykelenboom bouwden.",
    beeld: {
      src: "/images/voorbeelden/eykelenboom.jpg",
      alt: "De website van Hovenier Eykelenboom, gebouwd door Brandlift",
      breedte: 1440,
      hoogte: 1000,
      domein: "hoveniereykelenboom.nl",
      bijschrift: "hoveniereykelenboom.nl, gebouwd door Brandlift.",
    },
    punten: [
      { titel: "Een pagina per dienst", tekst: "Tuinaanleg, bestrating en onderhoud zijn drie verschillende zoekopdrachten. Elk krijgt een eigen pagina met eigen uitleg." },
      { titel: "Je werkgebied bij naam", tekst: "De plaatsen en wijken waar je werkt staan op de site, zodat Google en je klant weten dat je in de buurt bent." },
      { titel: "Foto's van eigen tuinen", tekst: "Een klant wil zien wat jij maakt. Je eigen projecten, geen plaatjes uit een beeldbank." },
      { titel: "Aanvragen zonder zoeken", tekst: "Het formulier staat bovenaan elke pagina en je nummer is met één tik te bellen." },
      { titel: "Een profiel dat meedoet", tekst: "Je Google-profiel en je website vertellen hetzelfde over je diensten en je werkgebied." },
    ],
  },

  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Hovenier Eykelenboom,", "Den Haag."],
    tekst:
      "Vakwerk dat lokaal te weinig werd gevonden. We bouwden de website opnieuw op, met aparte pagina's per dienst en per werkgebied, een merk dat bij het werk past en een ingericht Google-profiel.",
    klant: "Hovenier Eykelenboom",
    domein: "hoveniereykelenboom.nl",
    beeld: {
      src: "/images/macbook-only-bigger.jpg",
      alt: "De website die Brandlift bouwde voor Hovenier Eykelenboom, getoond op een laptop",
      breedte: 2136,
      hoogte: 1423,
    },
    feiten: [
      { waarde: "Website", label: "met aparte pagina's per dienst en per werkgebied" },
      { waarde: "Merk", label: "logo en merkgids" },
      { waarde: "Profiel", label: "Google-profiel aangemaakt en ingericht" },
    ],
    citaat: {
      tekst:
        "We merken gigantisch veel verschil in aanvragen. Door met Brandlift samen te werken konden we groeien van een klein bedrijf, naar nu een bedrijf met personeel en meerdere lopende klussen naast elkaar.",
      naam: "Sebastiaan Eykelenboom",
      rol: "Hovenier Eykelenboom, Den Haag",
    },
    link: { label: "Lees de hele case", href: "/cases/hovenier-eykelenboom" },
    toonEykelenboom: true,
  },

  prijs: {
    eyebrow: "Prijsindicatie",
    kop: ["Wat kost een website", "voor een hovenier?"],
    intro: "De meeste hoveniers komen uit op een website voor vakbedrijven. Teksten en de lokale SEO-basis zitten er standaard in.",
    bladTitel: "Indicatie",
    regels: [
      { soort: "calculator", type: "vakbedrijf", toelichting: "Diensten en werkgebied elk op een eigen pagina, gebouwd op aanvragen." },
      { soort: "calculator", type: "eenvoudig", toelichting: "Voor wie klein begint en later wil uitbreiden." },
    ],
    inbegrepen: {
      kop: "Altijd inbegrepen",
      punten: [
        "Strategie en positionering",
        "Alle teksten, door ons geschreven",
        "Lokale SEO-basis met je Google Bedrijfsprofiel",
        "Snelle, veilige techniek",
      ],
    },
    noot: "Dit is een indicatie. Hosting en onderhoud zijn een apart maandbedrag. De exacte prijs hoor je na de analyse.",
    link: { label: "Reken zelf je indicatie uit", href: "/website-kosten-calculator" },
  },

  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Jij staat in de tuin.", "Wij doen de rest."],
    intro: "Per stap zie je wat wij doen en wat we van jou nodig hebben. In het seizoen kost het je zo min mogelijk tijd.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      { titel: "Analyse", wij: "We bekijken je website en je Google-profiel en laten zien waar aanvragen blijven liggen.", jij: "Je naam en je website. Meer niet." },
      { titel: "Onderzoek", wij: "We zoeken uit waar klanten in jouw regio op zoeken en maken daar het paginaplan van.", jij: "Een formulier en een gesprek over het werk dat je het liefst doet." },
      { titel: "Merk en teksten", wij: "We leggen je uitstraling vast en schrijven alle teksten.", jij: "Je leest mee en zegt wat niet klopt." },
      { titel: "Bouw", wij: "We bouwen de site en richten je Google-profiel in.", jij: "Foto's van je eigen tuinen." },
      { titel: "Livegang", wij: "We zetten de site live en regelen de overstap.", jij: "Een laatste akkoord." },
    ],
    link: { label: "Lees onze hele werkwijze", href: "/werkwijze" },
  },

  reviews: { kop: ["Vakmensen over", "de samenwerking."], startBij: 0 },

  faq: {
    kop: "Vragen van hoveniers.",
    vragen: [
      { q: "Ik heb het druk in het seizoen. Hoeveel tijd kost dit mij?", a: "Weinig. Je vult één formulier in, we bellen een keer en je leest de teksten mee. De rest doen wij." },
      { q: "Schrijven jullie de teksten ook?", a: "Ja, alle teksten zitten er standaard in. Jij vertelt hoe je werkt, wij schrijven het op." },
      { q: "Ik heb weinig goede foto's. Is dat een probleem?", a: "Het is wel iets om op te lossen. Foto's van je eigen tuinen doen het meeste. We bespreken hoe je ze het makkelijkst verzamelt." },
      { q: "Wat kost een website voor een hovenier?", a: "Een website voor vakbedrijven begint bij het bedrag op het blad hierboven. De exacte prijs hangt af van wat je nodig hebt.", link: { label: "Lees wat een website laten maken kost", href: "/kennisbank/wat-kost-een-website-laten-maken" } },
    ],
  },

  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Benieuwd waar jouw", "aanvragen blijven liggen?"],
    tekst: "We bekijken je website en je Google-profiel en vertellen je eerlijk wat er goed staat en wat er beter kan.",
  },
};
