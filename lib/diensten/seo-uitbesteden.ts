/* ============================================================
   DIENST · Doorlopende SEO (SEO uitbesteden)
   Route: app/diensten/seo-uitbesteden/page.tsx
   Ouder: /diensten/lokale-seo (hub Internetmarketing).

   Bronnen (vault = brandlift-vault/klanten/brandlift-website/):
   - PAGINAS  seo-ronde-2/paginas.json, object van deze URL
   - LSEO     app/diensten/lokale-seo/page.tsx r82-86 (proces: profiel
              "daarna doorlopend beheren", "Meten en doorgroeien",
              optionele groei-retainer), r61-63 (lek 04 "geen eenmalige klus")
   - SDH      app/seo-den-haag/page.tsx r95 (maandelijks, omvang op markt en
              ambitie), r100 (bestaande site: "niet per se"), r116 (sturen op
              telefoontjes, offerteaanvragen en formulieren; "wat we hebben
              gedaan en waarom, in gewone taal")
   - GBP      gbp/inhoud.json, dienst "Doorlopende SEO" (beschrijving)
   - C30      core-30 ref 03 r245 (de basis volstaat voor de meeste
              bedrijven), ref 01 (rankmap, top-3-meting, groen tellen)
   - VANESCH  lib/cases/vanesch.ts onderzoek r114-116 (49 / 661 / 189):
              alleen de werkwijze, geen resultaten uit de rasters
   F2 open: geen bedrag, geen looptijd, geen opzegtermijn. Meten en
   rapporteren staan alleen als onderdeel van het abonnement.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

const LOKALE_SEO = "/diensten/lokale-seo";
const CASE = "/cases/van-esch-gevelrestauratie";

export const seoUitbesteden: DienstData = {
  pad: "/diensten/seo-uitbesteden",
  /* GBP-dienstnaam (gbp/inhoud.json) */
  naam: "Doorlopende SEO",
  // bron: PAGINAS title en meta, letterlijk
  meta: {
    titel: "SEO uitbesteden: doorlopende SEO per maand",
    beschrijving:
      "SEO uitbesteden aan een vast team: elke maand werk aan je pagina's, je Google Bedrijfsprofiel en je vermeldingen, op basis van wat de metingen laten zien.",
  },
  bijgewerkt: "2026-12-03",
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Diensten", path: "/diensten" },
    { name: "Lokale SEO", path: LOKALE_SEO },
  ],

  // bron: PAGINAS h1; intro: GBP "Doorlopende SEO"; LSEO r61-63; voordelen: SDH r116, LSEO r84 (profiel doorlopend beheren), GBP (op basis van metingen)
  hero: {
    eyebrow: "Lokale SEO · Doorlopend",
    h1: "SEO uitbesteden: doorlopende SEO per maand",
    intro:
      "Lokale vindbaarheid is geen eenmalige klus. Met doorlopende SEO blijven we elke maand bouwen aan je pagina's, je Google Bedrijfsprofiel en je vermeldingen, op basis van wat de metingen laten zien.",
    voordelen: ["Elke maand werk aan je vindbaarheid", "Gestuurd op aanvragen, niet op vinkjes", "Je hoort wat we deden en waarom"],
  },

  uitleg: {
    eyebrow: "Wat het is",
    kop: ["Doorbouwen op een basis", "die er al staat."],
    // bron: LSEO FAQ "Zit lokale SEO al in een website" (basis standaard); r86 (optionele groei-retainer)
    inleiding:
      "Doorlopende SEO is een los abonnement bovenop de lokale basis die in elke website van ons zit.",
    alineas: [
      // bron: LSEO FAQ "Zit lokale SEO al in een website van Brandlift?"; C30 ref 03 r245
      "Bij elke website die we bouwen hoort de lokale SEO-basis: een structuur met dienstpagina's, gestructureerde data, je vermeldingen en een ingericht Google Bedrijfsprofiel. Voor veel bedrijven is dat genoeg om in hun eigen regio goed gevonden te worden. Dat zeggen we er eerlijk bij, want het is ook zo.",
      // bron: LSEO r61-63 ("Zonder beheer en onderhoud zak je langzaam terug terwijl de concurrent doorbouwt"); C30 ref 01 (rankmap, top-3-meting)
      "Soms is de basis niet genoeg. Je werkt in een markt waar concurrenten ook flink investeren, of je wilt gevonden worden op diensten en plaatsen die verder van je deur liggen. Dan zakt een site die stilstaat langzaam terug terwijl de concurrent doorbouwt. Een meting op een raster van punten rond je adres laat zien waar je in de top drie staat en waar niet, en daar begint het werk.",
      // bron: GBP "Doorlopende SEO"; LSEO r84 ("daarna doorlopend beheren"), r81-85 (pagina's, profiel, vermeldingen)
      "Elke maand kijken we wat de metingen laten zien en kiezen we waar het werk heen gaat. Dat kan een nieuwe dienstpagina zijn of een pagina voor een plaats in je werkgebied, afhankelijk van waar de meting gaten laat zien. Ook je Google Bedrijfsprofiel houden we bij met berichten, foto's en wijzigingen, en waar je gegevens in een gids niet kloppen, zetten we ze recht, omdat twee verschillende adressen vertrouwen kosten.",
      // bron: SDH r116 (sturen op telefoontjes, offerteaanvragen en formulieren; "wat we hebben gedaan en waarom, in gewone taal")
      "Meten hoort erbij, maar een rapport is geen doel op zich. We sturen op wat je bedrijf merkt: telefoontjes, offerteaanvragen en ingevulde formulieren. Daarom hoor je van ons wat we hebben gedaan en waarom, in gewone taal, en geen lijst met posities die goed oogt maar niets oplevert.",
      // bron: lib/site.ts aboutFaqs (kantoor in Den Haag, heel Nederland, grotendeels online)
      "We werken vanuit Den Haag voor bedrijven door heel Nederland. Het werk zelf doen we online, dus waar je zit maakt voor de aanpak niets uit.",
    ],
    voorWie: {
      kop: "Dit past bij jou als",
      // bron: LSEO r86 ("Wie verder wil groeien"); C30 ref 03 r243-245
      past: [
        "je in een markt werkt waar concurrenten ook flink investeren",
        "je gevonden wilt worden op meer diensten of in meer plaatsen",
        "je het werk aan je vindbaarheid niet zelf wilt bijhouden",
      ],
      // bron: C30 ref 03 r245 (basis volstaat voor de meeste bedrijven)
      pastNiet: {
        kop: "Minder nodig als",
        punten: ["je met de basis al goed gevonden wordt in je eigen regio"],
      },
    },
  },

  /* Signatuur: wat er eenmalig in elke website zit tegenover wat er elke
     maand bij komt. Linkerkolom: LSEO FAQ "Zit lokale SEO al in een
     website"; rechterkolom: GBP "Doorlopende SEO", LSEO r84-86, SDH r116. */
  tekening: {
    eyebrow: "Eenmalig of doorlopend",
    kop: ["Wat er al staat,", "en wat er elke maand bij komt."],
    intro:
      "Links de lokale basis die in elke website zit, rechts wat doorlopende SEO daar elke maand aan toevoegt. Zo zie je regel voor regel wat er verandert.",
    bijschrift: "Een vereenvoudigde vergelijking. Wat er per maand gebeurt, hangt af van wat de metingen laten zien.",
    tekening: {
      soort: "voor-na",
      voor: "De basis in elke website",
      na: "Doorlopende SEO per maand",
      paren: [
        { voor: "Dienstpagina's voor je belangrijkste diensten", na: "Nieuwe pagina's voor diensten en plaatsen waar het werk heen moet" },
        { voor: "Een ingericht Google Bedrijfsprofiel", na: "Berichten, foto's en wijzigingen op je profiel" },
        { voor: "Je gegevens in de gidsen die ertoe doen", na: "Gegevens die niet meer kloppen, rechtgezet" },
        { voor: "Gestructureerde data op elke pagina", na: "Nieuwe pagina's krijgen dezelfde gestructureerde data" },
        { voor: "Na de livegang zie je wat werkt", na: "Elke maand meten en bijsturen, met uitleg in gewone taal" },
      ],
    },
  },

  // bron: VANESCH onderzoek r114-116 (49 meetpunten, 30 bij 30 km, 661 zoektermen, 189 bedrijven); alleen de werkwijze, geen resultaat
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Elke aanpak begint", "bij een nulmeting."],
    tekst:
      "Voor gevelrestaurateur Rudy van Esch begon het werk met een meting, nog voor er iets werd gebouwd. We legden een raster van 49 meetpunten over 30 bij 30 kilometer rond Liempde, zochten welke termen zijn klanten echt gebruiken en vergeleken de bedrijven die in de kaartresultaten staan. Die werkwijze gebruiken we bij doorlopende SEO elke maand opnieuw, want zo kies je het werk op wat de meting laat zien.",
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
      { waarde: "49", label: "meetpunten in een raster van 30 bij 30 km" },
      { waarde: "661", label: "zoektermen met een maandvolume" },
      { waarde: "189", label: "bedrijven in de kaartresultaten vergeleken" },
    ],
    /* AFWIJKING: PAGINAS geeft voor deze pagina geen anker naar de case.
       Het sjabloon toont het bewijs met één link; dit anker is nieuw en
       staat in het eindrapport. */
    link: { label: "Nulmeting bij een gevelrestaurateur", href: CASE },
  },

  // bron: GBP "Doorlopende SEO"; LSEO r81 (nulmeting), r86 (meten en doorgroeien); SDH r116
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Meten, kiezen, bouwen,", "en dan weer meten."],
    intro: "Elke maand dezelfde ronde, met andere uitkomsten. Wij doen het werk, jij houdt ons op de hoogte van wat er in je bedrijf speelt.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Nulmeting",
        wij: "We meten waar je nu in de top drie staat, rond je adres en verder weg, en zetten je concurrenten ernaast.",
        jij: "Welke diensten en plaatsen voor jou het belangrijkst zijn.",
      },
      {
        titel: "Kiezen",
        wij: "Uit de meting volgt waar het werk de meeste kans heeft. Dat leggen we je voor, met de reden erbij.",
        jij: "Laten weten als er iets verandert, zoals een nieuwe dienst of een drukke periode.",
      },
      {
        titel: "Bouwen",
        wij: "Nieuwe pagina's, berichten en foto's op je profiel, en gegevens die we rechtzetten waar ze niet kloppen.",
        jij: "Foto's van recent werk en het antwoord op een vakvraag als we die hebben.",
      },
      {
        titel: "Bijsturen",
        wij: "We meten opnieuw, kijken naar de aanvragen die binnenkomen en vertellen je wat we deden.",
        jij: "Doorgeven hoe de aanvragen voelen: meer, minder, beter of anders.",
      },
    ],
  },

  /* F2 open: geen bedrag, looptijd of opzegtermijn. De websitebasis staat
     erin omdat die bedragen op de site staan (lib/calculator.ts). */
  prijs: {
    eyebrow: "Kosten",
    kop: ["Een bedrag dat past", "bij je markt."],
    // bron: SDH r95 ("maandelijks retainer waarvan we de omvang afstemmen op je markt en je ambitie"); LSEO FAQ "Wat kost lokale SEO?"
    intro:
      "Doorlopende SEO is een los abonnement. De omvang stemmen we af op je markt en je ambitie, dus het bedrag hoor je pas als we weten wat er nodig is. De lokale basis zit al in elke website die we bouwen.",
    bladTitel: "Indicatie",
    regels: [
      { soort: "calculator", type: "eenvoudig", toelichting: "Met de lokale SEO-basis inbegrepen." },
      { soort: "calculator", type: "vakbedrijf", toelichting: "Met de lokale SEO-basis inbegrepen." },
      {
        soort: "eigen",
        label: "Doorlopende SEO",
        toelichting: "Pagina's, profiel, vermeldingen en metingen, afgestemd op je markt en je ambitie.",
        bedrag: "op maat",
      },
    ],
    // bron: lib/calculator.ts calcPrice().included, letterlijk
    inbegrepen: {
      kop: "Bij elke website inbegrepen",
      punten: [
        "Lokale SEO-basis (schema, vermeldingen, Google Bedrijfsprofiel)",
        "Strategie en positionering",
        "Alle teksten, door ons geschreven",
        "Snelle, veilige techniek",
      ],
    },
    noot: "Een indicatie. Wat doorlopende SEO voor jou kost, hoor je in een gesprek, voordat je iets tekent.",
  },

  // bron: lib/site.ts reviews; startBij 13 = Josie Jackson (SEO)
  reviews: { kop: ["Wat klanten zeggen", "over het werk."], startBij: 13 },

  faq: {
    kop: "Vragen over doorlopende SEO.",
    vragen: [
      {
        // bron: SDH r95; F2 open, dus geen bedrag
        q: "Wat kost SEO uitbesteden per maand?",
        a: "Dat hangt af van je markt en je ambitie, en daarom noemen we hier geen vast bedrag. Een vakbedrijf in een rustige regio heeft minder werk nodig dan een bedrijf dat in een grote stad tegen sterke concurrenten opbokst. In de gratis groei-analyse bekijken we je website en je Google-profiel, en hoor je waar de grootste lekken zitten.",
      },
      {
        // bron: GBP "Doorlopende SEO"; LSEO r81-86; SDH r116
        q: "Wat doen jullie concreet per maand?",
        a: "We meten waar je in de top drie staat en kiezen op basis daarvan het werk van de maand. Dat kan een nieuwe pagina voor een dienst of plaats zijn, berichten en foto's op je Google Bedrijfsprofiel, of gegevens die we rechtzetten in een gids. Daarna meten we opnieuw, zodat we kunnen bijsturen.",
      },
      {
        // bron: LSEO FAQ "Zit lokale SEO al in een website van Brandlift?"; C30 ref 03 r245
        q: "Heb ik dit nodig als ik net een nieuwe website heb?",
        a: "Niet altijd. Bouwen wij je website, dan zit de lokale basis er al in, en voor veel bedrijven is dat genoeg. Doorlopende SEO is een los abonnement voor wie in een drukke markt werkt of op meer diensten en plaatsen gevonden wil worden. Laat de meting zien dat je goed staat, dan zeggen we dat ook gewoon, want je hoort van ons ook wanneer iets niet zinvol is.",
      },
      {
        // bron: SDH r100 ("Niet per se. Staat je site technisch redelijk ... dan werken we daarin verder"); LSEO FAQ bestaande website
        q: "Kan dit ook als jullie mijn website niet hebben gebouwd?",
        a: "Dat kan, als je site technisch redelijk staat en er structuur aan toe te voegen valt. Dan werken we in je huidige site verder, dus je hoeft niet opnieuw te beginnen. Is de basis zo verouderd dat elke maand werk erin verloren gaat, dan zeggen we dat eerlijk en raden we aan eerst de website aan te pakken. In de gratis groei-analyse hoor je eerst waar de grootste lekken zitten.",
      },
    ],
  },

  /* Omhoog en naar de eigen case. PAGINAS geeft één anker; het sjabloon
     vraagt twee items, dus de case staat er als tweede bij. */
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Eerst de basis, dan doorbouwen.",
    items: [
      // anker: PAGINAS ("eenmalige basis voor lokale SEO"); bron zin: LSEO FAQ "Zit lokale SEO al in een website"
      { titel: "Eenmalige basis voor lokale SEO", zin: "Wat er in elke website zit: structuur, profiel, gestructureerde data en vermeldingen.", href: LOKALE_SEO },
      // anker: nieuw, zie bewijs.link
      { titel: "Nulmeting bij een gevelrestaurateur", zin: "Hoe een meting op 49 punten de keuzes voor een hele site bepaalde.", href: CASE },
    ],
  },

  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // bron: ARCHITECTUUR besluit 7; BOUWBRIEF regel 6
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Is de basis genoeg,", "of mag er meer bij?"],
    tekst:
      "Of je meer nodig hebt dan de basis, begint bij wat er nu staat. In een gratis gesprek van 30 minuten hoor je waar de grootste lekken in je website en je Google-profiel zitten.",
  },
};
