/* ============================================================
   DIENST · Huisstijl en merkgids (Den Haag)
   Route: app/diensten/huisstijl-laten-maken/page.tsx
   Ouder: /diensten/branding (hub Merk).
   Afwijking A-1: "Den Haag" staat in title en H1 (PAGINAS notities).

   Bronnen (vault = brandlift-vault/klanten/brandlift-website/):
   - PAGINAS  seo-ronde-2/paginas.json, object van deze URL
   - BRAND    app/diensten/branding/page.tsx: problemen 02 en 04 (r48-63),
              deliverables r76 (logo), r81 (kleur en typografie, gekozen op
              leesbaarheid en markt), r86 (merkgids, ook bruikbaar als
              iemand anders er later mee werkt), r91 (beeldtaal,
              achtergrond in fotografie), r96 (doorvertaling naar de
              website); FAQ (kosten, doorlooptijd, merkgids, bestaand logo,
              branding zonder website)
   - GBP      gbp/inhoud.json, dienst "Huisstijl en merkgids"
   - VANESCH  app/cases/van-esch-gevelrestauratie/page.tsx r611-638 (logo
              uit 2016 bleef; vectorbestand ontleed en gemeten; merkboek van
              28 pagina's: kleur, letter, vormen, beeld, toon, toepassingen;
              drie kleuren uit het logobestand, warme tinten gemeten op
              foto's van zijn metselwerk; Cormorant Garamond, Cinzel, Source
              Sans 3), r670 (merkboek is van Rudy); lib/cases/vanesch.ts
              r245-250 (zeven vormen, vijf waarden), r306 (7 okt: huisstijl op
              papier vóór de eerste pagina); review Rudy in lib/site.ts
   - WERK     app/werkwijze/page.tsx r175 (grotendeels online, Den Haag,
              heel Nederland, op locatie als dat zinvol is)
   F2: geen bedrag voor een los huisstijltraject, "in overleg" (Luca 4 dec).
   F4 (Luca 4 dec 2026): teksten niet los; logo, huisstijl, landingspagina, onderhoud en technische SEO wel los; SEO-abonnement NIET op een bestaande site; merkstrategie open.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

const BRANDING = "/diensten/branding";
const CASE = "/cases/van-esch-gevelrestauratie";

export const huisstijlLatenMaken: DienstData = {
  pad: "/diensten/huisstijl-laten-maken",
  /* GBP-dienstnaam (gbp/inhoud.json) */
  naam: "Huisstijl en merkgids",
  // bron: PAGINAS title en meta, letterlijk
  meta: {
    titel: "Huisstijl laten maken in Den Haag, met merkgids",
    beschrijving:
      "Huisstijl laten maken in Den Haag: vast kleurpalet, letters, logogebruik en beeldtaal, vastgelegd in een merkgids. Zodat alles van je bedrijf klopt.",
  },
  bijgewerkt: "2026-12-03",
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Diensten", path: "/diensten" },
    { name: "Branding", path: BRANDING },
  ],

  // bron: PAGINAS h1; intro: GBP "Huisstijl en merkgids", BRAND r81-86; voordelen: BRAND r81, r86, r96
  hero: {
    eyebrow: "Branding · Huisstijl",
    h1: "Huisstijl laten maken in Den Haag",
    intro:
      "Wil je in Den Haag een huisstijl laten maken, dan krijg je bij ons een vast kleurpalet, vaste letters, afspraken over je logo en je beeldtaal, en een merkgids waarin dat allemaal staat. Zo klopt alles van je bedrijf, van factuur tot website.",
    voordelen: ["Vaste kleuren en letters", "Een merkgids die van jou is", "Doorgevoerd tot in je website"],
  },

  uitleg: {
    eyebrow: "Wat erin zit",
    kop: ["Los is het niet erg,", "samen oogt het rommelig."],
    // bron: BRAND probleem 02
    inleiding:
      "Een andere kleur op de website dan op de factuur, drie lettertypes en foto's in wisselende stijl: los valt het niet op, samen maakt het je kleiner dan je bent.",
    alineas: [
      // bron: BRAND probleem 04 ("Elke nieuwe uiting is weer opnieuw beginnen"), r76 vs r81-86 (logo tegenover palet, letters, merkgids)
      "Een logo is nog geen huisstijl. Het logo is het teken, de huisstijl is alles eromheen: welke kleuren je gebruikt, welke letters, hoe je foto's eruitzien en hoe het logo op een pagina staat. Zonder die afspraken begint elke nieuwe uiting weer bij nul, want iedere drukker of bouwer kiest dan net iets anders.",
      // bron: BRAND r81 ("gekozen op leesbaarheid en op de markt waarin je werkt"), r91 (beeldtaal, achtergrond in fotografie)
      "We kiezen een vast palet en vaste letters op leesbaarheid en op de markt waarin je werkt. Wat bij een gevelrestaurateur past, past niet vanzelf bij een installateur. Ook leggen we vast hoe je foto's eruitzien. We hebben zelf een achtergrond in fotografie, dus we denken mee over wat je laat zien en hoe.",
      // bron: VANESCH r611-638
      "Een goed voorbeeld is gevelrestaurateur Rudy van Esch. Zijn logo uit 2016 bleef, zo hadden we afgesproken. We hebben het originele bestand ontleed en gemeten, en daaruit een merkboek van 28 pagina's gemaakt. Drie kleuren stonden letterlijk in het logo, maar de warme tinten hebben we gemeten op foto's van zijn eigen metselwerk, steen en voeg apart.",
      // bron: BRAND r86 ("Ook bruikbaar als iemand anders er later mee werkt"), r96 ("Wij bouwen die zelf, dus er gaat niets verloren tussen ontwerp en oplevering"); VANESCH r670
      "Alles komt samen in de merkgids: kleurcodes, letters met hun toepassing, het logo en hoe je het wel en niet gebruikt, en de beeldtaal. Die gids is van jou en ook bruikbaar als later iemand anders met je merk werkt. Het merk landt pas echt als het in je website zit, en omdat wij die zelf bouwen, gaat er niets verloren tussen ontwerp en oplevering.",
    ],
    voorWie: {
      kop: "Dit past bij jou als",
      // bron: BRAND problemen 02, 03 en 04
      past: [
        "je website, offerte en bus er elk een beetje anders uitzien",
        "je uitstraling niet past bij de prijs die je voor je werk vraagt",
        "er ooit een logo is opgeleverd maar niemand vastlegde hoe je het gebruikt",
      ],
    },
  },

  /* Signatuur: zonder merkgids tegenover met merkgids, regel voor regel.
     Linkerkolom: BRAND problemen 02 en 04. Rechterkolom: BRAND r81-91 en
     FAQ merkgids. */
  tekening: {
    eyebrow: "Wat een merkgids verandert",
    kop: ["Zonder afspraken,", "en met een merkgids."],
    intro:
      "Links hoe het gaat als niemand vastlegt hoe je merk werkt. Rechts wat er verandert als dat wel in een merkgids staat.",
    bijschrift: "Een vereenvoudigde vergelijking, zonder namen.",
    tekening: {
      soort: "voor-na",
      voor: "Zonder merkgids",
      na: "Met merkgids",
      paren: [
        { voor: "Een andere kleur op de website dan op de factuur", na: "Vaste kleurcodes, overal dezelfde" },
        { voor: "Drie verschillende lettertypes door elkaar", na: "Vaste letters voor koppen, labels en tekst" },
        { voor: "Foto's in wisselende stijl", na: "Afspraken over hoe je foto's eruitzien" },
        { voor: "Elke nieuwe uiting begint opnieuw", na: "Elke uiting volgt dezelfde regels" },
        { voor: "Een drukker raadt wat de bedoeling is", na: "Een drukker of nieuwe partij kan er zo mee verder" },
      ],
    },
  },

  // bron: VANESCH r611-638 en lib/cases/vanesch.ts r245-250, r306; citaat letterlijk uit lib/site.ts reviews.items[3] (eerste zin)
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["R. van Esch Gevelrestauratie:", "het merk bestond al."],
    tekst:
      "Rudy van Esch had al een logo, en dat bleef. Wat ontbrak was de rest, dus daar begonnen we. We ontleedden het logo in zeven vormen, haalden de kleuren uit het logo en uit zijn eigen muren, en kozen Romeinse kapitalen zoals in zijn logo. De huisstijl stond op papier voordat de eerste pagina van de website werd gebouwd.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    /* BOUWBRIEF: van Van Esch alleen het merkboek-voorblad. Alt letterlijk
       uit lib/cases/vanesch.ts. */
    beeld: {
      src: "/images/cases/vanesch/merkboek-01.jpg",
      alt: "Omslag van het merkboek van R. van Esch Gevelrestauratie met het logo en een boerderij met steiger",
      breedte: 1600,
      hoogte: 1131,
    },
    feiten: [
      { waarde: "28", label: "pagina's in het merkboek" },
      { waarde: "7", label: "vormen uit het logo, elk met een vaste plek" },
      { waarde: "3", label: "letters: Cormorant Garamond, Cinzel en Source Sans 3" },
      { waarde: "5", label: "waarden die Rudy zelf koos" },
    ],
    citaat: {
      tekst: "Brandlift heeft voor mijn bedrijf R. van Esch Gevelrestauratie uit Liempde (Noord-Brabant) een nieuwe website en huisstijl gemaakt.",
      naam: "Rudy van Esch",
      rol: "R. van Esch Gevelrestauratie, Liempde",
    },
    // anker: PAGINAS interne_links_uit (case)
    link: { label: "Merkboek van Van Esch Gevelrestauratie", href: CASE },
  },

  // bron: BRAND r72 (positionering eerst), FAQ bestaand logo; VANESCH (ontleden, meten, merkboek vóór de eerste pagina, presentatie 4 nov); BRAND r96
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Van wat er al is", "naar een merkgids die klopt."],
    intro: "Per stap zie je wat wij doen en wat we van jou nodig hebben. We beginnen nooit op een leeg vel als er al iets goeds staat.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Inventaris",
        wij: "We kijken wat er al is: je logo, je kleuren, je drukwerk, je foto's. Wat goed is, blijft.",
        jij: "Je huidige bestanden en een paar voorbeelden van je drukwerk.",
      },
      {
        titel: "Keuzes",
        wij: "We bepalen waarin je je wilt onderscheiden en kiezen daarop een palet, letters en beeldtaal.",
        jij: "Vertellen wat je doet, voor wie, en wat je zelf belangrijk vindt.",
      },
      {
        titel: "Merkgids",
        wij: "Alles komt in de merkgids: kleurcodes, letters, logogebruik en beeldtaal, met wat wel en niet mag.",
        jij: "De gids met ons doorlopen en zeggen waar het nog niet klopt.",
      },
      {
        titel: "Doorvoeren",
        wij: "We vertalen het merk naar je website en leveren alle bestanden voor druk en web.",
        jij: "De gids doorgeven aan je drukker of belettering.",
      },
    ],
  },

  /* F2 (Luca 4 dec): geen bedrag voor een los huisstijltraject, nooit. Het websitebedrag
     en de zin over een los traject staan letterlijk op BRAND (FAQ kosten). */
  prijs: {
    eyebrow: "Kosten",
    kop: ["Huisstijl en website,", "meestal in één project."],
    // bron: BRAND FAQ "Wat kost een huisstijl laten maken?" (letterlijk)
    intro:
      "Branding doen we meestal als onderdeel van een websiteproject, dat begint vanaf €1.500. Wat de huisstijl daarin kost, hangt af van hoe ver je wilt gaan. Een los huisstijltraject zonder website kan ook, maar het merk landt pas echt als het in je website zit.",
    bladTitel: "Indicatie",
    regels: [
      { soort: "calculator", type: "eenvoudig", toelichting: "De huisstijl komt erbij, afhankelijk van hoe ver je wilt gaan." },
      { soort: "calculator", type: "vakbedrijf", toelichting: "De huisstijl komt erbij, afhankelijk van hoe ver je wilt gaan." },
      {
        soort: "eigen",
        label: "Los huisstijltraject, zonder website",
        toelichting: "Palet, letters, logogebruik, beeldtaal en een merkgids.",
        bedrag: "in overleg",
      },
    ],
    // bron: BRAND FAQ kosten (hangt af van hoe ver je wilt gaan); app/voor-wie/vakbedrijven FAQ (vaste prijs voordat we beginnen)
    noot: "Hoe ver je huisstijl gaat, bepaalt de prijs. Die staat vast voordat we aan het werk gaan.",
  },

  // bron: lib/site.ts reviews; startBij 7 = iFinq Finn (website en huisstijl)
  reviews: { kop: ["Wat klanten zeggen", "over website en merk."], startBij: 7 },

  faq: {
    kop: "Vragen over een huisstijl laten maken.",
    vragen: [
      {
        // bron: BRAND r76 (logo) tegenover r81-91 (palet, letters, merkgids, beeldtaal); probleem 04
        q: "Wat is het verschil tussen een logo en een huisstijl?",
        a: "Het logo is het teken van je bedrijf. De huisstijl is alles eromheen: je kleuren, je letters, je beeldtaal en de afspraken over hoe het logo gebruikt wordt. Een logo zonder huisstijl laat elke drukker en bouwer zelf kiezen, en dan oogt je bedrijf overal net iets anders. Daarom raden we zelden alleen een logo aan.",
      },
      {
        // bron: GBP "Huisstijl en merkgids"; BRAND FAQ "Wat zit er precies in een merkgids?"; VANESCH r613 (kleur, letter, vormen, beeld, toon en toepassingen)
        q: "Wat staat er in de merkgids die ik krijg?",
        a: "In de merkgids staan je kleurcodes, je letters met waar je ze gebruikt, je logo met wat wel en niet mag, en de afspraken over je foto's. Soms komen er vormen, toon en voorbeelden van toepassingen bij: bij de gevelrestaurateur uit onze cases werd het een merkboek van 28 pagina's. De gids is van jou, dus je kunt hem doorgeven aan iedereen die met je merk werkt.",
      },
      {
        // bron: BRAND FAQ "Wat kost een huisstijl laten maken?" (letterlijk: vanaf 1.500 euro binnen een websiteproject; los traject kan ook); F2 (Luca 4 dec): geen bedrag voor een los traject
        q: "Wat kost een huisstijl met merkgids?",
        a: "Meestal maken we de huisstijl als onderdeel van een websiteproject, en dat begint vanaf €1.500. Wat de huisstijl kost, hangt af van hoe ver je wilt gaan: een logo met kleurpalet, of een compleet merk met merkgids en beeldtaal. Een los traject zonder website kan ook, maar het sterkste resultaat komt uit een merk dat in je website landt. In een gratis gesprek hoor je wat het in jouw geval kost.",
      },
      {
        // bron: BRAND r86 ("Ook bruikbaar als iemand anders er later mee werkt"); BRAND FAQ merkgids ("ook als je later met een drukker of een andere partij werkt"); FAQ bestanden
        q: "Kan mijn drukker of een ander bureau met de merkgids werken?",
        a: "Ja, daar is hij voor. De merkgids legt vast hoe je merk werkt, zodat een drukker, een beletteraar of een ander bureau het precies zo kan toepassen als wij. Je krijgt de bestanden voor druk en web erbij, en je zit nergens aan vast. Zo blijft je merk hetzelfde, ook als je later met iemand anders verdergaat.",
      },
      {
        // bron: WERK r175
        q: "Werken jullie ook buiten Den Haag?",
        a: "Ja. We zitten in Den Haag en werken voor bedrijven door heel Nederland. Het meeste werk aan een huisstijl doen we online, dus afstand maakt weinig uit. Een gesprek op locatie kan als dat zinvol is, zeker als we bij jou willen zien wat je maakt en waar je merk straks op komt te staan.",
      },
    ],
  },

  /* Alleen omhoog en naar de eigen case (PAGINAS interne_links_uit). */
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Een huisstijl is een deel van je merk.",
    items: [
      // anker: PAGINAS ("branding als compleet traject"); bron zin: BRAND r70-96
      { titel: "Branding als compleet traject", zin: "Van positionering en logo tot beeldtaal, doorgevoerd tot in je website.", href: BRANDING },
      // De case staat al als bewijs.link op deze pagina (anker "Merkboek van Van Esch Gevelrestauratie"): één anker per doel.
    ],
  },

  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // Schema: plaats in title en H1, dus areaServed Den Haag.
  werkgebied: "Den Haag",

  // bron: ARCHITECTUUR besluit 7; BOUWBRIEF regel 6; lib/sjablonen/aanbod.ts (we bekijken je website, je
  // Google-profiel en wie er in je regio boven je staat)
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Klopt je merk", "overal al?"],
    tekst:
      "Een huisstijl werkt het best op een website die gevonden wordt. In de gratis groei-analyse leggen we je website en je Google-profiel naast de bedrijven die in je regio boven je staan.",
  },
};
