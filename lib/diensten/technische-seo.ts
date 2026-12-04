/* ============================================================
   DIENST · Technische SEO en gestructureerde data
   Route: app/diensten/technische-seo/page.tsx
   Ouder: /diensten/lokale-seo (hub Internetmarketing).

   Bronnen (vault = brandlift-vault/klanten/brandlift-website/):
   - PAGINAS  seo-ronde-2/paginas.json, object van deze URL
   - SITE     app/diensten/lokale-seo/page.tsx r83 ("Techniek en schema"),
              r105-130 (FAQ), lib/calculator.ts (inbegrepen),
              lib/schema.ts serviceSchema (Service, FAQPage, BreadcrumbList)
   - VANESCH  lib/cases/vanesch.ts (oudeSite, pijlers, lighthouse) en
              app/cases/van-esch-gevelrestauratie; alleen wat daar staat
   - EYK      app/cases/hovenier-eykelenboom/page.tsx devPunten r73-78
   - GBP      gbp/inhoud.json, dienst "Website vernieuwen" (doorverwijzing,
              niets kwijtraken)
   - POORT    systeem/kwaliteit/checks/site-bouw.md S20 (NAP gelijk aan het
              profiel), ARCHITECTUUR besluit 8 (FAQ-schema woordelijk gelijk)
   Van Esch: geen prijzen, telefoonnummers, partijen of resultaten. De
   snelheidsmeting is onze eigen meting van de live homepage (casepagina).
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

const LOKALE_SEO = "/diensten/lokale-seo";
const CASE = "/cases/van-esch-gevelrestauratie";

export const technischeSeo: DienstData = {
  pad: "/diensten/technische-seo",
  /* GBP-dienstnaam (gbp/inhoud.json) */
  naam: "Technische SEO en gestructureerde data",
  // bron: PAGINAS title en meta, letterlijk
  meta: {
    titel: "Technische SEO: snelheid, schema en indexatie",
    beschrijving:
      "Technische SEO voor je website: laadsnelheid, gestructureerde data, indexatie en doorverwijzingen. Zodat Google precies weet wie je bent en waar je werkt.",
  },
  bijgewerkt: "2026-12-03",
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Diensten", path: "/diensten" },
    { name: "Lokale SEO", path: LOKALE_SEO },
  ],

  // bron: PAGINAS h1; intro: lokale-seo r83; VANESCH pijlers; voordelen: EYK devPunten (mobiel-eerst, schema op elke pagina), VANESCH pijlers (elk oud adres stuurt door)
  hero: {
    eyebrow: "Lokale SEO · Techniek",
    h1: "Technische SEO en gestructureerde data voor je website",
    intro:
      "Technische SEO is het deel van je website dat een bezoeker niet ziet en Google wel: hoe snel hij laadt, welke pagina's Google vindt, waar oude adressen naartoe gaan en wat de gestructureerde data over je bedrijf zeggen. Wij bouwen het goed vanaf de eerste regel.",
    voordelen: ["Snel op de telefoon", "Gestructureerde data op elke pagina", "Geen oud adres dat doodloopt"],
  },

  uitleg: {
    eyebrow: "Wat het is",
    kop: ["Wat je bezoeker niet ziet,", "leest Google wel."],
    // bron: lokale-seo r83 ("gestructureerde data die Google precies vertellen wie je bent en waar je werkt")
    inleiding:
      "Technische SEO zorgt dat Google je website kan vinden, lezen en snel kan tonen, zodat de inhoud die je liet schrijven ook echt meetelt.",
    alineas: [
      // bron: lokale-seo r83 (techniek en schema); EYK devPunten (snel en mobiel-eerst)
      "Een goede tekst helpt weinig als Google de pagina niet vindt, of als hij op een telefoon traag opent. Daarom begint technische SEO bij de basis: laadt de site snel, werkt hij op een klein scherm, en staan de pagina's die ertoe doen in de index van Google?",
      // bron: VANESCH pijlers "Licht en snel" (statische pagina's vanaf een wereldwijd netwerk, foto's per schermformaat, video pas na een klik); EYK devPunten (mobiel-eerst)
      "Snelheid winnen we vooral bij het bouwen. De pagina's staan vooraf klaar en komen vanaf een wereldwijd netwerk, foto's krijgen een eigen formaat per scherm, en een video laadt pas als iemand erop klikt. Zo haalt een telefoon niets binnen wat hij niet laat zien, en dat merk je vooral daar, want veel klanten zoeken op hun telefoon.",
      // bron: EYK devPunten ("Gestructureerde data op elke pagina, zodat Google en AI-assistenten de diensten en het werkgebied kunnen lezen"); POORT S20 (NAP gelijk aan het profiel); lokale-seo r55-58
      "Gestructureerde data is een stukje code op elke pagina dat Google in vaste velden vertelt wie je bent: je naam, je adres, je diensten, je werkgebied en je vragen met antwoorden. Een bezoeker ziet het niet, maar Google en AI-assistenten lezen het wel. Wij zorgen dat die gegevens precies gelijk zijn aan je Google Bedrijfsprofiel, want twee verschillende adressen kosten vertrouwen.",
      // bron: GBP dienst "Website vernieuwen" (doorverwijzing, niets kwijtraken); VANESCH pijlers ("Elk adres uit de oude sitemap stuurt door naar een nieuwe pagina"), eigenElementen (foutpagina)
      "Vernieuw je je website, dan gaat het vaak mis met de oude adressen. Een pagina die Google al kende verdwijnt, en wie via een oude link komt, belandt op een foutmelding. Wij geven elk oud adres een doorverwijzing naar de nieuwe pagina die erbij hoort, zodat je niets kwijtraakt van wat in Google al werkte.",
    ],
    voorWie: {
      kop: "Dit past bij jou als",
      // bron: GBP dienst "Website vernieuwen"; lokale-seo r83
      past: [
        "je een nieuwe website laat bouwen en de techniek meteen goed wilt hebben",
        "je je site vernieuwt en je plek in Google wilt houden",
        "je wilt dat Google precies weet wie je bent en waar je werkt",
        // bron: F4 (Luca 4 dec: "Technische seo wel")
        "je je huidige site houdt en de techniek wilt laten verbeteren",
      ],
    },
  },

  /* Signatuur: wat de bezoeker ziet tegenover wat Google in de
     gestructureerde data leest. Elke regel volgt lib/schema.ts
     (serviceSchema: Service met aanbieder en werkgebied, BreadcrumbList,
     FAQPage) en POORT S20 / besluit 8. */
  tekening: {
    eyebrow: "Zo leest Google je pagina",
    kop: ["Wat de bezoeker ziet,", "en wat Google leest."],
    intro:
      "Gestructureerde data zegt in vaste velden wat de pagina in gewone tekst al vertelt. Links wat een bezoeker ziet, rechts wat Google erbij leest.",
    bijschrift: "Een vereenvoudigde weergave, geen echte code. Er staan geen namen of cijfers in.",
    tekening: {
      soort: "voor-na",
      voor: "Wat de bezoeker ziet",
      na: "Wat Google leest",
      paren: [
        { voor: "Je logo en bedrijfsnaam bovenaan", na: "Je naam, precies zoals op je Google Bedrijfsprofiel" },
        { voor: "Je adres en telefoonnummer onderaan", na: "Hetzelfde adres en nummer, als vaste gegevens van je bedrijf" },
        { voor: "Een pagina over één dienst", na: "Welke dienst het is, wie hem levert en waar" },
        { voor: "Het kruimelpad boven de kop", na: "Waar de pagina in de structuur van je site hangt" },
        { voor: "Vragen en antwoorden onderaan", na: "Dezelfde vragen en antwoorden, woord voor woord" },
      ],
    },
  },

  // bron: VANESCH oudeSite, pijlers ("Twintig pagina's, elk met één onderwerp en één zoekterm", "Elk adres uit de oude sitemap stuurt door"), lighthouse (eigen meting 24 nov 2026, performance desktop 99 en mobiel 92)
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["R. van Esch Gevelrestauratie:", "elk oud adres stuurt door."],
    tekst:
      "Bij gevelrestaurateur Rudy van Esch uit Liempde stonden 52 pagina's in de oude sitemap, waarvan Google er ongeveer tien liet zien. De nieuwe site heeft twintig pagina's, elk met één onderwerp, en elk oud adres stuurt door naar de nieuwe pagina die erbij hoort. Na de livegang maten we de snelheid van de homepage zelf na, want snel op papier is nog niet snel op een telefoon.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    /* BOUWBRIEF: van Van Esch alleen het merkboek-voorblad (sitebeelden tonen
       een telefoonnummer). Alt letterlijk uit lib/cases/vanesch.ts. */
    beeld: {
      src: "/images/cases/vanesch/merkboek-01.jpg",
      alt: "Omslag van het merkboek van R. van Esch Gevelrestauratie met het logo en een boerderij met steiger",
      breedte: 1600,
      hoogte: 1131,
    },
    feiten: [
      { waarde: "52", label: "oude adressen, elk met een doorverwijzing" },
      { waarde: "20", label: "nieuwe pagina's, elk met één onderwerp" },
      { waarde: "99", label: "snelheidsscore op desktop, eigen meting" },
      { waarde: "92", label: "snelheidsscore op mobiel, eigen meting" },
    ],
    // anker: PAGINAS interne_links_uit (case)
    link: { label: "Overstap van de Van Esch-site", href: CASE },
  },

  // bron: VANESCH (analyse oude site, testversie, livegang, eigen snelheidsmeting na livegang); GBP dienst "Website vernieuwen"
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Eerst kijken wat er staat,", "dan pas bouwen."],
    intro: "Per stap zie je wat wij doen en wat we van jou nodig hebben. Het technische werk ligt helemaal bij ons.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Nulmeting",
        wij: "We lezen je huidige site zoals Google hem leest: welke pagina's in de sitemap staan, welke Google laat zien, hoe snel ze laden en welke adressen bezoekers trekken.",
        jij: "Het adres van je website, en toegang tot Search Console als je die hebt.",
      },
      {
        titel: "Plan",
        wij: "Per oud adres leggen we vast waar het naartoe gaat. Elke nieuwe pagina krijgt één onderwerp en een vaste plek in de structuur.",
        jij: "Laten weten als een oude pagina voor jou om een andere reden belangrijk is.",
      },
      {
        titel: "Bouwen",
        wij: "Snelle pagina's, foto's per schermformaat, gestructureerde data op elke pagina en gegevens die gelijk zijn aan je Google Bedrijfsprofiel.",
        jij: "Je bedrijfsgegevens zoals ze op je profiel staan.",
      },
      {
        titel: "Livegang",
        wij: "De doorverwijzingen gaan tegelijk met de nieuwe site live. Daarna meten we de snelheid van de live site één keer na.",
        jij: "Een laatste blik op de testversie.",
      },
    ],
  },

  // bron: lib/calculator.ts (TYPE_OPTIONS en included: "Snelle, veilige techniek", "Lokale SEO-basis (schema, ...)"); F4 (Luca 4 dec): technische SEO wel los; geen bedrag, in overleg
  prijs: {
    eyebrow: "Kosten",
    kop: ["Techniek zit", "in elke website."],
    intro:
      "Snelle, veilige techniek en gestructureerde data horen bij elke website die we bouwen. Ze staan dus in de prijs, net als de rest van de lokale SEO-basis. Heb je al een website, dan verbeteren we de techniek ook los.",
    bladTitel: "Indicatie",
    regels: [
      {
        soort: "eigen",
        label: "Technische SEO op je huidige site",
        toelichting: "Hangt af van hoe je site gebouwd is en wat er mis is. Je hoort het bedrag vooraf.",
        bedrag: "in overleg",
      },
      { soort: "calculator", type: "eenvoudig" },
      { soort: "calculator", type: "vakbedrijf" },
      { soort: "calculator", type: "maatwerk" },
    ],
    inbegrepen: {
      kop: "Bij elke website inbegrepen",
      punten: [
        "Snelle, veilige techniek",
        "Lokale SEO-basis (schema, vermeldingen, Google Bedrijfsprofiel)",
        "Strategie en positionering",
        "Alle teksten, door ons geschreven",
      ],
    },
    noot: "De techniek zit in de bouwprijs van elke website. Wat jouw site kost, hoor je voordat we beginnen.",
  },

  // bron: lib/site.ts reviews; startBij 13 = Josie Jackson (SEO, structuur van de website)
  reviews: { kop: ["Wat klanten zeggen", "over hun nieuwe site."], startBij: 13 },

  faq: {
    kop: "Vragen over technische SEO.",
    vragen: [
      {
        // bron: lokale-seo r83; EYK devPunten
        q: "Wat is technische SEO in gewone taal?",
        a: "Alles wat ervoor zorgt dat Google je website kan vinden, lezen en snel kan tonen. Denk aan de laadsnelheid, hoe de site werkt op een telefoon, welke pagina's in de index staan, waar oude adressen naartoe gaan en de gestructureerde data die vertellen wie je bent en waar je werkt. Een bezoeker ziet het niet, maar zonder die basis telt je inhoud minder mee.",
      },
      {
        // bron: PAGINAS faq_onderwerpen (verwijzing naar de groei-analyse, geen drempelgetal); BOUWBRIEF regel 6
        q: "Is mijn website te traag?",
        a: "Dat zie je pas als je het meet, want een site kan op je eigen wifi snel lijken en op de telefoon van een klant langzaam openen. In de gratis groei-analyse bekijken we je website en je Google-profiel, en hoor je waar de grootste lekken zitten. Is snelheid er een van, dan hoor je dat ook.",
      },
      {
        // bron: EYK devPunten; lib/schema.ts; externe link: Google Search Central (PAGINAS notities)
        q: "Wat is gestructureerde data en heb ik het nodig?",
        a: "Gestructureerde data is code die Google in vaste velden vertelt wat er op een pagina staat: wie je bent, wat je doet, waar je werkt en welke vragen je beantwoordt. Google gebruikt het om je bedrijf beter te begrijpen, en soms om je resultaat uitgebreider te tonen. Daarom hoort het op elke pagina van een vakbedrijf dat in zijn regio gevonden wil worden.",
        link: {
          label: "Uitleg van Google over gestructureerde data",
          href: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=nl",
        },
      },
      {
        // bron: lokale-seo FAQ "Kunnen jullie ook mijn bestaande website lokaal optimaliseren?" (soms losse optimalisatie, vaak herbouw effectiever en voordeliger, eerlijk advies); F4 (Luca 4 dec: "Technische seo wel")
        q: "Kan dit op mijn huidige website?",
        a: "Ja, technische SEO doen we ook los, op een site die we niet zelf gebouwd hebben. Hoeveel werk het is, hangt af van hoe je site gebouwd is en hoeveel er mis is. Soms is gerichte verbetering genoeg, soms is opnieuw bouwen effectiever en uiteindelijk voordeliger. Dat zeggen we eerlijk, ook als het advies is dat je bij je huidige site blijft. In de gratis groei-analyse kijken we eerst wat er staat, zodat je weet waar je aan toe bent.",
      },
      {
        // bron: GBP dienst "Website vernieuwen" ("houden wat in Google al werkt ... zodat je niets kwijtraakt"); VANESCH pijlers
        q: "Raak ik mijn plek in Google kwijt met een nieuwe website?",
        a: "Dat risico maak je klein door de oude adressen goed door te sturen. Elke pagina die Google al kende, krijgt een doorverwijzing naar de nieuwe pagina die erbij hoort. Wie via een oude link of een oud zoekresultaat binnenkomt, landt dan gewoon op de goede plek. Zo houd je wat in Google al werkte, en verlies je geen bezoekers aan een foutmelding.",
      },
    ],
  },

  /* Alleen omhoog en naar de eigen case (PAGINAS interne_links_uit). */
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Techniek is één laag van lokale SEO.",
    items: [
      // anker: PAGINAS ("lokale SEO als geheel"); bron zin: lokale-seo r19-25
      { titel: "Lokale SEO als geheel", zin: "Hoe techniek, pagina's, je profiel en vermeldingen samen bepalen of je in je regio gevonden wordt.", href: LOKALE_SEO },
      // De case staat al als bewijs.link op deze pagina (anker "Overstap van de Van Esch-site"): één anker per doel.
    ],
  },

  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // Band Vestiging en werkgebied, eigen zin. bron: lib/site.ts aboutFaqs (kantoor in Den Haag, heel Nederland,
  // grotendeels online); de toegang die je regelt: app/werkwijze/page.tsx nodig r143-144
  vestiging: {
    tekst:
      "Ons kantoor staat in Den Haag, en we werken voor bedrijven door heel Nederland. Technisch werk doen we op afstand, dus je hoeft er niets voor te regelen behalve toegang.",
  },

  // bron: ARCHITECTUUR besluit 7; BOUWBRIEF regel 6
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Benieuwd hoe Google", "jouw site nu leest?"],
    tekst:
      "Wat Google van je site leest, zie je zelf niet. In de gratis groei-analyse kijken we ernaar, en lopen we in een half uur met je door wat wij eraan zouden doen.",
  },
};
