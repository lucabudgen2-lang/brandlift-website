/* ============================================================
   /groei-analyse · het hoofdaanbod van de site (SEO-ronde 2)
   Sjabloon: components/templates/DienstPagina.tsx

   Bronnen (vault klanten/brandlift-website/seo-ronde-2 tenzij anders):
   - paginas.json, object "/groei-analyse": H1, title, meta, secties,
     FAQ-onderwerpen, ankers. Letterlijk overgenomen.
   - ARCHITECTUUR.md besluit 7 (wat de bezoeker krijgt) en besluit 8
     (Service-schema met een Offer van 0 euro).
   - BOUWBRIEF regel 6: beloof alleen dat we website en Google-profiel
     bekijken, de grootste lekken benoemen, het samen doorlopen in een
     gesprek van 30 minuten, en dat het gratis is. GEEN levertermijn en
     geen omvang.
   - F1 beantwoord (Luca, 4 dec 2026): "ik lever geen groeianalyse, hij
     wordt gepresenteerd op een call". Dus geen rapport of pdf; we laten
     de analyse zien in het gesprek.
   - app/contact/page.tsx r28-48 (stappen na een aanvraag) en r52-73 (FAQ):
     reactie binnen één werkdag, vooraf kijken naar site, profiel en wie
     erboven staat, een half uur, "ook als dat betekent dat je ons niet
     nodig hebt", geen factuur, niets voorbereiden.
   - gbp/inhoud.json: diensten "Groei-analyse van je website" (ook als je
     daarna niet met ons verdergaat), "Lokale SEO", "Conversie-
     optimalisatie", "Google Bedrijfsprofiel optimaliseren", "Lokale
     vermeldingen", "Websiteteksten", "Landingspagina laten maken",
     "Website voor vakbedrijven".
   - Eykelenboom: app/cases/hovenier-eykelenboom/page.tsx r41-63 en r269
     (zes pagina's, één moest alles doen; 34 pagina's; 188 zoekwoorden;
     werkgebied "Den Haag en 12+ plaatsen eromheen") en r487 (profiel
     ingericht). Het cijfer 2 naar 24 komt ALLEEN via toonEykelenboom.
   - Prijs: lib/calculator.ts (regel van soort "calculator") en
     geheugen brandlift-company-facts (teksten en lokale SEO-basis in de
     bouwprijs).
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const groeiAnalyse: DienstData = {
  pad: "/groei-analyse",
  naam: "Gratis groei-analyse",
  // bron: paginas.json /groei-analyse (title, meta)
  meta: {
    titel: "Gratis groei-analyse: website en Google-profiel",
    beschrijving:
      "Gratis groei-analyse van je website en Google-profiel. Je ziet waar je staat, waar aanvragen blijven liggen en wat wij eraan zouden doen.",
  },
  bijgewerkt: "2026-12-03",
  // bron: REDIRECTS-EN-NAV §2.5 en ARCHITECTUUR besluit 6 (kruimelpad)
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Diensten", path: "/diensten" },
    { name: "Conversie-optimalisatie", path: "/diensten/conversie-optimalisatie" },
  ],
  // bron: ARCHITECTUUR besluit 8 ("Service met een Offer van 0 euro")
  schemaAanbod: { prijs: 0 },

  // bron: paginas.json (H1); lib/site.ts problem ("Je levert goed werk",
  // "de telefoon blijft stil"); contact r42-49; BOUWBRIEF regel 6 (voordelen)
  hero: {
    eyebrow: "Gratis groei-analyse",
    h1: "Gratis groei-analyse van je website en Google-profiel",
    intro:
      "Je levert goed werk, maar de telefoon gaat minder vaak dan je zou willen. In de groei-analyse bekijken we je website en je Google-profiel zoals een klant ze ziet, en leggen we ze naast de bedrijven die nu boven je staan. Daarna lopen we samen door waar aanvragen blijven liggen.",
    voordelen: ["Website en Google-profiel bekeken", "Je ziet waar aanvragen blijven liggen", "We laten het je zien in een call van een half uur"],
  },

  uitleg: {
    eyebrow: "Wat we bekijken",
    kop: ["We kijken waar een klant kijkt.", "En naar wie er boven je staat."],
    // bron: paginas.json sectie 2; contact r42-44
    inleiding:
      "In de groei-analyse kijken we naar drie dingen: je website, je Google-profiel en de bedrijven die nu boven je staan in Google.",
    alineas: [
      // bron: ARCHITECTUUR besluit 7 (vindbaarheid, vertrouwen, route naar contact);
      // gbp Websiteteksten ("binnen een paar seconden ... wat je doet, voor wie");
      // case Eykelenboom r269 (één pagina moest alles doen); gbp Lokale SEO
      // ("de klus die je wilt, in de regio waar je werkt"); gbp Conversie-
      // optimalisatie (bewijs waar de twijfel ontstaat, route naar contact);
      // gbp Website voor vakbedrijven (formulier dat werkt op de telefoon)
      "Op je website beginnen we bovenaan. Zie je binnen een paar seconden wat je doet en in welke regio? Heeft elke dienst een eigen pagina, of moet één pagina alles doen? Dat helpt bepalen of je gevonden wordt op de klussen die je wilt, in de regio waar je werkt. Daarna kijken we naar vertrouwen: staat het bewijs van je eigen werk op de plek waar een bezoeker twijfelt? En tot slot de route naar contact, want ook op een telefoon moet een bezoeker je zonder zoeken kunnen bellen of een aanvraag doen.",
      // bron: gbp Google Bedrijfsprofiel optimaliseren (categorieën, diensten,
      // kaartblok); gbp Lokale vermeldingen (naam, adres, telefoon gelijk);
      // ARCHITECTUUR besluit 7 (naast de bedrijven die er nu boven staan)
      "Dan je Google-profiel. Staan de juiste categorieën en diensten erin, en zijn je naam, adres en telefoon gelijk aan wat er op je website staat? We leggen het naast de profielen van de bedrijven die nu wel in het kaartblok staan, zodat je ziet waar het verschil zit.",
      // bron: BOUWBRIEF regel 6 (de grootste lekken, gesprek van 30 minuten);
      // contact r49 ("wat wij zouden doen. Ook als dat betekent dat je ons niet
      // nodig hebt"); gbp Groei-analyse ("ook als je daarna niet met ons verdergaat")
      "Uit al dat kijken halen we de grootste lekken: de plekken waar nu aanvragen blijven liggen. Die laten we je zien in een call van een half uur, met wat wij eraan zouden doen. Of je daarna met ons verdergaat, beslis je zelf.",
    ],
    // bron: paginas.json sectie "voor wie wel en niet: vakbedrijven en
    // dienstverleners met een bestaand bedrijf"; formulier vraagt de website
    voorWie: {
      kop: "Dit past bij jou als",
      past: [
        "je een vakbedrijf of dienstverlener bent met een bestaand bedrijf",
        "je al een website of een Google-profiel hebt",
        "je wilt weten waar aanvragen blijven liggen voordat je ergens in investeert",
      ],
      pastNiet: {
        kop: "Minder geschikt als",
        punten: ["je bedrijf nog moet starten en er nog niets online staat"],
      },
    },
  },

  // Signatuursectie: een doorsnede van een pagina, geanonimiseerd (paginas.json
  // sectie 3: "een geanonimiseerd voorbeeld ... zonder klantnaam of cijfers").
  // Elk label staat ook in de lopende tekst hierboven.
  tekening: {
    eyebrow: "Zo lezen we je website",
    kop: ["Van boven naar beneden,", "zoals een klant hem leest."],
    intro: "We volgen je pagina in de volgorde waarin een bezoeker hem ziet. Bij elk blok kijken we of het hem dichter bij een aanvraag brengt.",
    bijschrift: "Een werktekening van een pagina, geen echte klantsite. Er staan geen namen of cijfers in.",
    tekening: {
      soort: "pagina",
      onderdelen: [
        // bron: gbp Websiteteksten
        { deel: "kop", label: "Wat je doet", uitleg: "Zie je binnen een paar seconden wat je doet, voor wie en in welke regio?" },
        // bron: gbp Landingspagina laten maken ("een formulier dat niet meer vraagt
        // dan nodig"); gbp Website voor vakbedrijven (werkt op de telefoon)
        { deel: "formulier", label: "Route naar contact", uitleg: "Kan een bezoeker je bellen of een aanvraag doen zonder te zoeken, ook op zijn telefoon? En vraagt het formulier niet meer dan nodig?" },
        // bron: gbp Conversie-optimalisatie
        { deel: "reviews", label: "Bewijs", uitleg: "Staan je reviews en foto's van je eigen werk op de plek waar een bezoeker twijfelt?" },
        // bron: case Eykelenboom r269; gbp Lokale SEO (dienst- en plaatspagina's)
        { deel: "diensten", label: "Pagina per dienst", uitleg: "Heeft elke dienst een eigen pagina, of moet één pagina alles doen?" },
        // bron: gbp Lokale vermeldingen
        { deel: "contact", label: "Naam, adres en telefoon", uitleg: "Staan ze erop, en zijn ze gelijk aan wat er in je Google-profiel staat?" },
      ],
    },
  },

  // bron: app/cases/hovenier-eykelenboom/page.tsx r41-63, r269, r487;
  // lib/site.ts caseEykelenboom.blocks (aanpak). Cijfer alleen via de vlag.
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Hovenier Eykelenboom:", "eerst kijken, dan bouwen."],
    tekst:
      "De oude website van deze Haagse hovenier telde zes pagina's, en één daarvan moest alles doen. We brachten eerst in kaart waar zijn klanten op zoeken. Daarna bouwden we de site opnieuw op, met een pagina per dienst en per werkgebied, een merk dat bij het werk past en een ingericht Google-profiel.",
    klant: "Hovenier Eykelenboom",
    domein: "hoveniereykelenboom.nl",
    beeld: {
      src: "/images/voorbeelden/eykelenboom.jpg",
      alt: "De website van Hovenier Eykelenboom, gebouwd door Brandlift",
      breedte: 1440,
      hoogte: 1000,
    },
    feiten: [
      { waarde: "188", label: "zoekwoorden onderzocht" },
      { waarde: "34", label: "pagina's op de nieuwe site" },
      { waarde: "12+", label: "plaatsen rond Den Haag in het werkgebied" },
    ],
    toonEykelenboom: true,
  },

  // bron: contact r30-49 (bevestiging, binnen 1 werkdag, moment dat jou uitkomt,
  // vooraf kijken, een half uur) en r63-64 (niets voorbereiden). F1 (Luca
  // 4 dec): gepresenteerd in een call, geen levertermijn.
  werkwijze: {
    eyebrow: "Hoe het gaat",
    kop: ["Drie stappen.", "Het meeste werk ligt bij ons."],
    intro: "Je ziet per stap wat wij doen en wat we van jou nodig hebben.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Aanvraag",
        wij: "We reageren binnen één werkdag en stellen een moment voor het gesprek voor dat jou uitkomt.",
        jij: "Je gegevens en het adres van je website.",
      },
      {
        titel: "Analyse",
        wij: "We bekijken je website, je Google-profiel en wie er in je regio boven je staat, en zoeken de grootste lekken.",
        jij: "Niets. Wat we nodig hebben, staat online.",
      },
      {
        titel: "De call",
        wij: "In een call van een half uur laten we zien wat er goed gaat, waar aanvragen blijven liggen en wat wij eraan zouden doen.",
        jij: "Een half uur, en je eigen kennis: welke klussen je het liefst doet en waar je klanten vandaan komen.",
      },
    ],
  },

  // bron: gbp Groei-analyse ("ook als je daarna niet met ons verdergaat");
  // contact r56 ("er volgt geen factuur"); lib/calculator.ts (vanaf-prijs);
  // brandlift-company-facts (teksten en lokale SEO-basis in de bouwprijs);
  // ARCHITECTUUR besluit 7 en BOUWBRIEF regel 6 (wat erin zit)
  prijs: {
    eyebrow: "Kosten",
    kop: ["Gratis.", "Ook als je daarna niet verdergaat."],
    intro:
      "De groei-analyse kost je niets en er volgt geen factuur. Je hoort waar aanvragen blijven liggen en wat wij eraan zouden doen, ook als je daarna niet met ons verdergaat.",
    bladTitel: "Wat het kost",
    regels: [
      {
        soort: "eigen",
        label: "Groei-analyse van je website en Google-profiel",
        toelichting: "Inclusief de call waarin we de analyse met je doorlopen.",
        bedrag: "gratis",
      },
      {
        soort: "calculator",
        type: "eenvoudig",
        toelichting: "Ter indicatie, als je daarna een nieuwe website wilt. De teksten en een lokale SEO-basis zitten erin.",
      },
    ],
    inbegrepen: {
      kop: "In de analyse",
      punten: [
        "Je website: vindbaarheid, vertrouwen en de route naar contact",
        "Je Google-profiel naast de bedrijven boven je",
        "De grootste lekken, met wat wij eraan zouden doen",
      ],
    },
    noot: "De analyse is gratis en vrijblijvend. De websiteprijs is een indicatie uit onze calculator.",
  },

  reviews: { kop: ["Wat klanten zeggen", "over de samenwerking."], startBij: 0 },

  // FAQ: elk antwoord met bron. "Hoe snel heb ik de analyse?" en "Wat is het
  // verschil met een groeigesprek?" uit paginas.json staan er bewust NIET in:
  // de analyse wordt niet geleverd maar in de call gepresenteerd (F1, Luca
  // 4 dec), en het verschil met het groeigesprek is niet vastgelegd.
  faq: {
    kop: "Vragen over de groei-analyse.",
    vragen: [
      {
        // bron: gbp Groei-analyse van je website; contact r56
        q: "Is de groei-analyse echt gratis en vrijblijvend?",
        a: "Ja. Je betaalt niets en er volgt geen factuur. Je hoort waar aanvragen blijven liggen en wat wij eraan zouden doen, ook als je daarna niet met ons verdergaat. Blijkt dat we niet de juiste partij voor je zijn, dan zeggen we dat gewoon.",
      },
      {
        // bron: BOUWBRIEF regel 6; contact r42-49
        q: "Wat krijg ik precies?",
        a: "We bekijken je website en je Google-profiel en leggen ze naast de bedrijven die nu boven je staan. Daaruit halen we de grootste lekken: de plekken waar aanvragen blijven liggen. In de call lopen we die met je door, met wat wij eraan zouden doen.",
      },
      {
        // bron: Luca 4 dec 2026 (F1): "ik lever geen groeianalyse, hij wordt
        // gepresenteerd op een call"
        q: "Krijg ik de analyse als rapport?",
        a: "Nee. We sturen geen rapport, we laten de analyse zien in een call van een half uur. Zo kun je meteen vragen stellen en hoor je per punt wat wij eraan zouden doen.",
      },
      {
        // bron: contact r63-64 ("Wat moet ik voorbereiden? Niets.")
        q: "Wat moet ik voorbereiden?",
        a: "Niets. Het adres van je website is genoeg om te beginnen. In het gesprek helpt het als je kunt vertellen welke klussen je het liefst doet en waar je klanten vandaan komen.",
      },
      {
        // bron: contact r38 en r59-60 (reactietijd, bereikbaarheid). Dit is de
        // reactie op je aanvraag; de analyse zelf wordt in de call gepresenteerd (F1).
        q: "Hoe snel reageren jullie op mijn aanvraag?",
        a: "Binnen één werkdag, meestal sneller. We stellen dan een moment voor het gesprek voor dat jou uitkomt. Bel je liever meteen, dan zijn we van maandag tot en met zaterdag bereikbaar tussen 08:00 en 20:00.",
      },
    ],
  },

  // Interne links: alleen de twee doelen uit paginas.json (omhoog naar de
  // ouder, en de case). Het anker naar de case staat in de hero en het
  // bewijsblok als het Eykelenboom-cijfer (BOUWBRIEF regel 2: dat cijfer typen
  // we niet zelf). Het sjabloon eist minstens twee verwante items, daarom staat
  // de case hier nog een keer, met een eigen tekst (afwijking, ter beslissing).
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Wat er na de analyse kan komen.",
    items: [
      {
        // anker: paginas.json ("conversie van je site verbeteren"); zin: gbp
        // Conversie-optimalisatie ("Meer aanvragen uit dezelfde bezoekers")
        titel: "Conversie van je site verbeteren",
        zin: "De analyse laat zien waar het lekt. Hier lees je hoe we daarna meer aanvragen uit dezelfde bezoekers halen.",
        href: "/diensten/conversie-optimalisatie",
      },
      {
        // bron: case Eykelenboom r269 en caseEykelenboom.blocks (aanpak)
        titel: "De nieuwe site van een Haagse hovenier",
        zin: "Van zes pagina's naar een site met een pagina per dienst en per werkgebied.",
        href: "/cases/hovenier-eykelenboom",
      },
    ],
  },

  aanbod: AANBOD_GROEI_ANALYSE,

  // bron: BOUWBRIEF regel 6; contact r42-49
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Benieuwd waar jouw aanvragen", "blijven liggen?"],
    tekst: "Laat je gegevens en je website achter. We bekijken je site en je Google-profiel en laten je in een call zien wat we vonden.",
  },
};
