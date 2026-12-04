/* ============================================================
   DIENST · Websiteteksten (/diensten/websiteteksten)
   SEO-ronde 2, deel A (web-tak). Ouder: / (Home > Diensten > dienst).
   SEO-teksten is geen eigen GBP-dienst en krijgt hier een H2 (de
   signatuursectie "SEO-teksten zonder trucjes"), ARCHITECTUUR besluit 3.

   Bronnen (afkortingen in de commentaren hieronder):
   - PAGINAS   vault klanten/brandlift-website/seo-ronde-2/paginas.json,
               object "/diensten/websiteteksten" (H1, title, meta, secties,
               FAQ-onderwerpen, ankers: letterlijk)
   - GBP       vault klanten/brandlift-website/gbp/inhoud.json diensten[6]
               "Websiteteksten" ("De teksten van je site schrijven we zelf,
               en ze zitten in de bouwprijs. Binnen een paar seconden is
               duidelijk wat je doet, voor wie en waarom jij.")
   - WERKWIJZE app/werkwijze/page.tsx (fase 2 r52-54: teksten als onderdeel
               van het ontwerp, op wat je klant intikt; fase 3 r67: "Elke
               pagina wordt regel voor regel nagekeken voordat we hem aan je
               laten zien"; r582-586: "Je hoeft geen teksten te schrijven
               ... Jij corrigeert alleen waar we jouw vak nog niet goed
               genoeg begrijpen"; nodig r131-136)
   - CASE      app/cases/van-esch-gevelrestauratie/page.tsx (r271-274 oude
               site: titels als lijsten met zoekwoorden; r770: "Rudy leest
               mee; schrijven doen wij") en lib/cases/vanesch.ts
               (opleveringen "Teksten voor 20 pagina's", onboardingStats 19
               delen en 31 vooraf ingevulde antwoorden, onboardingKoppelingen,
               oudeSite, woordenWel, woordenNiet, pijlers, tijdlijn 15 okt)
   - CASE-E    app/cases/hovenier-eykelenboom/page.tsx (intake: welke klussen
               het liefst, wat klanten aan de telefoon vragen)
   - SITE      lib/site.ts (methode.aiNote, waarom "Eigen AI-systemen ...
               nooit als vervanging van strategie", problem.items)
   - CALC      lib/calculator.ts ("Geen pagina-telling", included "Alle
               teksten, door ons geschreven")
   - FACTS     geheugen brandlift-company-facts.md (teksten in de bouwprijs,
               Luca 27 nov; NL + EN, vertalers voor andere talen)
   - GOOGLE    developers.google.com/search/docs/fundamentals/
               creating-helpful-content ("created to benefit people, and not
               content that's created to manipulate search engine rankings")
   F4 (Luca 4 dec 2026): teksten niet los; logo, huisstijl, landingspagina, onderhoud en technische SEO wel los; SEO-abonnement NIET op een bestaande site; merkstrategie open.
   Dus: teksten alleen als onderdeel van een website die we bouwen.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const websiteteksten: DienstData = {
  pad: "/diensten/websiteteksten",
  // bron: GBP diensten[6].naam
  naam: "Websiteteksten",
  // bron: PAGINAS title + meta (letterlijk)
  meta: {
    titel: "Websiteteksten laten schrijven: in de bouwprijs",
    beschrijving:
      "Websiteteksten laten schrijven door het team dat je site bouwt. Meteen duidelijk wat je doet, voor wie en waarom jij. Bij een nieuwe website inbegrepen.",
  },
  bijgewerkt: "2026-12-03",

  // bron: PAGINAS h1; intro: GBP beschrijving, FACTS (teksten in de bouwprijs); voordelen: CALC included,
  // WERKWIJZE fase 2 ("geschreven op wat je klant intikt bij Google"), WERKWIJZE r582-586
  hero: {
    eyebrow: "Websiteteksten",
    h1: "Websiteteksten laten schrijven die klanten overtuigen",
    intro:
      "Websiteteksten laten schrijven door het team dat ook je site bouwt: bij een nieuwe website schrijven we alle teksten zelf, en ze zitten in de bouwprijs. Binnen een paar seconden is duidelijk wat je doet, voor wie en waarom jij.",
    voordelen: ["In de bouwprijs inbegrepen", "Geschreven op wat je klant zoekt", "Jij corrigeert, wij schrijven"],
  },

  uitleg: {
    eyebrow: "Wat je krijgt",
    kop: ["Teksten die uitleggen", "waarom jij."],
    // bron: vanesch.ts tijdlijn 15 okt ("Alle teksten herschreven: meer vertellen, minder opsommen");
    // CASE r770 (tekst die het vak uitlegt zoals Rudy het aan een klant uitlegt)
    inleiding:
      "Een goede websitetekst klinkt zoals jij een klant uitlegt hoe je werkt: meer vertellen, minder opsommen.",
    alineas: [
      // bron: vanesch.ts fases ("Eén formulier in 19 delen, al half ingevuld met wat we wisten"); CASE-E intake.
      // Geen duur van het gesprek: daar is voor teksten geen bron voor.
      "Daarom schrijven we vanuit jouw materiaal. Je krijgt een formulier over je werk en je klanten, waarin we alvast invullen wat we uit het eerste gesprek weten. Daarna praten we door over de klussen die je het liefst doet en de vragen die klanten je aan de telefoon stellen. Uit die twee halen we de woorden die jij zelf gebruikt.",
      // bron: WERKWIJZE r582-586 ("Jij corrigeert alleen waar we jouw vak nog niet goed genoeg begrijpen");
      // CASE r770 ("Rudy leest mee; schrijven doen wij")
      "Wij weten hoe je een pagina opbouwt en waar je klant op zoekt. Jij weet hoe je vak werkt. Dus wat er over je vak op de site staat, komt van jou: jij leest mee en corrigeert waar we het nog niet goed genoeg begrijpen, en wij schrijven.",
      // bron: vanesch.ts pijlers ("Echte vragen van huiseigenaren als kop, het antwoord eerst"; "elk met één
      // onderwerp en één zoekterm"); WERKWIJZE fase 3 r67 (regel voor regel nagekeken voordat we hem laten zien)
      "Elke pagina krijgt één onderwerp, met de vragen die klanten echt stellen als kop en het antwoord eerst. En voordat je een tekst te zien krijgt, is hij regel voor regel nagekeken.",
      // bron: FACTS (NL en EN, vertalers voor andere talen). Vestiging en werkgebied staan in de band van het sjabloon.
      "We schrijven in het Nederlands en het Engels, en schakelen voor andere talen professionele vertalers in.",
    ],
    voorWie: {
      kop: "Dit past bij je als",
      // bron: lib/site.ts problem.items ("Wat je doet en voor wie staat er niet scherp genoeg"); WERKWIJZE r582-586
      past: [
        "je liever over je vak praat dan erover schrijft",
        "op je site nu niet scherp staat wat je doet en voor wie",
        "je wilt dat de teksten en het ontwerp bij elkaar passen",
      ],
    },
  },

  // Signatuursectie en H2 "SEO-teksten zonder trucjes" (PAGINAS secties; ARCHITECTUUR besluit 3).
  // Elk paar komt uit de openbare Van Esch-case: (1) CASE r271-274 (titels als lijsten met zoekwoorden) +
  // vanesch.ts pijlers (één onderwerp en één zoekterm); (2) vanesch.ts oudeSite ("4 losse pagina's die allemaal
  // over knipvoeg gingen") + woordenWel ("samen op één pagina: Google toont bij allebei dezelfde vakbedrijven");
  // (3) woordenWel ("in plaats van steenreparatie: het vakwoord dat bijna niemand typt"); (4) woordenNiet
  // ("trekt nieuwbouw, precies de aanvragen die Rudy afwijst") + onboardingKoppelingen ("Dat woord staat nergens
  // op de site"). Geen zoekvolumes overgenomen. Intro: GOOGLE (people-first).
  tekening: {
    eyebrow: "SEO-teksten",
    kop: ["SEO-teksten zonder trucjes.", "De rest is voor de lezer."],
    intro:
      "Het zoekwoord staat in de titel en de kop. Daarna schrijven we voor de mens die het leest, want daar vraagt Google zelf ook om. Vier keuzes uit de teksten voor Van Esch Gevelrestauratie.",
    bijschrift: "Alle voorbeelden komen uit de case van Van Esch Gevelrestauratie.",
    tekening: {
      soort: "voor-na",
      voor: "Wat voor de hand lag",
      na: "Wat we schreven",
      paren: [
        { voor: "Titels als lijsten met zoekwoorden, zoals op de oude site", na: "Eén zoekterm in de titel en de kop, in een zin die een mens leest" },
        { voor: "Vier losse pagina's over knipvoeg", na: "Knipvoeg en snijvoeg samen op één pagina, want Google toont bij allebei dezelfde vakbedrijven" },
        { voor: "Het vakwoord steenreparatie", na: "Baksteen repareren: het woord dat mensen wel typen" },
        { voor: "Voegbedrijf, een woord waar veel op gezocht wordt", na: "Staat nergens op de site, want het trekt nieuwbouw: de klussen die Rudy afwijst" },
      ],
    },
  },

  // bron: vanesch.ts opleveringen ("Teksten voor 20 pagina's"), onboardingStats (19 delen, 31 vooraf ingevuld),
  // onboardingKoppelingen ("Onzichtbaar restaureren, dat is eigenlijk altijd mijn doel." -> grote kop van de
  // homepage), tijdlijn 15 okt (alle teksten herschreven: meer vertellen, minder opsommen); CASE r770 (Rudy leest
  // mee; schrijven doen wij). Beeld: uitsnede van de scheurherstelpagina (site-voorna.jpg, ook op de casepagina),
  // zonder kopbalk, bijschrift en belknop: geen telefoonnummer, jaartal, garantie of reviewscore.
  // Anker: PAGINAS interne_links_uit[1]. Geen prijzen, telefoons, partijen of resultaten.
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Van Esch Gevelrestauratie:", "teksten in zijn eigen woorden."],
    tekst:
      "Rudy van Esch vulde ons formulier in, en wij schreven de teksten voor zijn hele site. Zijn eigen zin “Onzichtbaar restaureren, dat is eigenlijk altijd mijn doel” werd de grote kop van zijn homepage. Rudy las mee, schrijven deden wij. Daarna gingen alle teksten nog een keer door de pen: meer vertellen, minder opsommen.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    beeld: {
      src: "/images/cases/vanesch/site-voorna-schuif.jpg",
      alt: "De pagina over scheurherstel op de website van R. van Esch Gevelrestauratie, met de kop en een voor-en-naschuif",
      breedte: 1440,
      hoogte: 662,
    },
    feiten: [
      { waarde: "20", label: "pagina's tekst, door ons geschreven" },
      { waarde: "19", label: "delen in het formulier, van zijn verhaal tot zijn werkwijze" },
      { waarde: "31", label: "antwoorden vooraf ingevuld uit onze gesprekken" },
    ],
    link: { label: "Teksten voor de Van Esch-site", href: "/cases/van-esch-gevelrestauratie" },
  },

  // bron: vanesch.ts fases (formulier, al half ingevuld); CASE-E intake (klussen het liefst, vragen aan de
  // telefoon); WERKWIJZE fase 2 (op wat je klant intikt), fase 3 r67 (regel voor regel nagekeken), r582-586;
  // vanesch.ts woordenNiet (woorden die je beter weglaat), pijlers (vragen als kop, antwoord eerst)
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Jij vertelt,", "wij schrijven."],
    intro: "Je hoeft geen teksten te schrijven. Per stap zie je wat wij doen en wat we van jou nodig hebben.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Formulier",
        wij: "We sturen een formulier over je werk, je klanten en je werkwijze, en vullen alvast in wat we al weten.",
        jij: "Aanvullen en verbeteren wat er staat.",
      },
      {
        titel: "Gesprek",
        wij: "We vragen door op de klussen die je het liefst doet en de vragen die klanten je aan de telefoon stellen.",
        jij: "Tijd om over je vak te vertellen.",
      },
      {
        titel: "Zoekwoorden",
        wij: "We zoeken uit welke woorden je klanten typen, en welke je beter weglaat omdat ze de verkeerde klussen trekken.",
        jij: "Niets, dit doen wij.",
      },
      {
        titel: "Schrijven en nakijken",
        wij: "Per pagina één onderwerp, met de vragen van je klanten als kop en het antwoord eerst. Daarna kijken we elke tekst regel voor regel na.",
        jij: "Meelezen en corrigeren waar we je vak nog niet goed genoeg begrijpen.",
      },
    ],
  },

  // bron: FACTS (teksten in de bouwprijs); CALC TYPE_OPTIONS, included, kop "Geen pagina-telling";
  // F4 (Luca 4 dec): teksten niet los
  prijs: {
    eyebrow: "Kosten",
    kop: ["Wat kosten", "websiteteksten?"],
    intro:
      "Bij een nieuwe website zitten alle teksten in de bouwprijs, dus je betaalt er niet apart voor. De prijs hangt af van het type website, niet van het aantal pagina's tekst.",
    bladTitel: "Indicatie, teksten inbegrepen",
    regels: [
      { soort: "calculator", type: "eenvoudig" },
      { soort: "calculator", type: "vakbedrijf" },
      { soort: "calculator", type: "maatwerk" },
    ],
    inbegrepen: {
      kop: "In de bouwprijs",
      punten: [
        "Alle teksten, door ons geschreven",
        "Strategie en positionering",
        "Lokale SEO-basis met je Google Bedrijfsprofiel",
        "Ontwerp dat vertrouwen wekt",
      ],
    },
    noot: "Dit is een indicatie. De teksten schrijven we als onderdeel van een website die we bouwen.",
  },

  // bron: lib/site.ts reviews.items[11] Alessandro Stinis ("dacht goed mee over de structuur, uitstraling en teksten")
  reviews: { kop: ["Klanten over structuur en tekst,", "zoals ze het zelf schreven."], startBij: 11 },

  faq: {
    kop: "Vragen over websiteteksten.",
    vragen: [
      {
        // bron: FACTS (Luca 27 nov: teksten in de bouwprijs); WERKWIJZE fase 2 r54 ("niet als opvulling achteraf,
        // maar als onderdeel van het ontwerp, geschreven op wat je klant intikt bij Google")
        q: "Zitten de teksten in de prijs van een website?",
        a: "Ja. Bij elke website die we bouwen schrijven we alle teksten zelf, en dat zit in de bouwprijs. Je betaalt er dus niet apart voor. Dat hoort ook zo, want bij ons horen de teksten bij het ontwerp. We schrijven ze tegelijk, op wat je klant intikt bij Google, zodat tekst en pagina bij elkaar passen.",
      },
      {
        // bron: vanesch.ts fases (formulier, al half ingevuld); WERKWIJZE fase 1, r582-586, nodig r135-136
        q: "Moet ik zelf iets aanleveren voor de teksten?",
        a: "Weinig. Je vult een formulier in over je werk en je klanten, en we voeren een gesprek over je vak. Wat we al weten, staat alvast in het formulier, zodat jij vooral aanvult en verbetert. Daarna lees je de teksten en corrigeer je waar we je vak nog niet goed genoeg begrijpen. Foto's van je eigen werk helpen altijd.",
      },
      {
        // bron: F4 (Luca 4 dec: "Website teksten niet los"); groei-analyse: bouwbrief regel 6
        q: "Schrijven jullie ook teksten voor een bestaande website?",
        a: "Nee. We schrijven de teksten als onderdeel van een website die we bouwen. Vaak zit het probleem ook niet alleen in de teksten maar in de opbouw van de pagina's, en dan lost een nieuwe tekst het niet op. Wat er op jouw site het meeste oplevert, hoor je in de gratis groei-analyse.",
      },
      {
        // bron: SITE waarom ("Eigen AI-systemen ... nooit als vervanging van strategie"), methode.aiNote
        // ("research, structuur en kwaliteit"); WERKWIJZE fase 3 r67; WERKWIJZE r582-586
        q: "Schrijven jullie met AI?",
        a: "We gebruiken eigen AI-systemen voor research, structuur en kwaliteit, maar nooit als vervanging van strategie. De inhoud komt uit jouw formulier, het gesprek en het zoekwoordonderzoek, en elke tekst wordt regel voor regel nagekeken voordat jij hem ziet. Wat er over je vak staat, komt van jou, en jij leest alles voordat het live gaat.",
      },
      {
        // bron: vanesch.ts pijlers (één onderwerp en één zoekterm), CASE r271-274 (titels als lijsten met
        // zoekwoorden); GOOGLE (people-first, niet om rankings te manipuleren)
        q: "Wat zijn SEO-teksten precies?",
        a: "Teksten die gevonden worden omdat ze antwoord geven op wat mensen zoeken. Het zoekwoord staat in de titel en de kop, en de rest schrijven we voor de lezer. Google zegt zelf dat het teksten wil belonen die voor mensen zijn gemaakt. Eén zoekterm in de titel en de rest voor de lezer: daar kom je het verst mee.",
        link: { label: "Google over teksten voor mensen", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      },
    ],
  },

  // Links: omhoog naar de ouder (anker PAGINAS interne_links_uit[0]) en de calculator (PAGINAS secties prijs).
  // bron zinnen: GBP omschrijving ("Strategie, branding, teksten, lokale SEO en de bouw zitten bij ons in één
  // hand"); CALC included ("Alle teksten, door ons geschreven")
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Teksten horen bij de hele site.",
    items: [
      { titel: "Webdesign inclusief alle teksten", zin: "Strategie, ontwerp, tekst en de bouw in één hand, voor een site die klopt.", href: "/" },
      { titel: "Bereken je website, teksten inbegrepen", zin: "Een indicatie waarin de teksten al zijn meegerekend.", href: "/website-kosten-calculator" },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts; PAGINAS secties (Eykelenboom-regel bij de knop)
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // bron: GBP beschrijving (wat je doet, voor wie en waarom jij); bouwbrief regel 6
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Zegt je site nu", "waarom jij?"],
    tekst:
      "In de gratis groei-analyse bekijken we je website en je Google-profiel. Je hoort of je teksten een bezoeker overtuigen, en waar aanvragen nu blijven liggen.",
  },
};
