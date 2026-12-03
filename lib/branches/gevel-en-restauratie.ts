/* ============================================================
   BRANCHEPAGINA · /voor-wie/gevel-en-restauratie  (SEO-ronde 2, deel C)
   Sjabloon: components/templates/BranchePagina.tsx

   H1, title, meta en ankers letterlijk uit
   brandlift-vault/klanten/brandlift-website/seo-ronde-2/paginas.json
   (object "/voor-wie/gevel-en-restauratie"). Ouder: /voor-wie/vakbedrijven.

   Bewijs = de case Van Esch, en ALLEEN wat op de casepagina staat
   (app/cases/van-esch-gevelrestauratie/page.tsx, met de data die zij
   toont uit lib/cases/vanesch.ts). Bewust NIET: prijzen, telefoon-
   nummers, partijen (provider, vorige bouwer), certificaten, familie,
   jaartallen, posities of andere resultaten.

   Afkortingen in de bronregels hieronder:
   - CASE  = app/cases/van-esch-gevelrestauratie/page.tsx
   - DATA  = lib/cases/vanesch.ts (alleen wat CASE toont)
   - SITE  = lib/site.ts (reviews.items Rudy r676-679)
   - VAK   = app/voor-wie/vakbedrijven/page.tsx
   - WW    = app/werkwijze/page.tsx
   - CALC  = lib/calculator.ts
   - C30   = skill core-30-local-seo, references/01-framework.md
   - ARCH  = seo-ronde-2/ARCHITECTUUR.md
   ============================================================ */

import type { BrancheData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const gevelEnRestauratie: BrancheData = {
  pad: "/voor-wie/gevel-en-restauratie",
  // Service-schema: "Website voor [branche]" (ARCH besluit 8); ook de laatste kruimel
  naam: "Website voor gevel- en restauratiebedrijven",
  meta: {
    // bron: paginas.json title + meta, letterlijk
    titel: "Website voor gevel- en restauratiebedrijven",
    beschrijving:
      "Website voor gevelbedrijven en restauratie: je specialisme uitgelegd per techniek, met eigen foto's. Zo bouwden we de site van Van Esch Gevelrestauratie.",
  },
  bijgewerkt: "2026-12-03",
  // bron: ARCH besluit 4 en 6
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Voor wie", path: "/voor-wie" },
    { name: "Vakbedrijven", path: "/voor-wie/vakbedrijven" },
  ],

  // bron: paginas.json h1 en meta (uitgelegd per techniek, eigen foto's); CASE r518-521 en DATA woordenWel r174 (het vakwoord dat bijna niemand typt); CASE r771-773
  hero: {
    eyebrow: "Voor wie · Gevel en restauratie",
    h1: "Website laten maken voor gevel- en restauratiebedrijven",
    intro:
      "Een website laten maken voor je gevel- of restauratiebedrijf vraagt om uitleg. Je vak heeft woorden die je klant niet altijd kent, en je specialisme wordt pas gevonden als het ergens staat. Daarom bouwen we een site die je technieken een voor een uitlegt, in de woorden van je klant, met je eigen foto's als bewijs.",
    voordelen: ["Een pagina per techniek", "Je eigen projectfoto's", "Profiel en site die hetzelfde zeggen"],
    // eigen projectfoto van Van Esch die CASE toont (DATA skyline r75: "De duiventoren bij het Groot Duijfhuis in
    // Liempde, na het voegwerk"); hier zonder bijschrift. Gekozen omdat er geen tekst of getal op staat.
    beeld: { src: "/images/cases/vanesch/foto-duiventoren.jpg", positie: "50% 40%" },
  },

  /* ZO ZOEKT JOUW KLANT
     De zoekwoordbronnen (docs/brandlift-master-keyword-map.csv,
     docs/dfs-keywords-commercial.csv, docs/dfs-keyword-discovery.csv,
     systeem/blog/data/kansen-2026-12-01.json) bevatten voor gevel en
     restauratie geen enkele zoekterm van eindklanten: alleen "website
     restauratiebedrijf" (kansen), en dat zoekt de ondernemer zelf. Daarom
     hier GENERIEKE PATRONEN, afgeleid van "[dienst] + [plaats]" (ARCH r42).
     Het vak "gevelrestauratie" staat op CASE r328/r913 als het vak van
     de klant; "[techniek]" is een plaatshouder. Volumes onbekend. */
  zoekgedrag: {
    eyebrow: "Zo zoekt jouw klant",
    // bron: CASE r267 ("Gevonden op zijn vak. Niet op zijn specialisme.")
    kop: ["Gevonden op je vak", "is nog niet genoeg."],
    // bron: CASE r913-914 (Google kent je naam, niet je specialisme); C30 ref 01 r5
    intro:
      "Een huiseigenaar met een scheur in zijn gevel zoekt op het vak of op de techniek, met zijn plaats erachter. Google zet dan het kaartblok bovenaan en daaronder de gewone resultaten. Kies een zoekopdracht en je ziet waar het antwoord vandaan komt.",
    lijstKop: "Zo zoekt een huiseigenaar",
    zoekopdrachten: [
      {
        // bron term: GENERIEK patroon "[dienst] + [plaats]" (geen zoekwoordbron; ARCH r42 is de Core 30-regel voor titel en H1), ingevuld met het vak (CASE r913)
        term: "gevelrestauratie + [plaats]",
        antwoord: "kaartblok",
        // bron: C30 ref 01 r5 (de kaart toont Google-profielen)
        uitleg: "Het vak met een plaats erachter. Google zet het kaartblok bovenaan, en daar beslist je Google-profiel. Wie niet bij de eerste drie staat, zit achter de knop Meer bedrijven.",
      },
      {
        // bron term: GENERIEK patroon "[dienst] + [plaats]" (geen zoekwoordbron; ARCH r42 is de Core 30-regel voor titel en H1); "[techniek]" = plaatshouder
        term: "[techniek] + [plaats]",
        antwoord: "kaartblok",
        // bron: CASE r571-573 (Maps kijkt naar de diensten in het profiel en zoekt op de site naar bevestiging); CASE r913-914
        uitleg: "Je specialisme met een plaats. Ook hier eerst de kaart, maar nu kijkt Google of die techniek als dienst in je profiel staat, en of een pagina op je site het bevestigt.",
      },
    ],
    zones: {
      // bron: C30 ref 01 r5; CASE r571
      kaartblok: { label: "Het kaartblok", uitleg: "Drie bedrijven op een kaart, uit hun Google-profiel. Google kijkt welke diensten daarin staan." },
      rest: { label: "Meer bedrijven", uitleg: "Wie niet bij de eerste drie staat, zit achter deze knop." },
      // bron: DATA pijlers r281 (twintig pagina's, elk met één onderwerp)
      pagina: { label: "De gewone resultaten", uitleg: "Pagina's van websites. Een pagina die één techniek uitlegt, kan hier staan. Een regel in een lijstje niet." },
    },
    bijschrift: "Een tekening van een zoekpagina, geen schermafbeelding. Er staan geen echte bedrijven, scores of posities in.",
  },

  eisen: {
    eyebrow: "Wat een gevelsite nodig heeft",
    kop: ["Je specialisme,", "een pagina per techniek."],
    // bron: CASE r913-914 (gevonden op gevelrestauratie, niet op zijn specialisme); CASE r271-274 (oude site, profiel noemde geen dienst)
    intro:
      "Rudy van Esch werd gevonden op gevelrestauratie, maar niet op zijn specialisme. Zijn oude site was in de loop der jaren gegroeid tot veel dunne pagina's, en zijn Google-profiel noemde geen enkele dienst. Dit is wat we anders deden, en wat we voor elk gevelbedrijf zo bouwen.",
    beeld: {
      // bron: DATA eigenElementen ("De voor/na-schuif" op de scheurherstelpagina), CASE toont site-voorna.jpg.
      // Uitsnede zonder kopbalk, bijschrift en belknop: geen telefoonnummer, jaartal, garantie of reviewscore.
      src: "/images/cases/vanesch/site-voorna-schuif.jpg",
      alt: "De pagina over scheurherstel op de website van R. van Esch Gevelrestauratie, met de kop en een voor-en-naschuif",
      breedte: 1440,
      hoogte: 662,
      domein: "vaneschgevelrestauratie.nl",
      bijschrift: "De pagina over scheurherstel op vaneschgevelrestauratie.nl, gebouwd door Brandlift. Met de schuif zie je de gevel voor en na het herstel.",
    },
    punten: [
      {
        // bron: CASE r771-773
        titel: "Een pagina per techniek",
        tekst: "Elke hoofddienst krijgt een eigen pagina, met een tekst die het vak uitlegt zoals jij het aan een klant uitlegt. Zo koppelt Google je aan je specialisme, en snapt je klant waarom het werk gaat zoals het gaat.",
      },
      {
        // bron: CASE r518-521 en DATA woordenWel/woordenNiet r173-184 (vakwoord tegen gezocht woord; voegbedrijf bewust niet)
        titel: "De woorden van je klant",
        tekst: "We meten wat mensen echt intypen. Soms is dat niet het vakwoord. En soms laat je een woord met veel zoekvolume juist liggen, omdat het precies de klussen trekt die je niet wilt.",
      },
      {
        // bron: DATA eigenElementen r256-257 (kaart en projecten met plaats, jaar en techniek)
        titel: "Projecten als bewijs",
        tekst: "Grote eigen foto's, en bij elk project de plaats en de techniek. Bij Rudy staat elk project ook als stip op een kaart, zodat een klant ziet of hij al eens in de buurt werkte.",
      },
      {
        // bron: CASE r703-705
        titel: "Een formulier dat doorvraagt",
        tekst: "Het formulier vraagt wat er moet gebeuren, wat voor pand het is en of er foto's van de gevel zijn. Zo zie je meteen of een klus bij je past, voordat je een afspraak maakt.",
      },
      {
        // bron: CASE r571-573 en DATA profielStats r213 (drie categorieën, elk met een eigen pagina)
        titel: "Profiel en site als spiegel",
        tekst: "Elke categorie in je Google-profiel krijgt een eigen pagina, met daaronder dezelfde diensten als in het profiel. Google Maps zoekt op de site naar bevestiging van wat het profiel zegt.",
      },
    ],
  },

  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Van Esch Gevelrestauratie,", "Liempde."],
    // bron: CASE r106-109 (oude en monumentale gevels, vanuit Liempde), r367-370 (analyse en concept vóór het akkoord), r612-615 (merkboek op het bestaande logo); CASE r114 en r771 (twintig pagina's die het vak uitleggen; ook SITE r329), eigen foto's
    tekst:
      "Rudy van Esch restaureert oude en monumentale gevels, vanuit Liempde. We begonnen met een analyse en een concept voor zijn homepage, nog voordat hij iets had getekend. Daarna volgden het onderzoek, een merkboek op basis van zijn bestaande logo, zijn Google-profiel en een site van twintig pagina's die het vak uitleggen, met zijn eigen foto's.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    beeld: {
      // bron: DATA eigenElementen ("De kaart van zijn werk"), CASE toont site-kaart.jpg. Uitsnede zonder kopbalk en
      // belknop: geen telefoonnummer, jaartal, garantie of reviewscore.
      src: "/images/cases/vanesch/site-kaart-schoon.jpg",
      alt: "De kaart op de projectenpagina van R. van Esch Gevelrestauratie, met een stip voor elke plaats waar Rudy een project deed",
      breedte: 1440,
      hoogte: 676,
    },
    // bron: CASE r114 (chips), DATA profielStats r213; geen resultaten
    feiten: [
      { waarde: "20", label: "pagina's die het vak uitleggen" },
      { waarde: "28", label: "pagina's merkboek, gebouwd op zijn eigen logo" },
      { waarde: "3", label: "categorieën in het Google-profiel, elk met een eigen pagina" },
    ],
    // bron: SITE r679, woordelijk fragment uit de Google-review van Rudy (CASE toont die review via RudyAanHetWoord)
    citaat: {
      tekst:
        "Het contact met Luca was meteen vanaf de eerste kennismaking prettig, omdat hij goed luistert wat voor mij belangrijk is en wat ik wil bereiken met de nieuwe website.",
      naam: "Rudy van Esch",
      rol: "R. van Esch Gevelrestauratie, Liempde",
    },
    // anker: paginas.json interne_links_uit, letterlijk (alleen de eerste letter als hoofdletter)
    link: { label: "Hele traject van Van Esch", href: "/cases/van-esch-gevelrestauratie" },
  },

  prijs: {
    eyebrow: "Prijsindicatie",
    kop: ["Wat kost een website", "voor een gevelbedrijf?"],
    // bron: CALC r49-55, r90-96, r115. Geen bedrag van Van Esch (fact-lock).
    intro:
      "Je technieken en je werkgebied elk op een eigen pagina: dat heet in onze calculator een website voor vakbedrijven. De teksten schrijven wij, en ook de lokale SEO-basis met je Google-profiel zit in de prijs.",
    bladTitel: "Indicatie voor gevelbedrijven",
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
    noot: "Een indicatie, geen offerte. Wat jouw site kost, hoor je na de groei-analyse. Hosting en onderhoud komen er per maand bij.",
    // calculator: paginas.json secties; anker niet in interne_links_uit (zie eindrapport)
    link: { label: "Maak zelf een prijsberekening", href: "/website-kosten-calculator" },
  },

  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Jij houdt de regie.", "Het werk doen wij."],
    // bron: CASE r834-837 (dagen op de steiger; alleen nodig voor vertellen, kijken en zeggen wat niet klopt)
    intro:
      "Je aandacht hoort bij het werk aan de gevel. Daarom ben je alleen nodig waar het echt om jou gaat: vertellen, kijken en zeggen wat er niet klopt. Zo liep het ook bij Rudy.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        // bron: BOUWBRIEF regel 6; ARCH besluit 7; CASE r367-370 (eerst laten zien, dan pas vragen)
        titel: "Groei-analyse",
        wij: "We kijken naar je website en je Google-profiel en laten in een gesprek van 30 minuten zien waar aanvragen blijven liggen.",
        jij: "Je website en een half uur.",
      },
      {
        // bron: CASE r417-420 (één formulier, al half ingevuld; foto's in een gedeelde map per project); CASE r472-475 (onderzoek)
        titel: "Formulier en onderzoek",
        wij: "Je krijgt één formulier, al half ingevuld met wat we uit het gesprek weten. Intussen meten we waar huiseigenaren in jouw regio op zoeken.",
        jij: "Je verhaal, je vakkennis en een map met foto's per project.",
      },
      {
        // bron: CASE r571-581 (profiel), r612-615 (merkboek op het bestaande logo)
        titel: "Profiel en merk",
        wij: "We richten je Google-profiel in en leggen je merk vast, voortbouwend op wat er al staat.",
        jij: "Zeggen wat je mooi vindt en wat niet.",
      },
      {
        // bron: CASE r771-773 ("Rudy leest mee; schrijven doen wij")
        titel: "Teksten en bouw",
        wij: "Een pagina per techniek, met een tekst die het vak uitlegt zoals jij dat aan een klant doet. Daarna bouwen we de site.",
        jij: "Meelezen of het vakinhoudelijk klopt.",
      },
      {
        // bron: CASE r834-846 (besloten testversie met opmerkingenknop; oude adressen sturen door)
        titel: "Testversie en livegang",
        wij: "Een besloten testversie met een knop om op elke plek een opmerking te zetten. Daarna gaat de site live en sturen de oude adressen door.",
        jij: "Je opmerkingen en je akkoord.",
      },
    ],
    // link omhoog naar de ouder; anker: paginas.json interne_links_uit
    link: { label: "Hoe we voor vakbedrijven werken", href: "/voor-wie/vakbedrijven" },
  },

  // reviews: lib/site.ts, letterlijk; begint bij Charlotte Schuller (index 4), zodat Rudy's review
  // niet vlak onder zijn eigen citaat in het bewijsblok nog eens staat
  reviews: { kop: ["Wat klanten zeggen,", "woord voor woord."], startBij: 4 },

  faq: {
    kop: "Vragen van gevel- en restauratiebedrijven.",
    vragen: [
      {
        // bron: CASE r771-773 (kalk en geen cement, scheur met spiraalankers; Rudy leest mee, schrijven doen wij); DATA pijlers r272 (in zijn stem)
        q: "Mijn werk is specialistisch. Hoe leg je dat uit op een website?",
        a: "Met een eigen pagina per techniek, in de woorden van je klant. Bij Van Esch kreeg elke hoofddienst een tekst die het vak uitlegt zoals Rudy het aan een klant uitlegt: waarom kalk en geen cement, hoe een scheur met spiraalankers wordt hersteld. Jij leest mee op de inhoud, wij schrijven. Zo staat er niets op je site wat je zelf niet zou zeggen.",
      },
      {
        // bron: CALC r49-55 (vanaf €2.000), r90-96, r115, r72-77 (extra's zoals meertaligheid en koppelingen). Geen bedrag van Van Esch.
        q: "Wat kost een website voor een gevelbedrijf?",
        a: "In onze calculator begint een website voor vakbedrijven vanaf €2.000. Daarin zitten de teksten, het ontwerp en de lokale SEO-basis met je Google Bedrijfsprofiel. Hosting en onderhoud betaal je apart per maand. Wat jouw site precies kost, hangt af van wat er nodig is, bijvoorbeeld een tweede taal of een koppeling met je agenda. Dat hoor je na de groei-analyse.",
      },
      {
        // bron: CASE r279-281 (aanvragen die hij moest afwijzen), r703-705 (formulier vraagt soort pand), r918 (een goede site filtert ook); DATA onboardingKoppelingen r107. Geen resultaat.
        q: "Ik wil alleen aanvragen voor het werk waar ik goed in ben. Kan dat?",
        a: "Helemaal dichtzetten kan niet, maar een site kan wel filteren. Bij Van Esch kwamen aanvragen binnen voor huizen die hij moest afwijzen. Daarom richten zijn teksten zich op het werk dat hij zoekt, en vraagt het formulier wat voor pand het is. Welk werk jij wilt en welk niet, leggen we aan het begin vast, en dat stuurt de hele site.",
      },
      {
        // bron: CASE r921-922 (één formulier, een paar gesprekken en een testversie), r417-420, r834-837
        q: "Ik heb geen tijd voor een websiteproject. Hoeveel werk is het voor mij?",
        a: "Minder dan je denkt. Je vult één formulier in, dat al half is ingevuld met wat we uit het gesprek weten, en je zet je projectfoto's in een gedeelde map. Daarna lees je mee en geef je feedback op een testversie, met een knop om op elke plek een opmerking te zetten. Het onderzoek, het schrijven en de overstap doen wij.",
      },
      {
        // bron: DATA kort r42 (Liempde, Noord-Brabant); VAK r120-123; SITE r19-21
        q: "Werken jullie ook voor gevelbedrijven buiten Den Haag?",
        a: "Ja. We zitten in Den Haag en werken door heel Nederland, en de samenwerking verloopt grotendeels online. Van Esch werkt bijvoorbeeld vanuit Liempde, in Noord-Brabant. Je site bouwen we rond jouw eigen werkgebied, zodat je gevonden wordt in de plaatsen waar je echt aan gevels werkt.",
      },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts; Eykelenboom-regel bij de knop (ARCH besluit 7, paginas.json secties "Eykelenboom-regel bij de knop")
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // Band Vestiging en werkgebied, eigen zin. bron: lib/site.ts aboutFaqs "Waar zit Brandlift?" (kantoor in Den Haag,
  // heel Nederland); DATA kort (Liempde), fases livegang ("Twee calls, een testversie, live op 18 november")
  vestiging: {
    kop: "Vanuit Den Haag, voor gevelbedrijven in het hele land",
    tekst:
      "Ons kantoor staat in Den Haag, en we bouwen voor gevel- en restauratiebedrijven in heel Nederland. Met Rudy van Esch in Liempde liep het via twee calls en een besloten testversie.",
  },

  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Wordt je specialisme", "al gevonden?"],
    // bron: BOUWBRIEF regel 6
    tekst: "We bekijken je website en je Google-profiel, laten zien waar aanvragen blijven liggen en lopen dat in 30 minuten met je door. Gratis en vrijblijvend.",
  },
};
