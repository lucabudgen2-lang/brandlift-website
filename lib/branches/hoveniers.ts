/* ============================================================
   BRANCHEPAGINA · /voor-wie/hoveniers  (SEO-ronde 2, deel C)
   Sjabloon: components/templates/BranchePagina.tsx

   H1, title, meta en ankers letterlijk uit
   brandlift-vault/klanten/brandlift-website/seo-ronde-2/paginas.json
   (object "/voor-wie/hoveniers"). Ouder: /voor-wie/vakbedrijven.

   Afkortingen in de bronregels hieronder:
   - CASE  = app/cases/hovenier-eykelenboom/page.tsx
   - SITE  = lib/site.ts (caseEykelenboom r935-968, cases r336-345,
             reviews.items r652-655)
   - VB    = app/voorbeelden/page.tsx (kenmerken r33-55) en
             components/sections/WebsiteGalerij.tsx r52-62
   - VAK   = app/voor-wie/vakbedrijven/page.tsx
   - WW    = app/werkwijze/page.tsx (fases r37-100, nodig r128-150)
   - CALC  = lib/calculator.ts (TYPE_OPTIONS r35-70, included r90-96,
             monthly r115)
   - C30   = skill core-30-local-seo, references/01-framework.md
   - ARCH  = seo-ronde-2/ARCHITECTUUR.md
   Klantresultaat: alleen het Eykelenboom-cijfer, via de vlag
   toonEykelenboom en via caseEykelenboom.stat in de meta. Nergens zelf
   overgetypt.
   ============================================================ */

import type { BrancheData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";
import { caseEykelenboom } from "@/lib/site";

const { from, to } = caseEykelenboom.stat;

export const hoveniers: BrancheData = {
  pad: "/voor-wie/hoveniers",
  /* Service-schema: "Website voor [branche]" (ARCH besluit 8). Het sjabloon
     gebruikt dezelfde naam als laatste kruimel. */
  naam: "Website voor hoveniers",
  meta: {
    // bron: paginas.json title + meta, letterlijk; cijfer uit SITE caseEykelenboom.stat r950
    titel: "Website laten maken voor hoveniers",
    beschrijving: `Website laten maken als hovenier? Een pagina per dienst, je eigen tuinfoto's en lokale SEO. Hovenier Eykelenboom ging van ${from} naar ${to} aanvragen per maand.`,
  },
  bijgewerkt: "2026-12-03",
  // bron: ARCH besluit 4 en 6: Home > Voor wie > Vakbedrijven > [branche]
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Voor wie", path: "/voor-wie" },
    { name: "Vakbedrijven", path: "/voor-wie/vakbedrijven" },
  ],

  // bron: paginas.json h1; CASE r269-277 (zoeken op de klus in de eigen wijk); SITE r960 (pagina per dienst en werkgebied); CASE r56 (fotografie op locatie); CASE r488 (profiel en site als spiegel)
  hero: {
    eyebrow: "Voor wie · Hoveniers",
    h1: "Website laten maken voor hoveniers",
    intro:
      "Een website laten maken als hovenier begint bij de vraag waar je klant op zoekt: de klus, met zijn plaats erachter. Daarom bouwen we een site met een eigen pagina per dienst en per werkgebied, met foto's van je eigen werk, en stemmen we je Google-profiel daarop af.",
    voordelen: ["Een pagina per dienst en per werkgebied", "Foto's van je eigen werk", "Website en profiel in één traject"],
    // eigen werkfoto van Hovenier Eykelenboom (public/images/cases/eykelenboom/foto), geen plaats geclaimd
    beeld: { src: "/images/cases/eykelenboom/foto/muur-metselen.jpg", positie: "60% 40%" },
  },

  /* ZO ZOEKT JOUW KLANT
     De zoekwoordbronnen (docs/brandlift-master-keyword-map.csv,
     docs/dfs-keywords-commercial.csv, docs/dfs-keyword-discovery.csv,
     systeem/blog/data/kansen-2026-12-01.json) bevatten voor hoveniers
     alleen termen van hoveniers die een website zoeken, geen termen van
     hun klanten. Twee vragen komen wel uit die bronnen: de PAA-vragen bij
     "website laten maken hovenier" in kansen-2026-12-01.json. De andere
     twee zijn het patroon "[dienst] + [plaats]" (ARCH r42), ingevuld met
     het vak en met een dienst die op CASE r215 staat. Volumes onbekend. */
  zoekgedrag: {
    eyebrow: "Zo zoekt jouw klant",
    kop: ["Je klant zoekt de klus,", "niet je bedrijfsnaam."],
    // bron: CASE r277; C30 ref 01 r5 (de drie plekken op de kaart zijn Google-profielen)
    intro:
      "Wie een hovenier nodig heeft, kent je naam meestal nog niet. Hij zoekt een dienst in zijn eigen plaats, of hij stelt eerst een vraag over de prijs. Op die twee soorten zoekopdrachten antwoordt Google anders: met het kaartblok of met de gewone resultaten. Kies er een en je ziet waar het antwoord vandaan komt.",
    lijstKop: "Zo typt een klant het in",
    zoekopdrachten: [
      {
        // bron term: GENERIEK patroon "[dienst] + [plaats]" (geen zoekwoordbron; ARCH r42 is de Core 30-regel voor titel en H1), ingevuld met het vak
        term: "hovenier + [plaats]",
        antwoord: "kaartblok",
        // bron: C30 ref 01 r5 en r11 (de kaart toont Google-profielen; relevantie, afstand, bekendheid)
        uitleg: "Het vak met een plaats erachter. Google zet eerst het kaartblok neer, met drie bedrijven uit de buurt. Wie daar niet bij staat, zit achter de knop Meer bedrijven.",
      },
      {
        // bron term: GENERIEK patroon "[dienst] + [plaats]" (geen zoekwoordbron; ARCH r42 is de Core 30-regel voor titel en H1); dienst tuinaanleg uit CASE r215
        term: "tuinaanleg + [plaats]",
        antwoord: "kaartblok",
        // bron: app/cases/van-esch-gevelrestauratie/page.tsx r571-573 (Maps kijkt naar de diensten in het profiel en zoekt op de site naar bevestiging)
        uitleg: "Een losse dienst met een plaats. Ook hier eerst de kaart. Google kijkt of je profiel deze dienst noemt, en of een pagina op je site dat bevestigt.",
      },
      {
        // bron term: kansen-2026-12-01.json, "website laten maken hovenier", paa[0]
        term: "hoeveel kost een hovenier per dag",
        antwoord: "pagina",
        uitleg: "Een vraag over de prijs, nog geen keuze voor een bedrijf. Het antwoord staat in de gewone resultaten, op een pagina die de vraag uitlegt.",
      },
      {
        // bron term: kansen-2026-12-01.json, "website laten maken hovenier", paa[3]
        term: "hoeveel kost het om een tuinontwerp te laten maken",
        antwoord: "pagina",
        uitleg: "Ook dit is een vraag. Wie hem goed beantwoordt op zijn eigen site, staat in beeld voordat de klant een hovenier kiest.",
      },
    ],
    zones: {
      // bron: C30 ref 01 r5
      kaartblok: { label: "Het kaartblok", uitleg: "Drie bedrijven op een kaart. Wat daar staat, komt uit hun Google-profiel." },
      rest: { label: "Meer bedrijven", uitleg: "Wie niet bij de eerste drie staat, zit achter deze knop." },
      // bron: VB kenmerk 01 r35-39
      pagina: { label: "De gewone resultaten", uitleg: "Hier staan pagina's van websites. Een eigen pagina per dienst geeft Google iets om te laten zien." },
    },
    bijschrift: "Een tekening van een zoekpagina, geen schermafbeelding. Er staan geen echte bedrijven, scores of posities in.",
  },

  eisen: {
    eyebrow: "Wat een hovenierssite nodig heeft",
    kop: ["Vijf dingen die we op", "elke hovenierssite bouwen."],
    // bron: CASE r269-272 (oude site van zes pagina's, één pagina deed alles, Google kon hem aan geen klus koppelen)
    intro:
      "Op de site van Hovenier Eykelenboom zie je ze alle vijf terug. Sebastiaan had eerst een site van zes pagina's, waarop één pagina tuinaanleg, onderhoud, bestrating en bomen tegelijk moest uitleggen. Google kon hem daardoor aan geen enkele klus koppelen.",
    beeld: {
      // bron: VB r52-62 (zelfde schermbeeld staat op /voorbeelden)
      src: "/images/voorbeelden/eykelenboom.jpg",
      alt: "De homepage van de website die Brandlift bouwde voor Hovenier Eykelenboom",
      breedte: 1440,
      hoogte: 1000,
      domein: "hoveniereykelenboom.nl",
      bijschrift: "hoveniereykelenboom.nl, gebouwd door Brandlift.",
    },
    punten: [
      {
        // bron: VB kenmerk 01 r35-39; diensten uit CASE r215
        titel: "Een pagina per dienst",
        tekst: "Tuinaanleg, bestrating en boomverzorging zijn verschillende zoekopdrachten. Krijgt elke dienst een eigen pagina, dan weet Google bij welke klus je hoort, en leest je klant precies wat hij zocht.",
      },
      {
        // bron: VB kenmerk 02 r40-44; werkgebied Eykelenboom CASE r45
        titel: "Je werkgebied bij naam",
        tekst: "De plaatsen waar je echt komt, staan op de site. Dat scheelt aanvragen van te ver weg en het wint de klant om de hoek. Bij Eykelenboom zijn dat Den Haag en meer dan twaalf plaatsen eromheen.",
      },
      {
        // bron: VB kenmerk 03 r45-49; CASE r56 (fotografie op locatie)
        titel: "Foto's van je eigen werk",
        tekst: "Een klant wil zien wat jij maakt. Daarom staan je eigen projecten op de site, geen plaatjes uit een beeldbank. Bij Eykelenboom maakten we de foto's zelf, op locatie.",
      },
      {
        // bron: VB kenmerk 04 r50-54; CASE r76 (tuinklanten zoeken op hun telefoon)
        titel: "Eén route naar contact",
        tekst: "Je klant zoekt vaak op zijn telefoon, soms vanuit de tuin zelf. Dus is de site snel, en komt de uitnodiging om contact op te nemen op elke pagina terug.",
      },
      {
        // bron: CASE r486-490 (site als spiegel van het profiel); C30 ref 01 r5
        titel: "Een profiel dat hetzelfde zegt",
        tekst: "Je Google-profiel en je website noemen dezelfde diensten. Zo bevestigt de site wat het profiel belooft, en dat profiel weegt zwaar mee in wie er in het kaartblok staat.",
      },
    ],
  },

  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Hovenier Eykelenboom,", "Den Haag."],
    // bron: CASE r215-222 (mond-tot-mond, online vrijwel onzichtbaar), r420-423 (merk), r486-490 (profiel en spiegel, geografische laag)
    tekst:
      "Sebastiaan Eykelenboom leverde goed werk, maar zijn agenda liep via mond-tot-mond en online was hij vrijwel onzichtbaar. We gaven hem een nieuw merk, richtten zijn Google-profiel in en bouwden de site er als spiegel omheen: een pagina per dienst, met een laag voor de plaatsen waar hij werkt.",
    klant: "Hovenier Eykelenboom",
    domein: "hoveniereykelenboom.nl",
    beeld: {
      // bron: SITE r948-949 (caseEykelenboom.image en imageAlt)
      src: "/images/macbook-only-bigger.jpg",
      alt: "De website die Brandlift bouwde voor Hovenier Eykelenboom, getoond op een laptop",
      breedte: 2136,
      hoogte: 1423,
    },
    // bron: CASE r50-57 (opleveringen) en r420-423; geen resultaten
    feiten: [
      { waarde: "34", label: "pagina's, met een eigen pagina per dienst en per werkgebied" },
      { waarde: "Merk", label: "nieuw logo en huisstijl, doorgevoerd tot op de bus en het werkshirt" },
      { waarde: "Profiel", label: "Google Bedrijfsprofiel aangemaakt en ingericht" },
      { waarde: "Teksten", label: "alle teksten door ons geschreven" },
    ],
    // bron: SITE r655, woordelijk fragment uit de Google-review van Sebastiaan
    citaat: {
      tekst:
        "Het google business profile is aangemaakt en geoptimaliseerd. We hebben de branding (logo; brandguide) met Brandlift gedaan en we hebben de gehele site door hen laten maken.",
      naam: "Sebastiaan Eykelenboom",
      rol: "Hovenier Eykelenboom, Den Haag",
    },
    // anker: paginas.json interne_links_uit (alleen de eerste letter als hoofdletter)
    link: { label: "Hoe Eykelenboom meer aanvragen kreeg", href: "/cases/hovenier-eykelenboom" },
    toonEykelenboom: true,
  },

  prijs: {
    eyebrow: "Prijsindicatie",
    kop: ["Wat kost een website", "voor een hovenier?"],
    // bron: CALC r49-55 (desc vakbedrijf), r90-96 (inbegrepen), r115 (hosting en onderhoud apart)
    intro:
      "Een site met je diensten en je werkgebied elk op een eigen pagina is in onze calculator een website voor vakbedrijven. Teksten en de lokale SEO-basis met je Google-profiel zitten in die prijs.",
    bladTitel: "Indicatie voor hoveniers",
    regels: [
      // bron: CALC r49-55 (label, vanaf-prijs en omschrijving komen uit TYPE_OPTIONS)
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
    // bron: CALC r4 (altijd een indicatie, exacte prijs na het gesprek); r115
    noot: "Dit is een indicatie. De exacte prijs hoor je na de groei-analyse. Hosting en onderhoud zijn een apart maandbedrag.",
    /* Calculator: paginas.json secties vraagt "met link naar de calculator";
       het anker staat niet in interne_links_uit (zie eindrapport). */
    link: { label: "Reken je eigen prijsindicatie uit", href: "/website-kosten-calculator" },
  },

  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Jij staat in de tuin.", "Wij bouwen je site."],
    // bron: VAK r63-65 (overdag op de klus, in een tuin); WW r25 en r151 (meestal drie tot vier weken)
    intro:
      "Overdag ben je aan het werk in andermans tuin. Daarom kost een nieuwe site jou weinig tijd, en meestal staat hij er binnen drie tot vier weken. Per stap zie je wat wij doen en wat we van jou nodig hebben.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        // bron: BOUWBRIEF regel 6 (wat de groei-analyse belooft); ARCH besluit 7
        titel: "Groei-analyse",
        wij: "We bekijken je website en je Google-profiel, zoeken de grootste lekken en lopen die met je door in een gesprek van 30 minuten.",
        jij: "Je naam, je website en een half uur.",
      },
      {
        // bron: WW fase 1 r40-48; WW nodig r131-133 (van welke klussen wil je er meer)
        titel: "Onderzoek en structuur",
        wij: "We zoeken uit waar klanten in jouw regio op zoeken en maken daar een sitemap van, met een pagina per dienst en per plaats.",
        jij: "Een gesprek over je werk en de klussen waarvan je er meer wilt.",
      },
      {
        // bron: WW fase 2 r52-63
        titel: "Merk en teksten",
        wij: "We scherpen je merk aan waar dat nodig is en schrijven alle teksten, op wat je klant bij Google intypt.",
        jij: "Foto's van je werk en één feedbackronde.",
      },
      {
        // bron: WW fase 3 r65-76
        titel: "Bouw",
        wij: "We bouwen de site, snel en goed leesbaar op mobiel, met schema en formulieren die getest zijn.",
        jij: "Niets, tenzij we iets bij je opvragen.",
      },
      {
        // bron: WW fase 4 r78-89 (meteen na livegang: Google Bedrijfsprofiel, schema, vermeldingen)
        titel: "Livegang en profiel",
        wij: "Een laatste controle op snelheid, mobiel en formulieren. Dan zetten we de site live en richten we meteen je Google-profiel, schema en vermeldingen in.",
        jij: "Je akkoord op de laatste versie.",
      },
    ],
    // link omhoog naar de ouder; anker: paginas.json interne_links_uit
    link: { label: "Onze aanpak voor alle vakbedrijven", href: "/voor-wie/vakbedrijven" },
  },

  // reviews: lib/site.ts, letterlijk; begint bij Lo Bo (vakbedrijf, projecten in beeld), het sjabloon toont daarna alle reviews in een ring, dus Sebastiaans review staat verderop alsnog in zijn geheel
  reviews: { kop: ["Wat klanten zeggen,", "letterlijk van Google."], startBij: 9 },

  faq: {
    kop: "Vragen van hoveniers.",
    vragen: [
      {
        // bron: VB kenmerken r33-55; CASE r488-490 en SITE r960
        q: "Wat moet er op de website van een hovenier staan?",
        a: "Een eigen pagina per dienst, want tuinaanleg, bestrating en boomverzorging zijn aparte zoekopdrachten. Daarnaast de plaatsen waar je werkt, foto's van je eigen projecten en op elke pagina dezelfde route naar contact. Zo bouwden we de site van Hovenier Eykelenboom: een pagina per dienst en per werkgebied, gekoppeld aan een ingericht Google-profiel.",
      },
      {
        // bron: CALC r49-55 (vanaf €2.000), r90-96, r115, r80 (fotografie als aparte keuze)
        q: "Wat kost een website voor een hovenier?",
        a: "In onze calculator begint een website voor vakbedrijven vanaf €2.000. Daarin zitten de teksten, het ontwerp en de lokale SEO-basis met je Google Bedrijfsprofiel. Hosting en onderhoud zijn een apart maandbedrag. Wat jouw site precies kost, hangt af van wat je nodig hebt, bijvoorbeeld of er nog foto's gemaakt moeten worden. Dat hoor je na de groei-analyse.",
      },
      {
        // bron: app/cases/van-esch-gevelrestauratie/page.tsx r918 (een goede site filtert ook); WW r131-133 (van welke klussen wil je er meer); geen belofte
        q: "Ik krijg vooral aanvragen voor klein onderhoud. Kan de site daarop sturen?",
        a: "Een site kan daarop sturen, al is het geen kraan die je dichtdraait. De klussen waarvan je er meer wilt, krijgen een eigen pagina met uitleg en foto's van je eigen werk. Hoe meer een klant daar leest, hoe beter hij weet of jij de hovenier bent die hij zoekt. Welke klussen dat zijn, bespreken we aan het begin.",
      },
      {
        // bron: C30 ref 01 r5 en r11 (kaart = Google-profielen; relevantie, afstand, bekendheid); WW fase 4 (profiel, schema, vermeldingen)
        q: "Hoe kom ik als hovenier op de kaart in Google?",
        a: "De drie bedrijven op de kaart komen uit hun Google-profiel. Google kijkt daarbij naar wat je doet, hoe dichtbij je zit en hoe bekend je bent. Aan dat eerste kun je het meest doen: de juiste categorieën en diensten in je profiel, en een eigen pagina per dienst die het bevestigt. Dat richten we in als deel van de website.",
      },
      {
        // bron: VAK r115-115 (projectfoto's, anders meedenken over fotografie); CASE r56; CALC r80
        q: "Ik heb weinig goede foto's van mijn tuinen. Is dat een probleem?",
        a: "Het is iets om op te lossen, maar geen reden om te wachten. Eigen projecten overtuigen meer dan beelden uit een beeldbank, dus daar zoeken we eerst naar. Heb je te weinig, dan denken we mee over fotografie. Bij Hovenier Eykelenboom maakten we de foto's op locatie, en in onze calculator is fotografie een aparte keuze.",
      },
      {
        // bron: VAK r120-123 (Den Haag, heel Nederland, grotendeels online, rond jouw werkgebied); SITE r19-21
        q: "Werken jullie ook voor hoveniers buiten Den Haag?",
        a: "Ja. Ons kantoor staat in Den Haag, maar we bouwen voor hoveniers in heel Nederland. De samenwerking gaat grotendeels online, dus afstand speelt zelden een rol. Je site bouwen we wel rond jouw eigen werkgebied, zodat je gevonden wordt in de plaatsen waar je echt komt.",
      },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts; Eykelenboom-regel bij de knop (ARCH besluit 7)
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // Band Vestiging en werkgebied, eigen zin. bron: lib/site.ts aboutFaqs "Waar zit Brandlift?" (kantoor in Den Haag,
  // heel Nederland, meeste samenwerking online); lib/site.ts caseEykelenboom.location (Den Haag)
  vestiging: {
    kop: "Vanuit Den Haag, voor hoveniers in het hele land",
    tekst:
      "Ons kantoor staat in Den Haag, net als Hovenier Eykelenboom. Voor hoveniers verder weg verloopt de samenwerking grotendeels online.",
  },

  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Waar blijven jouw", "aanvragen liggen?"],
    // bron: lib/sjablonen/aanbod.ts AANBOD_GROEI_ANALYSE (punten, ondertitel)
    tekst: "We leggen je website en je Google-profiel naast de hoveniers die in je regio boven je staan. Je hoort waar aanvragen blijven liggen en wat wij eraan zouden doen. Gratis en vrijblijvend.",
  },
};
