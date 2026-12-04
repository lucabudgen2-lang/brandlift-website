/* ============================================================
   DIENST · Landingspagina laten maken (/diensten/landingspagina-laten-maken)
   SEO-ronde 2, deel A (web-tak). Ouder: / (Home > Diensten > dienst).

   Bronnen (afkortingen in de commentaren hieronder):
   - PAGINAS   vault klanten/brandlift-website/seo-ronde-2/paginas.json,
               object "/diensten/landingspagina-laten-maken" (H1, title,
               meta, secties, FAQ-onderwerpen, ankers: letterlijk)
   - GBP       vault klanten/brandlift-website/gbp/inhoud.json diensten[5]
               "Landingspagina laten maken" en omschrijving ("in één hand")
   - CONVERSIE app/diensten/conversie-optimalisatie/page.tsx aanpak r67-98
               (Heldere boodschap r71, Bewijs en vertrouwen r76, Route naar
               contact r81, Snelheid en mobiel r86)
   - METHODE   lib/site.ts methode.steps stap 07 ("advertenties" na livegang)
   - WERKWIJZE app/werkwijze/page.tsx (fases, nodig, r582-586)
   - CASE      app/cases/hovenier-eykelenboom/page.tsx (opleveringen "Website
               van 34 pagina's", onderzoek "188 zoekwoorden onderzocht",
               devPunten "Rond 2.000 woorden per dienstpagina", startpunt:
               oude site met één pagina voor alles; nieuw: "Een pagina per
               dienst en per categorie") en het schermbeeld
               public/images/voorbeelden/eykelenboom.jpg (op /voorbeelden):
               offerteformulier naast de kop
   - CALC      lib/calculator.ts
   - GOOGLEADS support.google.com/google-ads/answer/2404197 (kwaliteitsscore:
               landingspagina-ervaring, "hoe relevant en nuttig uw
               landingspagina is")
   F2: geen bedrag voor een losse pagina, "in overleg" (Luca 4 dec: "mag
   niet genoemd worden"). F4 (Luca 4 dec 2026): teksten niet los; logo, huisstijl, landingspagina, onderhoud en technische SEO wel los; SEO-abonnement NIET op een bestaande site; merkstrategie open.
   Open: F5 (geen openbare campagnepagina van een klant).
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const landingspaginaLatenMaken: DienstData = {
  pad: "/diensten/landingspagina-laten-maken",
  // bron: GBP diensten[5].naam
  naam: "Landingspagina laten maken",
  // bron: PAGINAS title + meta (letterlijk)
  meta: {
    titel: "Landingspagina laten maken voor meer aanvragen",
    beschrijving:
      "Landingspagina laten maken voor één dienst of campagne: één boodschap, één actie en een kort formulier. Gebouwd om bezoekers om te zetten in aanvragen.",
  },
  bijgewerkt: "2026-12-03",

  // bron: PAGINAS h1; intro: GBP beschrijving ("Een losse pagina voor één dienst of campagne, met één duidelijke
  // actie die overal binnen handbereik is en een formulier dat niet meer vraagt dan nodig"); PAGINAS secties
  // (campagne, één dienst, advertentie); voordelen: GBP, CONVERSIE r81, GBP omschrijving ("in één hand")
  hero: {
    eyebrow: "Landingspagina laten maken",
    h1: "Landingspagina laten maken voor één dienst of campagne",
    intro:
      "Een landingspagina laten maken loont als je bezoekers met één vraag binnenkomen, via een advertentie of een zoekopdracht naar één dienst. Zo'n pagina heeft één boodschap, één actie die overal binnen handbereik is en een formulier dat niet meer vraagt dan nodig.",
    voordelen: ["Eén boodschap, één actie", "Een formulier dat niet meer vraagt dan nodig", "Tekst en ontwerp in één hand"],
  },

  uitleg: {
    eyebrow: "Wat een landingspagina is",
    kop: ["Eén pagina,", "één taak."],
    // bron: GBP beschrijving
    inleiding: "Een landingspagina is een losse pagina voor één dienst of campagne, gebouwd rond één actie: de aanvraag.",
    alineas: [
      // bron: GBP beschrijving; CONVERSIE r81 (één duidelijke actie, overal binnen handbereik); PAGINAS faq-bron
      "Een gewone pagina vertelt een deel van je verhaal en wijst door naar de rest van je site. Een landingspagina staat op zichzelf. Wie erop landt, komt met één vraag binnen en moet op dezelfde pagina antwoord, bewijs en een formulier vinden. Daarom staat er één duidelijke actie op, overal binnen handbereik.",
      // bron: CONVERSIE r71 (heldere boodschap: binnen een paar seconden duidelijk wat je doet, voor wie en waarom
      // jij), r76 (reviews en echt werk op de plek waar de twijfel ontstaat), r81 (formulier dat niet meer vraagt
      // dan nodig; twijfel tussen bellen en mailen: beide); WERKWIJZE nodig r135-136 (eigen foto's, geen stock)
      "De opbouw volgt de vragen die een bezoeker zich stelt. Eerst de belofte: zit ik hier goed, en wat krijg ik? Dan het bewijs, met reviews en eigen werk op de plek waar de twijfel ontstaat. En dan de route naar contact, met een formulier dat niet meer vraagt dan nodig. Twijfelt iemand tussen bellen of mailen, dan bieden we beide.",
      // bron: PAGINAS secties ("wanneer een losse pagina loont: een campagne, één dienst of een advertentie").
      // Geen bewering dat wij campagnes beheren: de pagina is geschikt voor advertenties, meer niet.
      "Een losse pagina loont als je een campagne draait, als je één dienst apart onder de aandacht wilt brengen, of als je adverteert en de bezoeker meteen op de juiste plek wilt laten landen. De landingspagina is dan de plek waar je advertentie naartoe wijst.",
    ],
    voorWie: {
      kop: "Een landingspagina past bij je als",
      // bron: PAGINAS secties (campagne, één dienst, advertentie)
      past: [
        "je een campagne of advertentie op één plek wilt laten landen",
        "je één dienst apart onder de aandacht wilt brengen",
        "je bezoekers met één duidelijke vraag binnenkomen",
      ],
    },
  },

  // Signatuursectie: doorsnede van een landingspagina (belofte, bewijs, formulier; PAGINAS secties
  // "opbouw van een landingspagina die werkt: belofte, bewijs, formulier (uitlegtekening)").
  // Labels zijn woorden uit de alinea's hierboven. bron per onderdeel: kop CONVERSIE r71; formulier
  // CONVERSIE r81 + schermbeeld voorbeelden/eykelenboom.jpg (formulier naast de kop); reviews CONVERSIE r76;
  // project WERKWIJZE r135-136; vragen lib/cases/vanesch.ts pijlers ("Echte vragen ... als kop, het antwoord
  // eerst"); contact CONVERSIE r81
  tekening: {
    eyebrow: "Zo is hij opgebouwd",
    kop: ["Belofte, bewijs,", "formulier."],
    intro: "Wijs een blok aan en je ziet wat het doet. Van boven naar beneden volgt de pagina de vragen van je bezoeker.",
    bijschrift: "Een werktekening van een landingspagina, geen schermafbeelding.",
    tekening: {
      soort: "pagina",
      onderdelen: [
        { deel: "kop", label: "Belofte", uitleg: "Eén kop die zegt wat je doet en voor wie. Binnen een paar seconden ziet de bezoeker dat hij goed zit." },
        { deel: "formulier", label: "Formulier", uitleg: "Zichtbaar zonder te scrollen en niet langer dan nodig. Wie al overtuigd is, hoeft niet verder te lezen." },
        { deel: "reviews", label: "Bewijs", uitleg: "Reviews van echte klanten, op de plek waar de twijfel ontstaat." },
        { deel: "project", label: "Eigen werk", uitleg: "Een project dat bij deze ene dienst hoort, met je eigen foto's." },
        { deel: "vragen", label: "Vragen", uitleg: "De vragen die klanten je aan de telefoon ook stellen, met het antwoord eerst." },
        { deel: "contact", label: "Bellen of mailen", uitleg: "Twijfelt iemand, dan kan hij allebei. De actie blijft overal binnen handbereik." },
      ],
    },
  },

  // bron: CASE (Eykelenboom): startpunt (oude site, één pagina deed alles), "Een pagina per dienst en per
  // categorie", opleveringen ("Website van 34 pagina's"), onderzoek ("188 zoekwoorden onderzocht"), devPunten
  // ("Rond 2.000 woorden per dienstpagina"); schermbeeld /images/voorbeelden/eykelenboom.jpg (formulier naast de
  // kop). Geen openbare campagnepagina van een klant (F5), dus eerlijk als "dezelfde opbouw".
  // Geen Eykelenboom-vlag in dit blok: het cijfer komt niet uit een landingspagina (staat al bij de knop). Anker: PAGINAS interne_links_uit[1].
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Hovenier Eykelenboom:", "elke dienst een eigen pagina."],
    tekst:
      "Op de oude site van Hovenier Eykelenboom moest één pagina alles doen. Op de nieuwe site kreeg elke dienst een eigen pagina, zodat wie op één klus zoekt, uitkomt op een pagina over die klus. Het offerteformulier staat naast de kop, zichtbaar zonder te scrollen. Die opbouw gebruiken we ook voor een landingspagina.",
    klant: "Hovenier Eykelenboom",
    domein: "hoveniereykelenboom.nl",
    beeld: {
      src: "/images/voorbeelden/eykelenboom.jpg",
      alt: "Homepage van Hovenier Eykelenboom met het offerteformulier naast de kop",
      breedte: 1440,
      hoogte: 1000,
    },
    feiten: [
      { waarde: "34", label: "pagina's, met een eigen pagina per dienst" },
      { waarde: "188", label: "zoekwoorden onderzocht voor de opbouw" },
      { waarde: "2.000", label: "woorden per dienstpagina, ongeveer" },
    ],
    link: { label: "Case van Hovenier Eykelenboom", href: "/cases/hovenier-eykelenboom" },
  },

  // bron: WERKWIJZE fase 1 (gesprek van een half uur), fase 2 (teksten, één feedbackronde, eigen beeld),
  // fase 3 (snel, mobiel-first, "Formulieren die getest zijn, niet aangenomen"), fase 4 (laatste controle,
  // akkoord), r582-586 (jij corrigeert); vanesch.ts pijlers (vragen als kop, antwoord eerst)
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Van één vraag", "naar één pagina."],
    intro: "Een landingspagina is kleiner dan een hele site, maar de volgorde is dezelfde: eerst begrijpen, dan schrijven en bouwen.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Gesprek",
        wij: "We willen weten voor welke dienst of campagne de pagina is, wie erop landt en wat die bezoeker moet doen.",
        jij: "Een gesprek van een half uur.",
      },
      {
        titel: "Belofte en tekst",
        wij: "We schrijven de belofte, kiezen het bewijs en zetten de vragen van je klanten erbij, met het antwoord eerst.",
        jij: "Correcties waar we je vak nog niet goed genoeg begrijpen.",
      },
      {
        titel: "Ontwerp en bouw",
        wij: "We ontwerpen en bouwen de pagina, snel en mobiel-first, met een formulier dat we zelf testen.",
        jij: "Foto's van je eigen werk en één feedbackronde.",
      },
      {
        titel: "Livegang",
        wij: "Na een laatste controle op snelheid, mobiel en het formulier zetten we de pagina live.",
        jij: "Je akkoord op de laatste versie.",
      },
    ],
  },

  // bron: F2 (geen bedrag, in overleg) en F4 (los: ja), Luca 4 dec; CALC TYPE_OPTIONS voor een hele site;
  // CALC included; WERKWIJZE r118-119 (vooraf weten wat het kost)
  prijs: {
    eyebrow: "Kosten",
    kop: ["Wat kost", "een landingspagina?"],
    intro:
      "Voor een landingspagina noemen we geen vaste prijs, want de omvang verschilt per campagne. Een losse pagina naast je huidige website kan ook. Voor een hele website staan de prijzen op het blad.",
    bladTitel: "Indicatie",
    regels: [
      {
        soort: "eigen",
        label: "Losse landingspagina, naast je huidige site",
        toelichting: "De omvang verschilt per campagne. We bespreken eerst wat je nodig hebt.",
        bedrag: "in overleg",
      },
      { soort: "calculator", type: "eenvoudig" },
      { soort: "calculator", type: "vakbedrijf" },
    ],
    inbegrepen: {
      kop: "Bij een hele website inbegrepen",
      punten: ["Alle teksten, door ons geschreven", "Lokale SEO-basis met je Google Bedrijfsprofiel", "Ontwerp dat vertrouwen wekt"],
    },
    noot: "Dit zijn indicaties. De prijs ligt vast voordat we gaan bouwen.",
  },

  // bron: lib/site.ts reviews.items[12] Marina Kuipers ("hoe de website vertrouwen moet opbouwen ... doelgerichter")
  reviews: { kop: ["Klanten over de samenwerking,", "letterlijk overgenomen."], startBij: 12 },

  faq: {
    kop: "Vragen over een landingspagina.",
    vragen: [
      {
        // bron: GBP beschrijving; CONVERSIE r81
        q: "Wat is het verschil tussen een landingspagina en een gewone pagina?",
        a: "Een gewone pagina is een deel van je site en wijst de bezoeker door naar andere pagina's. Een landingspagina staat op zichzelf: één dienst of campagne, één boodschap en één actie die overal binnen handbereik is. Wie erop landt, vindt daar de belofte, het bewijs en een kort formulier, zonder eerst door je hele site te hoeven zoeken.",
      },
      {
        // bron: F4 (Luca 4 dec: "Landingspagina wel"); groei-analyse: bouwbrief regel 6
        q: "Kan een landingspagina bij mijn bestaande website?",
        a: "Ja. Een landingspagina maken we ook los, naast je huidige website, bijvoorbeeld voor een advertentiecampagne. Of een losse pagina of een nieuwe opbouw van je site meer oplevert, bekijken we in de gratis groei-analyse van je website en je Google-profiel.",
      },
      {
        // bron: F2 (Luca 4 dec: geen bedrag, in overleg); CALC TYPE_OPTIONS eenvoudig (vanaf €1.500), included; WERKWIJZE r118-119
        q: "Wat kost een landingspagina laten maken?",
        a: "Daar noemen we geen vaste prijs voor, want de omvang verschilt per campagne. Of een landingspagina in jouw situatie past en wat hij kost, vraag je in de gratis groei-analyse, waarin we je website en je Google-profiel bekijken. Voor een complete website geldt onze staffel, vanaf €1.500, met de teksten en de lokale SEO-basis erin.",
      },
      {
        // bron: PAGINAS secties (een losse pagina voor een advertentie); GOOGLEADS (landingspagina-ervaring telt mee
        // in de kwaliteitsscore: relevant en nuttig voor wie klikt). Geen bewering dat wij campagnes beheren.
        q: "Werkt een landingspagina ook met Google Ads?",
        a: "Ja, daar is hij geschikt voor: een advertentie stuurt de bezoeker naar één pagina die precies over die advertentie gaat, met de belofte en het formulier waar de advertentie om draaide. Google weegt bij een zoekadvertentie ook mee hoe relevant en nuttig de pagina is voor wie klikt. Wij bouwen de pagina zo dat hij klaar is voor je advertenties.",
        link: { label: "Google Ads over de kwaliteitsscore", href: "https://support.google.com/google-ads/answer/2404197?hl=nl" },
      },
    ],
  },

  // Links: omhoog naar de ouder (anker PAGINAS interne_links_uit[0]) en de calculator (PAGINAS secties prijs).
  // bron zinnen: lib/site.ts services[0] (strategie, paginastructuur, copy); CALC (type, extra's)
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Liever meteen een hele site?",
    items: [
      { titel: "Webdesign voor je hele site", zin: "Hoe we een complete website bouwen, met een eigen pagina per dienst en de teksten erin.", href: "/" },
      { titel: "Bereken wat een hele website kost", zin: "Een indicatie op basis van het type site en de extra's die je kiest.", href: "/website-kosten-calculator" },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts; PAGINAS secties (Eykelenboom-regel bij de knop)
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // bron: bouwbrief regel 6 (website en Google-profiel, grootste lekken)
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Waar landen je bezoekers", "nu eigenlijk?"],
    tekst:
      "In de gratis groei-analyse bekijken we je website en je Google-profiel. Je hoort waar de grootste lekken zitten en of een landingspagina daar het antwoord op is.",
  },
};
