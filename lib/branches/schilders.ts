/* ============================================================
   BRANCHEPAGINA · /voor-wie/schilders  (SEO-ronde 2, deel C)
   Sjabloon: components/templates/BranchePagina.tsx

   H1, title, meta en ankers letterlijk uit
   brandlift-vault/klanten/brandlift-website/seo-ronde-2/paginas.json
   (object "/voor-wie/schilders"). Ouder: /voor-wie/vakbedrijven.

   Bewijs = De Reizende Kwast zoals het op /voorbeelden en in lib/site.ts
   staat. Er is geen casepagina, dus alleen de site zelf: geen
   resultaten, geen cijfers over de klant, geen namen van mensen.

   Afkortingen in de bronregels hieronder:
   - VB    = app/voorbeelden/page.tsx (kenmerken r33-55, "Drie markten.
             Dezelfde bouwwijze." r184-197)
   - GAL   = components/sections/WebsiteGalerij.tsx r64-74 (De Reizende
             Kwast: schilders, Leiden, kern)
   - SITE  = lib/site.ts (cases De Reizende Kwast r373-384)
   - SHOT  = public/images/voorbeelden/reizende-kwast.jpg, het schermbeeld
             dat /voorbeelden toont. Alleen als beeld gebruikt: over DRK
             staat in de tekst alleen wat VB, GAL en SITE letterlijk zeggen
             (schildersbedrijf in Leiden; online net zo vakkundig als op de
             steiger; merkuitstraling en heldere dienstenstructuur; live).
   - VAK   = app/voor-wie/vakbedrijven/page.tsx
   - WW    = app/werkwijze/page.tsx
   - CALC  = lib/calculator.ts
   - C30   = skill core-30-local-seo, references/01-framework.md
   - ARCH  = seo-ronde-2/ARCHITECTUUR.md
   - NAV   = seo-ronde-2/REDIRECTS-EN-NAV.md §2.2 ("Binnen- en
             buitenschilderwerk")
   ============================================================ */

import type { BrancheData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const schilders: BrancheData = {
  pad: "/voor-wie/schilders",
  // Service-schema: "Website voor [branche]" (ARCH besluit 8); ook de laatste kruimel
  naam: "Website voor schilders",
  meta: {
    // bron: paginas.json title + meta, letterlijk
    titel: "Website laten maken voor schilders",
    beschrijving:
      "Website laten maken voor je schildersbedrijf: binnen- en buitenwerk elk op een eigen pagina, echte projectfoto's en lokale SEO voor je eigen regio.",
  },
  bijgewerkt: "2026-12-03",
  // bron: ARCH besluit 4 en 6
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Voor wie", path: "/voor-wie" },
    { name: "Vakbedrijven", path: "/voor-wie/vakbedrijven" },
  ],

  // bron: paginas.json h1 en meta (binnen- en buitenwerk elk een pagina, projectfoto's, eigen regio); VB kenmerk 03 r45-49 (opgeleverd werk = beste verkoopargument)
  hero: {
    eyebrow: "Voor wie · Schilders",
    h1: "Website laten maken voor schilders",
    intro:
      "Een website laten maken voor je schildersbedrijf loont pas als hij werk oplevert. Je klant zoekt een schilder in zijn eigen plaats en wil zien wat je maakt voordat hij belt. Daarom zetten we binnen- en buitenwerk elk op een eigen pagina, met foto's van je eigen projecten en de plaatsen waar je werkt.",
    voordelen: ["Een pagina per dienst", "Foto's van je eigen projecten", "Je werkgebied bij naam"],
    // bron: GAL r71 (het schermbeeld van De Reizende Kwast dat /voorbeelden toont), als achtergrond.
    // Uitsnede reizende-kwast-hero.jpg (y 250-880): zonder de balken met telefoonnummer en de belknoppen onderaan.
    beeld: { src: "/images/voorbeelden/reizende-kwast-hero.jpg", positie: "center" },
  },

  /* ZO ZOEKT JOUW KLANT
     De zoekwoordbronnen (docs/brandlift-master-keyword-map.csv,
     docs/dfs-keywords-commercial.csv, docs/dfs-keyword-discovery.csv,
     systeem/blog/data/kansen-2026-12-01.json) bevatten voor schilders
     alleen "website laten maken schilder", en daarop zoekt de schilder
     zelf, niet zijn klant. Daarom hier GENERIEKE PATRONEN, afgeleid van
     "[dienst] + [plaats]" (ARCH r42). Het vak "schilder" en de diensten
     binnen- en buitenschilderwerk komen uit paginas.json (meta) en NAV.
     Volumes onbekend. */
  zoekgedrag: {
    eyebrow: "Zo zoekt jouw klant",
    kop: ["Je klant typt de klus,", "en zijn plaats erachter."],
    // bron: C30 ref 01 r5 (de kaart toont Google-profielen); VB kenmerk 01 r35-39
    intro:
      "Wie zijn huis wil laten schilderen, zoekt zelden op een bedrijfsnaam. Hij typt het vak of de klus, vaak met zijn plaats erachter. Google zet dan het kaartblok bovenaan en daaronder de gewone resultaten. Kies een zoekopdracht en je ziet uit welk deel het antwoord komt.",
    lijstKop: "Zo zoekt een klant een schilder",
    zoekopdrachten: [
      {
        // bron term: GENERIEK patroon "[dienst] + [plaats]" (geen zoekwoordbron; ARCH r42 is de Core 30-regel voor titel en H1), ingevuld met het vak
        term: "schilder + [plaats]",
        antwoord: "kaartblok",
        // bron: C30 ref 01 r5
        uitleg: "Het vak met een plaats erachter. Google laat eerst het kaartblok zien, met drie schilders uit de buurt. De rest staat achter de knop Meer bedrijven.",
      },
      {
        // bron term: GENERIEK patroon "[dienst] + [plaats]" (geen zoekwoordbron; ARCH r42 is de Core 30-regel voor titel en H1); dienst uit NAV en paginas.json meta
        term: "buitenschilderwerk + [plaats]",
        antwoord: "kaartblok",
        // bron: app/cases/van-esch-gevelrestauratie/page.tsx r571-573 (Maps kijkt naar de diensten in het profiel en zoekt op de site naar bevestiging)
        uitleg: "Een dienst met een plaats. Ook hier de kaart, en Google kijkt of die dienst in je profiel staat en of een pagina op je site het bevestigt.",
      },
    ],
    zones: {
      // bron: C30 ref 01 r5
      kaartblok: { label: "Het kaartblok", uitleg: "Drie schilders op een kaart. Wat er staat, komt uit hun Google-profiel." },
      rest: { label: "Meer bedrijven", uitleg: "Wie niet bij de eerste drie staat, zit achter deze knop." },
      // bron: VB kenmerk 01 r35-39
      pagina: { label: "De gewone resultaten", uitleg: "Pagina's van websites. Een eigen pagina per klus geeft Google iets om te tonen." },
    },
    bijschrift: "Een tekening van een zoekpagina, geen schermafbeelding. Er staan geen echte bedrijven, scores of posities in.",
  },

  eisen: {
    eyebrow: "Wat een schilderssite nodig heeft",
    kop: ["Vier dingen die je", "op de site terugziet."],
    // bron: GAL r64-74 (schildersbedrijf in Leiden; online net zo vakkundig als op de steiger); VB r184-197 (wat je op alle drie terugziet)
    intro:
      "De Reizende Kwast is een schildersbedrijf in Leiden dat online net zo vakkundig moest overkomen als op de steiger. Op de site die we bouwden, zie je dezelfde vier dingen terug als op onze andere sites voor vakbedrijven. Die vier bepalen samen of een site werk oplevert.",
    beeld: {
      // bron: GAL r71-72 (zelfde schermbeeld en alt op /voorbeelden)
      src: "/images/voorbeelden/reizende-kwast.jpg",
      alt: "Homepage van de website die Brandlift bouwde voor schildersbedrijf De Reizende Kwast",
      breedte: 1440,
      hoogte: 1000,
      domein: "dereizendekwast-schilders.nl",
      // bron: GAL r68-72 (domein, Leiden), SITE (gebouwd door Brandlift)
      bijschrift: "dereizendekwast-schilders.nl, de site die we bouwden voor een schildersbedrijf in Leiden.",
    },
    punten: [
      {
        // bron: VB kenmerk 01 r35-39; dienst binnen- en buitenwerk uit paginas.json meta
        titel: "Een pagina per dienst",
        tekst: "Binnenwerk en buitenwerk zijn verschillende klussen, en dus verschillende zoekopdrachten. Krijgt elke dienst een eigen pagina, dan koppelt Google je aan precies de klus die iemand zoekt.",
      },
      {
        // bron: VB kenmerk 02 r40-44
        titel: "Het werkgebied bij naam",
        tekst: "De plaatsen waar je echt komt, staan er met naam op. Zo win je de klant om de hoek, en scheelt het aanvragen uit plaatsen waar je toch niet naartoe gaat.",
      },
      {
        // bron: VB kenmerk 03 r45-49
        titel: "Eigen beeld, geen stock",
        tekst: "Echte foto's van echt werk. Bij een schildersbedrijf is het opgeleverde werk het sterkste argument dat je hebt, dus dat krijgt de ruimte op de site.",
      },
      {
        // bron: VB kenmerk 04 r50-54 ("Dezelfde uitnodiging keert door de hele site terug")
        titel: "Contact zonder zoeken",
        tekst: "Op elke pagina staat dezelfde uitnodiging om contact op te nemen. Zo heeft elke pagina een logische volgende stap, en loopt een bezoeker nergens vast.",
      },
    ],
  },

  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["De Reizende Kwast,", "Leiden."],
    // bron: SITE r429-433 (ambachtelijk schildersbedrijf zonder website die het vakmanschap overtuigend liet zien;
    // merkuitstraling en heldere dienstenstructuur); GAL r68 en r73 (Leiden; online net zo vakkundig als op de
    // steiger). Geen resultaten, geen beschrijving van schermen.
    tekst:
      "De Reizende Kwast is een ambachtelijk schildersbedrijf in Leiden, dat geen website had die het vakmanschap overtuigend liet zien. Het moest online net zo vakkundig overkomen als op de steiger. Daarom kreeg het een eigen merkuitstraling en een heldere dienstenstructuur.",
    klant: "De Reizende Kwast",
    domein: "dereizendekwast-schilders.nl",
    beeld: {
      // bron: GAL r71-72; hetzelfde schermbeeld als in de sectie hierboven (er is geen tweede beeld van deze site in de repo)
      src: "/images/voorbeelden/reizende-kwast.jpg",
      alt: "De site die Brandlift bouwde voor De Reizende Kwast, een schildersbedrijf in Leiden",
      breedte: 1440,
      hoogte: 1000,
    },
    // bron: SITE r429-433 (sector, merkuitstraling, dienstenstructuur); GAL r68 (Leiden); geen cijfers, geen resultaten
    feiten: [
      { waarde: "Merk", label: "een eigen merkuitstraling" },
      { waarde: "Diensten", label: "een heldere dienstenstructuur" },
      { waarde: "Leiden", label: "een ambachtelijk schildersbedrijf" },
    ],
    // anker: paginas.json interne_links_uit (alleen de eerste letter als hoofdletter)
    link: { label: "Voorbeeld van een schilderssite", href: "/voorbeelden" },
  },

  prijs: {
    eyebrow: "Prijsindicatie",
    kop: ["Wat kost een website", "voor een schilder?"],
    // bron: CALC r42-55 (eenvoudig en vakbedrijf), r90-96, r115; WW fase 5 r91-100 (later uitbreiden met extra pagina's)
    intro:
      "Staan je diensten en je werkgebied elk op een eigen pagina, dan rekent onze calculator met een website voor vakbedrijven. Begin je klein, dan kan het ook met een eenvoudige website, die je later uitbreidt met extra pagina's. In beide zitten de teksten en de lokale SEO-basis.",
    bladTitel: "Indicatie voor schilders",
    regels: [
      // bron: CALC r49-55
      { soort: "calculator", type: "vakbedrijf" },
      // bron: CALC r42-48
      { soort: "calculator", type: "eenvoudig" },
    ],
    inbegrepen: {
      kop: "Altijd inbegrepen",
      // bron: CALC r90-96, alle vijf; "Lokale SEO-basis" zonder koppelteken geschreven, omdat heel()
      // in de flex-li van Prijsblad elk deel als los flex-item zet (sjabloonbug, gemeld)
      punten: [
        "Strategie en positionering",
        "Alle teksten, door ons geschreven",
        "Basis voor lokale SEO: schema, vermeldingen en Google Bedrijfsprofiel",
        "Ontwerp dat vertrouwen wekt",
        "Snelle, veilige techniek",
      ],
    },
    // bron: CALC r4, r115
    noot: "Dit blijft een indicatie: de exacte prijs volgt na de groei-analyse. Hosting en onderhoud zijn een los maandbedrag.",
    // calculator: paginas.json secties; anker niet in interne_links_uit (zie eindrapport)
    link: { label: "Bereken zelf wat jouw site kost", href: "/website-kosten-calculator" },
  },

  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Jij werkt aan de klus.", "Wij aan je site."],
    // bron: VAK r63-65 (overdag op de klus); WW nodig r128-150 (wat we van jou vragen)
    intro:
      "Overdag sta je met de kwast in de hand. Dus vragen we je alleen wat niemand anders weet, zoals de klussen die je het liefst doet. De rest doen wij, en meestal staat de site er binnen drie tot vier weken.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        // bron: BOUWBRIEF regel 6; ARCH besluit 7
        titel: "Groei-analyse",
        wij: "We bekijken je website en je Google-profiel en vertellen je in een gesprek van 30 minuten waar aanvragen blijven liggen.",
        jij: "Je website en een half uur van je tijd.",
      },
      {
        // bron: WW fase 1 r40-48
        titel: "Onderzoek en sitemap",
        wij: "We zoeken uit waar klanten in jouw regio op zoeken en tekenen daar de pagina's van je site uit.",
        jij: "Een half uur over je werk en de klussen die je het liefst doet.",
      },
      {
        // bron: WW fase 2 r52-63
        titel: "Ontwerp en teksten",
        wij: "We ontwerpen de belangrijkste pagina's en schrijven alle teksten, op wat je klant bij Google intypt.",
        jij: "Foto's van je projecten en één feedbackronde.",
      },
      {
        // bron: WW fase 3 r65-76
        titel: "Bouw",
        wij: "We bouwen de site, snel en goed op mobiel, met formulieren die we zelf hebben getest.",
        jij: "Niets, tenzij we iets bij je opvragen.",
      },
      {
        // bron: WW fase 4 r78-89 (meteen na livegang: Google Bedrijfsprofiel, schema, vermeldingen)
        titel: "Livegang en profiel",
        wij: "Laatste controle op snelheid en formulieren, dan gaat de site live op je eigen domein. Meteen daarna richten we je Google-profiel in.",
        jij: "Je akkoord op de laatste versie.",
      },
    ],
    // link omhoog naar de ouder; anker: paginas.json interne_links_uit
    link: { label: "Vakbedrijven waarvoor we bouwen", href: "/voor-wie/vakbedrijven" },
  },

  // reviews: lib/site.ts, letterlijk; begint bij Steven de Oude (vakbedrijf, projecten presenteren; reviewer op Google, geen prospect) restanten:ok
  reviews: { kop: ["Wat ondernemers zeggen,", "zoals ze het op Google schreven."], startBij: 8 },

  faq: {
    kop: "Vragen van schilders.",
    vragen: [
      {
        // bron: VB kenmerken r33-55 ("wat je op deze sites terugziet", ook op de site van De Reizende Kwast);
        // paginas.json meta (binnen- en buitenwerk)
        q: "Wat moet er op de website van een schilder staan?",
        a: "Een eigen pagina per dienst, bijvoorbeeld voor binnen- en buitenwerk, de plaatsen waar je werkt en foto's van je eigen projecten. En op elke pagina een duidelijke weg naar contact, met een formulier en je nummer. Die vier dingen vind je ook terug op de site die we bouwden voor De Reizende Kwast, een schildersbedrijf in Leiden.",
      },
      {
        // bron: CALC r42-55 (vanaf €1.500 en vanaf €2.000), r90-96, r115
        q: "Wat kost een website voor een schildersbedrijf?",
        a: "In onze calculator begint een website voor vakbedrijven vanaf €2.000, en een eenvoudige website vanaf €1.500. In beide zitten de teksten, het ontwerp en de lokale SEO-basis met je Google Bedrijfsprofiel. Hosting en onderhoud zijn een los maandbedrag. De precieze prijs hoor je na de groei-analyse, als we weten wat je nodig hebt.",
      },
      {
        // bron: VAK r44-47 (mond-tot-mond, geen knop om aan te draaien als het stil is); app/cases/hovenier-eykelenboom/page.tsx r221 (mond-tot-mond bereikt alleen wie je al kent)
        q: "Ik werk vooral via mond-tot-mond. Heb ik dan een website nodig?",
        a: "Mond-tot-mond betekent dat je klanten tevreden zijn, en dat is veel waard. Maar het bereikt alleen wie je al kent, en als het even stil is, heb je geen knop om aan te draaien. Een site die gevonden wordt op je diensten en je plaats, bereikt ook de klant die nog nooit van je hoorde.",
      },
      {
        // bron: VAK r115-115 (teksten schrijven wij; projectfoto's, anders meedenken over fotografie); CALC r92 (alle teksten door ons geschreven)
        q: "Ik heb geen tijd om teksten te schrijven. Moet dat?",
        a: "Nee. Alle teksten zitten in de prijs en die schrijven wij. In een gesprek halen we op hoe je werkt en welke klussen je het liefst doet, en daarna lees je mee of het klopt. Wat we echt van je nodig hebben, zijn foto's van je werk. Heb je die niet, dan denken we mee over fotografie.",
      },
      {
        // bron: GAL r68 (De Reizende Kwast, Leiden); VAK r120-123; SITE r19-21
        q: "Werken jullie ook voor schilders buiten Den Haag?",
        a: "Ja. We zitten in Den Haag en bouwen voor vakbedrijven door het hele land; De Reizende Kwast zit bijvoorbeeld in Leiden. Het meeste werk doen we online, dus de afstand maakt weinig uit. Je site bouwen we wel rond jouw eigen werkgebied, zodat klanten je vinden in de plaatsen waar jij echt aan het werk bent.",
      },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts; Eykelenboom-regel bij de knop (ARCH besluit 7, paginas.json secties "Eykelenboom-regel bij de knop")
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // Band Vestiging en werkgebied, eigen zin. bron: lib/site.ts aboutFaqs "Waar zit Brandlift?" (kantoor in Den Haag,
  // heel Nederland, meeste samenwerking online); GAL r68 (De Reizende Kwast, Leiden)
  vestiging: {
    kop: "Vanuit Den Haag, voor schilders in het hele land",
    tekst:
      "Ons kantoor staat in Den Haag, en De Reizende Kwast zit in Leiden. Voor schilders verder weg verloopt de samenwerking grotendeels online.",
  },

  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Wordt jouw schilderwerk", "online gevonden?"],
    // bron: BOUWBRIEF regel 6
    tekst: "We kijken naar je website en je Google-profiel en lopen in een gesprek van 30 minuten met je door waar aanvragen blijven liggen. Gratis, en zonder verplichtingen.",
  },
};
