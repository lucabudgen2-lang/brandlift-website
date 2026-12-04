/* ============================================================
   DIENST · Logo laten maken (Den Haag)
   Route: app/diensten/logo-laten-maken/page.tsx
   Ouder: /diensten/branding (hub Merk).
   Afwijking A-1: "Den Haag" staat in title en H1 (PAGINAS notities).

   Bronnen (vault = brandlift-vault/klanten/brandlift-website/):
   - PAGINAS  seo-ronde-2/paginas.json, object van deze URL
   - BRAND    app/diensten/branding/page.tsx: problemen 01 en 04 (r41-63),
              deliverables r70-96 (positionering, logo r76, kleur en
              typografie r81, merkgids r86), FAQ (kosten, doorlooptijd,
              bestanden en eigendom, bestaand logo, alleen een logo,
              branding zonder website)
   - GBP      gbp/inhoud.json, dienst "Logo laten maken" (= BRAND r76)
   - EYK      app/cases/hovenier-eykelenboom/page.tsx r406-425 (rebrand
              vóór de eerste pagina: logo, kleuren, Gloock en Inter Tight;
              bus, werkshirt, pet, visitekaartje), r50-56 (34 pagina's),
              mockup-bus alt r435; review Sebastiaan in lib/site.ts
   - GIORGI   app/cases/giorgi-and-the-gents/page.tsx r551-553 (logo in
              het merkboek, "Nooit doen": vervormen of herkleuren)
   - VANESCH  lib/cases/vanesch.ts r66 (logo uit 2016 ontleed, gemeten en
              vastgelegd), r245 (zeven genummerde vormen)
   - WERK     app/werkwijze/page.tsx r175 (grotendeels online, Den Haag,
              heel Nederland, op locatie als dat zinvol is)
   F2: geen bedrag voor een los logo, "in overleg" (Luca 4 dec: "mag niet
   genoemd worden"). F4 (Luca 4 dec 2026): teksten niet los; logo, huisstijl, landingspagina, onderhoud en technische SEO wel los; SEO-abonnement NIET op een bestaande site; merkstrategie open.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

const BRANDING = "/diensten/branding";
const CASE = "/cases/hovenier-eykelenboom";

export const logoLatenMaken: DienstData = {
  pad: "/diensten/logo-laten-maken",
  /* GBP-dienstnaam (gbp/inhoud.json) */
  naam: "Logo laten maken",
  // bron: PAGINAS title en meta, letterlijk
  meta: {
    titel: "Logo design Den Haag: logo laten ontwerpen",
    beschrijving:
      "Logo laten ontwerpen in Den Haag: een logo dat je vak uitdraagt en overal werkt, van bedrijfsbus tot telefoonscherm. Je krijgt alle bestanden.",
  },
  bijgewerkt: "2026-12-03",
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Diensten", path: "/diensten" },
    { name: "Branding", path: BRANDING },
  ],

  // bron: PAGINAS h1; intro: BRAND r76, GBP "Logo laten maken"; voordelen: BRAND r76, FAQ bestanden en eigendom
  hero: {
    eyebrow: "Branding · Logo",
    h1: "Logo laten ontwerpen in Den Haag",
    intro:
      "Wie in Den Haag een logo laat ontwerpen, wil er jaren mee vooruit, dus het moet je vak uitdragen en overal werken: op je bedrijfswagen, je drukwerk en een klein telefoonscherm. Je krijgt alle bestanden en je blijft eigenaar.",
    voordelen: ["Werkt van bus tot telefoonscherm", "Alle bestanden voor druk en web", "Jij bent eigenaar van je logo"],
  },

  uitleg: {
    eyebrow: "Wat je krijgt",
    kop: ["Een logo dat je vak draagt,", "op elk formaat."],
    // bron: BRAND probleem 01 ("Het werkt niet tegen je, maar het werkt ook nergens voor je")
    inleiding:
      "Een ontworpen logo werkt voor je: het draagt je vak uit en houdt overal dezelfde vorm.",
    alineas: [
      // bron: BRAND probleem 01 (busje anders dan offerte, niet leesbaar op een telefoon)
      "Vaak zie je het pas als je bus, je offerte en je website naast elkaar ziet. Op het busje ziet het er anders uit dan op de offerte, en op een telefoon is de naam niet meer te lezen. Los valt dat niet op, maar een klant onthoudt je er minder door. Een ontworpen logo houdt overal dezelfde vorm, van de zijkant van een bus tot een klein telefoonscherm.",
      // bron: BRAND r72 (merkstrategie, positionering), r76; VANESCH r66 ("Het logo uit 2016 ontleed, gemeten en vastgelegd")
      "We beginnen bij je positionering, want daar volgt elke ontwerpkeuze uit. Een hovenier die op vakmanschap wint, vraagt om een ander logo dan een bedrijf dat op snelheid wint. Heb je al een logo dat goed is, dan bouwen we daaromheen. Bij een gevelrestaurateur hebben we zijn bestaande logo uit 2016 ontleed, gemeten en vastgelegd.",
      // bron: BRAND FAQ "Krijg ik de bestanden" (druk, web, bedrijfswagen; eigenaar); GIORGI r551 (vier kleurvarianten op merkboek-05)
      "Een logo bestaat bij ons niet uit één bestand. Je krijgt de varianten die je nodig hebt, zoals een versie in kleur en een witte versie voor een donkere achtergrond, want een bus, een offerte en een telefoonscherm vragen elk iets anders. Het logo is van jou, dus je kunt er later altijd zelf mee verder.",
      // bron: BRAND FAQ "Doen jullie ook alleen een logo?" (letterlijk: "Dat kan, maar we raden het zelden aan"), probleem 04 ("Het merk stopt bij het logo")
      "Met alleen een nieuw logo ben je er zelden, want zonder vast kleurpalet, vaste letters en afspraken over het gebruik blijft je bedrijf overal net iets anders ogen. Meestal groeit het dus uit tot een complete huisstijl, met een merkgids waarin staat hoe je het logo gebruikt.",
    ],
    voorWie: {
      kop: "Dit past bij jou als",
      // bron: BRAND problemen 01 en 03
      past: [
        "je logo ooit snel is gemaakt en niet meer past bij het werk dat je levert",
        "je logo op de bus anders oogt dan op je offerte of website",
        "je een nieuw bedrijf start en het meteen goed wilt neerzetten",
      ],
      // bron: BRAND FAQ "Kunnen jullie mijn bestaande logo behouden?"
      pastNiet: {
        kop: "Minder nodig als",
        punten: ["je logo goed is en alleen de rest eromheen ontbreekt: dan helpt een huisstijl meer"],
      },
    },
  },

  /* Signatuur: een snel gemaakt logo tegenover een ontworpen logo, op de
     plekken waar het moet werken. Elke regel volgt BRAND (probleem 01, r76,
     FAQ bestanden, merkgids) en GIORGI r553 (wat niet mag). */
  tekening: {
    eyebrow: "Eén logo, elk formaat",
    kop: ["Het verschil zie je", "pas op de bus."],
    intro:
      "Een logo moet werken op de bus, op papier en op een telefoon. Links hoe dat met een snel gemaakt logo gaat, rechts wat een ontworpen logo anders doet.",
    bijschrift: "Een vereenvoudigde vergelijking, zonder echte logo's.",
    tekening: {
      soort: "voor-na",
      voor: "Een snel gemaakt logo",
      na: "Een ontworpen logo",
      paren: [
        { voor: "Op de bus net anders dan op de offerte", na: "Overal dezelfde vorm, van bus tot offerte" },
        { voor: "Op een telefoon is de naam niet te lezen", na: "Een kleine variant die op elk scherm leesbaar blijft" },
        { voor: "Eén bestand, en de rest zoek je zelf uit", na: "Alle bestanden, voor druk, web en je bedrijfswagen" },
        { voor: "Kleuren die per drukker verschillen", na: "Vaste kleurcodes die iedereen kan overnemen" },
        { voor: "Niemand weet wat wel en niet mag", na: "Vastgelegd hoe je het logo gebruikt, ook wat niet mag" },
      ],
    },
  },

  // bron: EYK r406-425 (rebrand vóór de eerste pagina; Gloock en Inter Tight; "Doorgevoerd tot op de bus, het
  // werkshirt, de pet en het visitekaartje": de woorden van de case, dus geen bewering dat het logo nu echt op de
  // bus staat), r50-56 (34 pagina's); citaat letterlijk uit lib/site.ts reviews.items[0]
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Hovenier Eykelenboom:", "eerst het merk, dan de site."],
    tekst:
      "Voordat er één pagina werd ontworpen, kreeg Hovenier Eykelenboom uit Den Haag een nieuw merk: logo, kleuren en letters, met Gloock als karaktervolle kopletter en Inter Tight als nuchtere tekstletter. Het merk is doorgevoerd tot op de bus, het werkshirt, de pet en het visitekaartje, zodat het op de oprit hetzelfde zegt als online.",
    klant: "Hovenier Eykelenboom",
    domein: "hoveniereykelenboom.nl",
    beeld: {
      src: "/images/cases/eykelenboom/mockup-bus.jpg",
      alt: "Bedrijfsbus van Hovenier Eykelenboom in de nieuwe huisstijl",
      breedte: 1600,
      hoogte: 1024,
    },
    feiten: [
      { waarde: "4", label: "merkdragers waarop het merk is doorgevoerd: bus, werkshirt, pet en visitekaartje" },
      { waarde: "2", label: "vaste letters: Gloock en Inter Tight" },
      { waarde: "34", label: "pagina's website in hetzelfde merk" },
    ],
    citaat: {
      tekst: "We hebben de branding (logo; brandguide) met Brandlift gedaan en we hebben de gehele site door hen laten maken.",
      naam: "Sebastiaan Eykelenboom",
      rol: "Hovenier Eykelenboom, Den Haag",
    },
    // anker: PAGINAS interne_links_uit (case)
    link: { label: "Logo en merkgids van Eykelenboom", href: CASE },
    toonEykelenboom: true,
  },

  // bron: BRAND r72-86; EYK (mockups op bus en drukwerk); BRAND FAQ bestanden; GIORGI r553
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Van je positie", "tot het laatste bestand."],
    intro: "Per stap zie je wat wij doen en wat we van jou nodig hebben. Het ontwerpwerk ligt bij ons, de keuzes maken we samen.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Positie",
        wij: "We zetten op papier wat jou onderscheidt en hoe je dat uitdraagt. Daar volgt elke ontwerpkeuze uit.",
        jij: "Vertellen wat je doet, voor wie, en wat je van je huidige logo vindt.",
      },
      {
        titel: "Ontwerp",
        wij: "We ontwerpen het logo en zetten het meteen op de plekken waar het moet werken: je bus, je drukwerk en een telefoonscherm.",
        jij: "Eerlijk reageren op het ontwerp, ook als het nog niet goed voelt.",
      },
      {
        titel: "Vastleggen",
        wij: "Kleurcodes, varianten en de regels voor het gebruik, ook wat niet mag, zoals het logo vervormen of herkleuren.",
        jij: "Laten weten waar het logo nog meer op moet, zoals een bord of kleding.",
      },
      {
        titel: "Oplevering",
        wij: "Alle bestanden in de formaten voor druk, web en je bedrijfswagen. Het logo is van jou.",
        jij: "De bestanden doorsturen naar je drukker of belettering.",
      },
    ],
  },

  /* F2 (Luca 4 dec): geen bedrag voor een los logo, nooit. Het websitebedrag en de zin
     over branding staan letterlijk op BRAND (FAQ kosten). */
  prijs: {
    eyebrow: "Kosten",
    kop: ["Logo en website,", "in één project."],
    // bron: BRAND FAQ "Wat kost een huisstijl laten maken?" (letterlijk: onderdeel van een websiteproject vanaf 1.500 euro; afhankelijk van hoe ver je wilt gaan)
    intro:
      "Branding doen we meestal als onderdeel van een websiteproject, dat begint vanaf €1.500. Wat het logo daarin kost, hangt af van hoe ver je wilt gaan: alleen een logo en kleurpalet, of een compleet merk met merkgids.",
    bladTitel: "Indicatie",
    regels: [
      { soort: "calculator", type: "eenvoudig", toelichting: "Het logo komt erbij, afhankelijk van hoe ver je wilt gaan." },
      {
        soort: "eigen",
        label: "Los logo, zonder website",
        toelichting: "Kan ook. We bespreken eerst wat je nodig hebt.",
        bedrag: "in overleg",
      },
    ],
    // bron: BRAND FAQ "Wat kost een huisstijl laten maken?" (hangt af van hoe ver je wilt gaan); app/voor-wie/vakbedrijven FAQ ("Je krijgt een vaste prijs voordat we beginnen")
    noot: "Wat je logo kost, hangt af van hoe ver je wilt gaan. Je hoort het bedrag voordat we beginnen.",
  },

  // bron: lib/site.ts reviews; startBij 5 = Joackim Bovyn (website en volledige rebranding)
  reviews: { kop: ["Wat klanten zeggen", "over hun nieuwe merk."], startBij: 5 },

  faq: {
    kop: "Vragen over een logo laten maken.",
    vragen: [
      {
        // bron: BRAND FAQ "Wat kost een huisstijl laten maken?"; F2 (Luca 4 dec): geen bedrag voor een los logo
        q: "Wat kost een logo laten ontwerpen?",
        a: "Een vast bedrag voor een los logo noemen we hier niet, omdat het per merk verschilt. Meestal ontwerpen we het logo als onderdeel van een websiteproject, en dat begint vanaf €1.500. Wat het logo daarin kost, hangt af van hoe ver je wilt gaan. In een gratis gesprek hoor je wat het in jouw geval kost, voordat je ergens aan vastzit.",
      },
      {
        // bron: BRAND FAQ "Krijg ik de bestanden en ben ik eigenaar van mijn logo?"; GBP "Logo laten maken" ("Je krijgt alle bestanden")
        q: "Welke bestanden krijg ik?",
        a: "Je krijgt alle bestanden in de formaten die je nodig hebt: voor drukwerk, voor je website en voor de belettering van je bedrijfswagen. Daarbij horen de varianten, zoals een witte versie voor een donkere achtergrond. Het logo is van jou, dus je zit nergens aan vast en kunt er altijd zelf of met een andere partij mee verder.",
      },
      {
        // bron: BRAND FAQ "Doen jullie ook alleen een logo?" en "Kan ik branding afnemen zonder website?" (letterlijk: "Dat kan, maar we raden het zelden aan"; "een los huisstijltraject is mogelijk")
        q: "Kan ik alleen een logo laten maken, zonder website?",
        a: "Ja, dat kan. Meestal raden we wel meer aan dan alleen een logo, want een logo zonder vast kleurpalet, letters en afspraken over het gebruik lost het echte probleem niet op: dat je bedrijf overal net iets anders oogt. Een los huisstijltraject zonder website kan ook. Vertel ons wat je van plan bent, dan zeggen we eerlijk wat het meeste oplevert.",
      },
      {
        // bron: BRAND FAQ "Hoe lang duurt een brandingtraject?" (3 tot 4 weken binnen een website; los merktraject korter)
        q: "Hoe lang duurt het?",
        a: "Laat je het logo maken als onderdeel van je website, dan loopt het mee in dezelfde doorlooptijd, meestal 3 tot 4 weken. Het logo komt dan wel eerst, want de website bouwen we erop. Een los merktraject zonder website is korter. In het eerste gesprek koppelen we een concrete planning aan jouw project, zodat je weet waar je aan toe bent.",
      },
    ],
  },

  /* Alleen omhoog en naar de eigen case (PAGINAS interne_links_uit). */
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Een logo is het begin van een merk.",
    items: [
      // anker: PAGINAS ("branding voor je hele bedrijf"); bron zin: BRAND r70-96
      { titel: "Branding voor je hele bedrijf", zin: "Logo, kleur, letters, beeldtaal en een merkgids, doorgevoerd tot in je website.", href: BRANDING },
      // De case staat al als bewijs.link op deze pagina (anker "Logo en merkgids van Eykelenboom"): één anker per doel.
    ],
  },

  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // Schema: plaats in title en H1 (afwijking A-1), dus areaServed Den Haag.
  werkgebied: "Den Haag",

  // Band Vestiging en werkgebied, eigen zin. bron: WERK r175 (grotendeels online, Den Haag, heel Nederland, op
  // locatie als dat zinvol is)
  vestiging: {
    kop: "Vanuit Den Haag, en op locatie als dat helpt",
    tekst:
      "Ons kantoor staat in Den Haag, en we werken voor bedrijven door heel Nederland. Het meeste doen we online. Een gesprek op locatie kan als dat zinvol is, zeker als we willen zien waar je logo straks op komt te staan.",
  },

  // bron: ARCHITECTUUR besluit 7; BOUWBRIEF regel 6; lib/sjablonen/aanbod.ts (website, Google-profiel, waar
  // aanvragen blijven liggen)
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Werkt je logo", "al voor je?"],
    tekst:
      "Een logo werkt het best als je ook gevonden wordt. Vraag de gratis groei-analyse aan: we bekijken je website en je Google-profiel, en je hoort waar aanvragen nu blijven liggen.",
  },
};
