/* ============================================================
   VOORBEELD · VOORBEELDTEKST · NIET PUBLICEREN
   Demodata voor het sjabloon DienstPagina. Alleen te zien op
   /sjabloon-preview/dienst (noindex, niet in de sitemap).

   De lopende tekst is VOORBEELDTEKST: geschreven om het sjabloon te
   vullen, niet goedgekeurd door Luca. De feiten zijn wel echt en
   staan al openbaar op de site:
   - Van Esch: lib/cases/vanesch.ts (profielStats, spiegel) en de
     casepagina /cases/van-esch-gevelrestauratie. Geen prijzen,
     telefoonnummers, partijen of resultaten (fact-lock).
   - Het citaat van Rudy van Esch: woordelijk fragment van zijn
     Google-review, lib/site.ts reviews.items.
   - Prijzen: lib/calculator.ts (de regels van soort "calculator"
     lezen ze daar zelf uit). "Lokale SEO-basis (schema,
     vermeldingen, Google Bedrijfsprofiel)" staat daar als inbegrepen.
   ============================================================ */

import type { DienstData, TekeningData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const voorbeeldDienst: DienstData = {
  pad: "/sjabloon-preview/dienst",
  naam: "Google Bedrijfsprofiel optimaliseren",
  meta: {
    titel: "Voorbeeld dienstpagina (sjabloon)",
    beschrijving: "Voorbeeldtekst bij het sjabloon voor dienstpagina's. Deze pagina is een preview en wordt niet geïndexeerd.",
  },
  bijgewerkt: "2026-12-03",

  hero: {
    eyebrow: "Voorbeeldtekst · Google Bedrijfsprofiel",
    h1: "Google Bedrijfsprofiel laten optimaliseren",
    intro:
      "Je profiel is vaak het eerste wat een klant van je ziet, nog voor je website. Wij richten het in zoals het hoort: de juiste categorieën, je diensten met een beschrijving en je eigen foto's.",
    voordelen: ["Ingericht door wie ook je site bouwt", "Profiel en website zeggen hetzelfde", "Je eigen foto's, geen stock"],
  },

  uitleg: {
    eyebrow: "Wat het is",
    kop: ["Je profiel is het antwoord", "op wie in de buurt zoekt."],
    inleiding:
      "Zoekt iemand een vakman in zijn eigen plaats, dan laat Google eerst een kaart zien met drie bedrijven. Wat daar staat, komt uit je Google Bedrijfsprofiel.",
    alineas: [
      "Een profiel is meer dan een adres en een telefoonnummer. Je kiest categorieën, je zet er je diensten in, je plaatst foto's van je werk en je klanten laten er hun reviews achter. Bij veel vakbedrijven is dat half ingevuld, omdat niemand er ooit voor is gaan zitten.",
      "Wij vullen het profiel niet los in. We leggen het naast je website, zodat elke categorie in het profiel een eigen pagina op de site heeft en beide hetzelfde vertellen over wat je doet en waar je werkt.",
    ],
    voorWie: {
      kop: "Dit past bij jou als",
      past: [
        "je klanten uit je eigen regio komen",
        "je profiel ooit is aangemaakt en daarna is blijven liggen",
        "je wilt dat profiel en website bij elkaar passen",
      ],
      pastNiet: {
        kop: "Minder geschikt als",
        punten: ["je geen vast werkgebied hebt", "je alleen online verkoopt"],
      },
    },
  },

  tekening: {
    eyebrow: "Zo zit een profiel in elkaar",
    kop: ["Zeven onderdelen.", "Elk doet zijn eigen werk."],
    intro: "Wijs een onderdeel aan en je ziet waar het in het profiel staat en wat we ermee doen.",
    bijschrift: "Een werktekening van een profiel, geen schermafbeelding. Er staan geen namen, scores of cijfers in.",
    tekening: {
      soort: "profiel",
      onderdelen: [
        { deel: "naam", label: "Bedrijfsnaam", uitleg: "Je naam zoals hij op je bus en je factuur staat. Zonder plaatsnamen of zoekwoorden erachter." },
        { deel: "categorie", label: "Categorieën", uitleg: "Eén hoofdcategorie en de extra categorieën die echt bij je werk horen. Elke categorie krijgt een eigen pagina op je site." },
        { deel: "reviews", label: "Reviews", uitleg: "Je klanten schrijven ze, jij reageert erop. We laten je zien hoe je er op een nette manier om vraagt." },
        { deel: "fotos", label: "Foto's", uitleg: "Je eigen werk, met bij elke foto waar hij vandaan komt. Geen stockbeelden." },
        { deel: "diensten", label: "Diensten", uitleg: "Elke dienst met een beschrijving, in dezelfde woorden als op je website." },
        { deel: "werkgebied", label: "Werkgebied", uitleg: "De plaatsen waar je werkelijk komt, niet de halve provincie." },
        { deel: "berichten", label: "Berichten", uitleg: "Korte updates met een foto van een klus, zodat je profiel laat zien dat je aan het werk bent." },
      ],
    },
  },

  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["R. van Esch Gevelrestauratie:", "profiel en site als spiegel."],
    tekst:
      "Voor gevelrestaurateur Rudy van Esch uit Liempde richtten we het profiel in naast zijn nieuwe website. Drie categorieën, en bij elke categorie een eigen pagina op de site.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    beeld: {
      src: "/images/cases/vanesch/site-home.jpg",
      alt: "De homepage van de website die Brandlift bouwde voor R. van Esch Gevelrestauratie",
      breedte: 1440,
      hoogte: 900,
    },
    feiten: [
      { waarde: "3", label: "categorieën, elk met een eigen pagina" },
      { waarde: "20", label: "diensten met een beschrijving uit de sitetekst" },
      { waarde: "32", label: "eigen foto's, met herkomst per foto" },
      { waarde: "20", label: "plaatsen in het werkgebied" },
    ],
    citaat: {
      tekst: "Tevens is mijn Google bedrijfsprofiel helemaal aangepast, zodat alles optimaal samenwerkt.",
      naam: "Rudy van Esch",
      rol: "R. van Esch Gevelrestauratie, Liempde",
    },
    link: { label: "Lees de hele case", href: "/cases/van-esch-gevelrestauratie" },
  },

  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Van half ingevuld", "naar helemaal af."],
    intro: "Je ziet per stap wat wij doen en wat we van jou nodig hebben. Het meeste werk ligt bij ons.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      { titel: "Analyse", wij: "We bekijken je profiel en je website zoals een klant ze ziet, en zetten op een rij wat er staat en wat er ontbreekt.", jij: "Niets. Je naam en je website zijn genoeg." },
      { titel: "Onderzoek", wij: "We zoeken uit waar je klanten op zoeken en welke categorieën en diensten daarbij horen.", jij: "Een kort gesprek over het werk dat je het liefst doet." },
      { titel: "Inrichten", wij: "Categorieën, diensten, omschrijving, werkgebied en foto's komen in het profiel te staan.", jij: "Toegang tot je profiel en je eigen foto's." },
      { titel: "Spiegelen", wij: "We leggen het profiel naast je site, zodat ze hetzelfde vertellen en naar elkaar verwijzen.", jij: "Een laatste blik: klopt alles met hoe jij werkt?" },
    ],
    link: { label: "Lees onze hele werkwijze", href: "/werkwijze" },
  },

  prijs: {
    eyebrow: "Kosten",
    kop: ["Het profiel zit", "in elke website."],
    intro:
      "Bij elke website die we bouwen hoort een lokale SEO-basis, en daar valt je Google Bedrijfsprofiel onder. Je betaalt er dus niet apart voor.",
    bladTitel: "Indicatie",
    regels: [
      { soort: "calculator", type: "eenvoudig" },
      { soort: "calculator", type: "vakbedrijf" },
      { soort: "eigen", label: "Alleen het profiel, zonder nieuwe website", toelichting: "Kan ook. We kijken eerst in de groei-analyse wat er nodig is.", bedrag: "in overleg" },
    ],
    inbegrepen: {
      kop: "Bij elke website inbegrepen",
      punten: [
        "Strategie en positionering",
        "Alle teksten, door ons geschreven",
        "Lokale SEO-basis met je Google Bedrijfsprofiel",
        "Ontwerp dat vertrouwen wekt",
      ],
    },
    noot: "Dit is een indicatie. De exacte prijs hoor je na de analyse, voordat je ergens aan vastzit.",
    link: { label: "Reken zelf je indicatie uit", href: "/website-kosten-calculator" },
  },

  reviews: { kop: ["Wat klanten zeggen", "over de samenwerking."], startBij: 3 },

  faq: {
    kop: "Vragen over je Google Bedrijfsprofiel.",
    vragen: [
      { q: "Ik heb al een profiel. Moet er dan een nieuw komen?", a: "Nee. We werken in je bestaande profiel, zodat je reviews en je geschiedenis blijven staan." },
      { q: "Blijft het profiel van mij?", a: "Ja. Jij bent en blijft de eigenaar. Wij krijgen toegang als beheerder en die kun je altijd weer intrekken." },
      { q: "Moet ik zelf foto's aanleveren?", a: "Graag. Foto's van je eigen werk doen het meeste. Heb je er weinig, dan bespreken we in de analyse hoe je ze het makkelijkst verzamelt." },
      { q: "Kan dit ook zonder nieuwe website?", a: "Dat kan. In de gratis groei-analyse kijken we eerst naar je profiel en je website samen, zodat je weet waar het meeste te halen valt.", link: { label: "Lees wat lokale SEO is", href: "/kennisbank/wat-is-lokale-seo" } },
    ],
  },

  verwant: {
    eyebrow: "Hoort hierbij",
    kop: "Een profiel werkt het best naast deze diensten.",
    items: [
      { titel: "Lokale SEO", zin: "Het profiel is één deel. De pagina's per dienst en per plaats zijn het andere.", href: "/diensten/lokale-seo" },
      { titel: "Website laten maken", zin: "Elke categorie in je profiel krijgt een eigen pagina op je site.", href: "/diensten/website-laten-maken" },
      { titel: "Branding", zin: "Je logo en je foto's zien er in je profiel hetzelfde uit als op je bus.", href: "/diensten/branding" },
    ],
  },

  aanbod: AANBOD_GROEI_ANALYSE,

  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Benieuwd hoe jouw profiel", "er nu voor staat?"],
    tekst: "We bekijken je Google-profiel en je website en vertellen je eerlijk wat er goed staat en wat er beter kan.",
  },
};

/* De twee andere soorten uitlegtekening, om op de previewpagina naast
   elkaar te beoordelen. VOORBEELDTEKST. */
export const voorbeeldTekeningPagina: TekeningData = {
  eyebrow: "Variant: doorsnede van een pagina",
  kop: ["Een dienstpagina,", "blok voor blok."],
  intro: "Dezelfde sectie met de tekening van soort pagina, voor een dienst als website laten maken.",
  bijschrift: "Een werktekening, geen schermafbeelding.",
  tekening: {
    soort: "pagina",
    onderdelen: [
      { deel: "kop", label: "Kop met dienst en plaats", uitleg: "De bezoeker ziet in één regel dat hij goed zit: de dienst die hij zocht, in zijn eigen plaats." },
      { deel: "formulier", label: "Aanvraagformulier", uitleg: "Zichtbaar zonder scrollen, met de makkelijkste vraag eerst." },
      { deel: "reviews", label: "Reviews", uitleg: "Het woord van je klanten, hoog op de pagina." },
      { deel: "project", label: "Eigen project", uitleg: "Een klus die bij deze dienst hoort, met je eigen foto's." },
      { deel: "prijs", label: "Prijs", uitleg: "Een eerlijke indicatie, zodat niemand hoeft te bellen om te weten of het past." },
      { deel: "vragen", label: "Vragen", uitleg: "De vragen die klanten je aan de telefoon ook stellen." },
    ],
  },
};

export const voorbeeldTekeningVoorNa: TekeningData = {
  eyebrow: "Variant: voor en na",
  kop: ["Wat er verandert,", "regel voor regel."],
  intro: "Dezelfde sectie met de tekening van soort voor-na. Voorbeeld met de openbare feiten uit de case van Van Esch.",
  tekening: {
    soort: "voor-na",
    voor: "De oude site",
    na: "De nieuwe site",
    paren: [
      { voor: "52 pagina's in de sitemap", na: "Twintig pagina's, elk met één onderwerp en één zoekterm" },
      { voor: "4 losse pagina's die allemaal over knipvoeg gingen", na: "Knipvoeg en snijvoeg samen op één pagina" },
      { voor: "0 diensten in het Google-bedrijfsprofiel", na: "20 diensten met een beschrijving uit de sitetekst" },
    ],
  },
};
