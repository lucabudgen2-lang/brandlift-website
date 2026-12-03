/* ============================================================
   DIENST · Website onderhoud en hosting (/diensten/website-onderhoud)
   SEO-ronde 2, deel A (web-tak). Ouder: / (Home > Diensten > dienst).

   Let op: nergens zeggen wie de site host of welke partij, en nooit
   "wij hosten zelf" (PAGINAS notities; opdracht). Alleen wat de site en
   company-facts zeggen. Geen eigen maandbedrag (company-facts).

   Bronnen (afkortingen in de commentaren hieronder):
   - PAGINAS   vault klanten/brandlift-website/seo-ronde-2/paginas.json,
               object "/diensten/website-onderhoud" (H1, title, meta, secties,
               FAQ-onderwerpen, ankers: letterlijk)
   - GBP       vault klanten/brandlift-website/gbp/inhoud.json diensten[7]
               "Website onderhoud en hosting" ("Na de livegang houden we je
               site snel, veilig en up-to-date, met een klein
               maandabonnement voor hosting en onderhoud.")
   - GIDS      content/kennisbank/wat-kost-een-website-laten-maken.ts r162
               (hosting en onderhoud: de plek waar de site draait,
               beveiliging, updates en kleine aanpassingen; losse diensten,
               per maand opzegbaar, apart van de bouwprijs; de site is na
               betaling van jou) en r199 (marktbedrag €30 tot €100 per maand
               voor beheerde hosting, één aanbieder in de zoekresultaten)
   - VOORW     app/algemene-voorwaarden/page.tsx r101 (losse diensten, niet
               automatisch, geen verplichte doorloop)
   - WERKWIJZE app/werkwijze/page.tsx (fase 4 r80: laatste controle, domein en
               hosting live, uitleg zodat je niet voor elke tekstwijziging
               hoeft te bellen; fase 5 r93: "Een website is nooit af",
               uitbreiden, hosting en onderhoud bij ons, of zelf, de site is
               van jou; belofte r108-114: één vast aanspreekpunt, antwoord in
               gewone taal; faq r166-167: CMS voor teksten, foto's en
               projecten, uitbesteden via onderhoud)
   - BOUW      app/diensten/website-laten-maken/page.tsx r161-162 (bouwprijs
               en maandkosten bewust gescheiden)
   - CONVERSIE app/diensten/conversie-optimalisatie/page.tsx aanpak "Snelheid
               en mobiel"
   - CASE      app/cases/van-esch-gevelrestauratie/page.tsx r840-848
               (domein en e-mail bleven, live op 18 november) en
               lib/cases/vanesch.ts (opleveringen "Development en hosting",
               "Overstap en livegang"; samenwerkingStats)
   - GOOGLE    developers.google.com/search/docs/appearance/core-web-vitals
               ("We highly recommend site owners achieve good Core Web
               Vitals for success with Search")
   Open: F4 (onderhoud van sites die we niet bouwden): neutraal.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const websiteOnderhoud: DienstData = {
  pad: "/diensten/website-onderhoud",
  // bron: GBP diensten[7].naam
  naam: "Website onderhoud en hosting",
  // bron: PAGINAS title + meta (letterlijk)
  meta: {
    titel: "Website onderhoud en hosting voor vakbedrijven",
    beschrijving:
      "Website onderhoud en hosting na de livegang: snel, veilig en up-to-date voor een klein maandbedrag. Eén aanspreekpunt voor wijzigingen en vragen.",
  },
  bijgewerkt: "2026-12-03",

  // bron: PAGINAS h1 en meta; intro: GBP beschrijving; voordelen: GIDS r162 (apart van de bouwprijs, per maand
  // opzegbaar), WERKWIJZE faq r166-167 (zelf aanpassen in een CMS)
  hero: {
    eyebrow: "Onderhoud en hosting",
    h1: "Website onderhoud en hosting: snel, veilig en up-to-date",
    intro:
      "Website onderhoud en hosting regel je bij ons na de livegang, met een klein maandabonnement. Wij houden je site snel, veilig en up-to-date, en je hebt één aanspreekpunt voor wijzigingen en vragen.",
    voordelen: ["Apart van de bouwprijs", "Per maand opzegbaar", "Zelf aanpassen kan ook"],
  },

  uitleg: {
    eyebrow: "Wat erin zit",
    kop: ["Na de livegang", "begint het bijhouden."],
    // bron: WERKWIJZE fase 5 r93 ("Een website is nooit af"); GIDS r162 (updates)
    inleiding:
      "Een website is nooit af. Er komt een dienst bij, een prijs verandert, en de techniek eronder krijgt updates.",
    alineas: [
      // bron: GIDS r162 (de plek waar de site draait, beveiliging, updates en kleine aanpassingen); BOUW r161-162
      "Website onderhoud en hosting dekken precies dat: de plek waar je site draait, de beveiliging, de updates en kleine aanpassingen. We houden de bouwprijs en de maandkosten bewust gescheiden, zodat je precies weet waar je aan toe bent.",
      // bron: VOORW r101; GIDS r162 (per maand opzegbaar, de site is na betaling van jou); WERKWIJZE fase 5 r93
      "Je zit er niet aan vast. Hosting en onderhoud zijn losse keuzes die je maakt als je ze wilt, en de site is na betaling van jou. Wil je hem na de livegang liever zelf bijhouden, dan is dat ook goed.",
      // bron: WERKWIJZE belofte r108-114 (één vast aanspreekpunt, antwoord in gewone taal)
      "Kies je wel voor onderhoud, dan heb je voor alles wat daarna komt één aanspreekpunt. Je wordt niet doorgeschoven naar iemand die je site niet kent, en je krijgt antwoord in gewone taal.",
      // bron: lib/site.ts aboutPage.practical (Den Haag, heel Nederland, meeste samenwerking online)
      "We werken vanuit Den Haag voor bedrijven in heel Nederland. Een wijziging regel je online, dus waar je zit maakt niet uit.",
    ],
    voorWie: {
      kop: "Dit past bij je als",
      // bron: WERKWIJZE fase 5 r93 ("Wil je alleen dat het blijft draaien"), faq r166-167 (uitbesteden via
      // onderhoud), belofte r108-109 (één aanspreekpunt)
      past: [
        "je wilt dat je site blijft draaien zonder dat je ernaar omkijkt",
        "je af en toe iets wilt laten aanpassen zonder zelf in het systeem te duiken",
        "je één aanspreekpunt wilt voor vragen over je site",
      ],
      // bron: WERKWIJZE fase 5 r93 ("wil je het vanaf hier zelf doen, dan is dat ook goed - de site is van jou")
      pastNiet: {
        kop: "Minder nodig als",
        punten: ["je alles zelf wilt bijhouden: de site is van jou, dus dat kan"],
      },
    },
  },

  // Signatuursectie: doorsnede van een pagina, per blok wie het bijhoudt. Labels zijn woorden uit de tekst.
  // bron: kop/teksten WERKWIJZE faq r166-167 (teksten zelf bijwerken in het CMS, of uitbesteden via
  // onderhoud); formulier GIDS r162 (kleine aanpassingen); project WERKWIJZE faq r166-167 (projecten zelf
  // bijwerken); contact PAGINAS meta + WERKWIJZE belofte r108-109 (één aanspreekpunt)
  tekening: {
    eyebrow: "Wie houdt wat bij",
    kop: ["Eén pagina,", "en wie hem bijhoudt."],
    intro:
      "Hosting, beveiliging en updates zitten onder de hele pagina. Wijs een blok aan en je ziet wat je zelf aanpast en wat wij voor je oppakken.",
    bijschrift: "Een werktekening van een pagina, geen schermafbeelding.",
    tekening: {
      soort: "pagina",
      onderdelen: [
        { deel: "kop", label: "Teksten", uitleg: "Een zin of een dienst aanpassen doe je zelf in het CMS, of je vraagt het ons." },
        { deel: "formulier", label: "Formulier", uitleg: "Een extra vraag of een ander veld is een kleine aanpassing. Die vraag je aan ons." },
        { deel: "project", label: "Projecten", uitleg: "Een afgeronde klus met foto's zet je er zelf bij, zodat je site laat zien waar je nu mee bezig bent." },
        { deel: "contact", label: "Eén aanspreekpunt", uitleg: "Voor wijzigingen en vragen heb je één aanspreekpunt dat je site kent." },
      ],
    },
  },

  // bron: vanesch.ts opleveringen ("Development en hosting", "Overstap en livegang"); CASE r845 (live op
  // 18 november); samenwerkingStats (58 opmerkingen
  // verwerkt, 20 pagina's afgevinkt); citaat: lib/site.ts reviews.items Rudy van Esch (woordelijk fragment).
  // Geen partij genoemd, geen prijzen, telefoons of resultaten. Anker: PAGINAS interne_links_uit[1].
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Van Esch Gevelrestauratie:", "van bouw tot livegang in één hand."],
    tekst:
      "Voor Rudy van Esch verzorgden we de bouw, de overstap en de livegang van zijn nieuwe site. Op 18 november ging hij live.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    beeld: {
      src: "/images/cases/vanesch/site-projecten.jpg",
      alt: "Projectenpagina van de website van R. van Esch Gevelrestauratie",
      breedte: 1440,
      hoogte: 900,
    },
    feiten: [
      { waarde: "58", label: "opmerkingen van Rudy verwerkt op de testversie" },
      { waarde: "20", label: "pagina's door Rudy afgevinkt voor de livegang" },
    ],
    citaat: {
      tekst: "Ook nadat de website klaar is, wordt er goed naar de feedback geluisterd zodat je 100% tevreden bent.",
      naam: "Rudy van Esch",
      rol: "R. van Esch Gevelrestauratie, Liempde",
    },
    link: { label: "Livegang van een gevelrestauratiesite", href: "/cases/van-esch-gevelrestauratie" },
  },

  // bron: WERKWIJZE fase 4 r80 (laatste controle op snelheid, mobiel en formulieren; domein en hosting live;
  // uitleg zodat je niet voor elke tekstwijziging hoeft te bellen; rol "Akkoord geven op de laatste versie");
  // GIDS r162 (beveiliging, updates, kleine aanpassingen); WERKWIJZE fase 5 r93 (uitbreiden met extra pagina's,
  // content, advertenties of optimalisatie; rol "Zelf bepalen of en hoe je doorgroeit")
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Van livegang", "naar bijhouden."],
    intro: "Onderhoud begint op de dag dat je site live gaat. Zo verdelen we het werk.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Livegang",
        wij: "Een laatste controle op snelheid, mobiel en alle formulieren, en dan zetten we domein en hosting live.",
        jij: "Je akkoord op de laatste versie.",
      },
      {
        titel: "Uitleg",
        wij: "We laten zien hoe je zelf kleine dingen aanpast, zodat je niet voor elke tekstwijziging hoeft te bellen.",
        jij: "Even meekijken.",
      },
      {
        titel: "Bijhouden",
        wij: "Hosting, beveiliging en updates lopen door, en kleine aanpassingen voeren we voor je uit.",
        jij: "Niets, tenzij je iets wilt veranderen.",
      },
      {
        titel: "Doorgroeien",
        wij: "Wil je meer, dan breiden we uit met extra pagina's, content, advertenties of verdere optimalisatie.",
        jij: "Zelf bepalen of en hoe je doorgroeit.",
      },
    ],
  },

  // bron: FACTS/GIDS: geen eigen maandbedrag; GBP ("klein maandabonnement"); CALC monthly ("Hosting en onderhoud,
  // apart, voordelig maandbedrag"); CALC TYPE_OPTIONS voor de bouwprijs; WERKWIJZE r118-119 (vooraf weten wat het kost)
  prijs: {
    eyebrow: "Kosten",
    kop: ["Wat kost", "website onderhoud?"],
    intro:
      "Onderhoud en hosting zijn een klein maandbedrag, los van de bouwprijs en per maand opzegbaar. Wat het voor jouw site wordt, hoor je vooraf.",
    bladTitel: "Indicatie",
    regels: [
      {
        soort: "eigen",
        label: "Hosting en onderhoud",
        toelichting: "De plek waar je site draait, beveiliging, updates en kleine aanpassingen. Per maand opzegbaar.",
        bedrag: "klein maandbedrag",
      },
      { soort: "calculator", type: "eenvoudig", toelichting: "De bouwprijs van een compacte site, eenmalig. Onderhoud komt er los bij." },
      { soort: "calculator", type: "vakbedrijf", toelichting: "De bouwprijs van een site met je diensten en werkgebied, eenmalig." },
    ],
    inbegrepen: {
      kop: "In het onderhoud",
      punten: ["De plek waar je site draait", "Beveiliging en updates", "Kleine aanpassingen", "Eén aanspreekpunt"],
    },
    noot: "Dit is een indicatie. Je weet vooraf wat het kost en wat je krijgt.",
  },

  // bron: lib/site.ts reviews.items[6] Muznah Abrar ("Na jaren nauwelijks iets aan onze website te hebben gedaan")
  reviews: { kop: ["Klanten over het contact", "en de samenwerking."], startBij: 6 },

  faq: {
    kop: "Vragen over website onderhoud.",
    vragen: [
      {
        // bron: GBP (klein maandabonnement); BOUW r161-162; GIDS r199 (marktbedrag €30 tot €100, één aanbieder)
        // en r162 (per maand opzegbaar, site is van jou)
        q: "Wat kost website onderhoud en hosting per maand?",
        a: "Een klein maandbedrag, los van de bouwprijs. Wat het voor jouw site wordt, hoor je vooraf, zodat je precies weet waar je aan toe bent. Ter vergelijking: in de zoekresultaten die wij bekeken, noemt een aanbieder €30 tot €100 per maand voor beheerde hosting. Bij ons is het per maand opzegbaar, en de site blijft van jou.",
      },
      {
        // bron: WERKWIJZE faq r166-167 (CMS waar zinvol; teksten, foto's en projecten zelf; bij de oplevering
        // uitleg; uitbesteden via onderhoud), fase 4 r80 (niet voor elke tekstwijziging bellen)
        q: "Kan ik zelf teksten en foto's aanpassen?",
        a: "Ja. Waar dat zinvol is, bouwen we een CMS, zodat je teksten, foto's en projecten zelf kunt bijwerken. Bij de oplevering laten we zien hoe dat werkt, zodat je niet voor elke tekstwijziging hoeft te bellen. Heb je er liever geen omkijken naar, dan vraag je de wijziging aan ons en voeren wij hem door als onderdeel van het onderhoud.",
      },
      {
        // bron: F4 open, dus neutraal en naar de groei-analyse (bouwbrief regel 5 en 6); CONVERSIE faq
        // ("eerlijk advies, ook als dat betekent dat je bij je huidige site blijft")
        q: "Onderhouden jullie ook websites die jullie niet gebouwd hebben?",
        a: "Dat hangt af van hoe die site gebouwd is en in welke staat hij is. Of onderhoud daar zinvol is, of dat opnieuw bouwen op termijn voordeliger is, bekijken we eerst, in de gratis groei-analyse van je website en je Google-profiel. Daarna hoor je eerlijk wat er kan en wat het oplevert, ook als het advies is om niets te veranderen.",
      },
      {
        // bron: CONVERSIE aanpak "Snelheid en mobiel" (de meeste bezoekers op hun telefoon, vaak onderweg; een
        // trage site kost aanvragen); GOOGLE (Core Web Vitals aanbevolen); GIDS r162 (updates)
        q: "Waarom is een snelle website zo belangrijk?",
        a: "Omdat de meeste bezoekers op hun telefoon komen, vaak onderweg, en een trage of krappe mobiele weergave aanvragen kost voordat je iets hebt kunnen zeggen. Google raadt site-eigenaren zelf aan om goed te scoren op de Core Web Vitals, de metingen voor laadtijd en reactiesnelheid. Daarom bouwen we snel, en met onderhoud houden we de techniek met updates bij.",
        link: { label: "Google over de Core Web Vitals", href: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
      },
    ],
  },

  // Links: omhoog naar de ouder (anker PAGINAS interne_links_uit[0]) en de calculator (PAGINAS secties prijs).
  // bron zinnen: lib/site.ts services[0] (strategische website die aanvragen oplevert); CALC monthly
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Nog geen site om bij te houden?",
    items: [
      { titel: "Webdesigner in Den Haag", zin: "Eerst een site die klopt: zo bouwen we websites die aanvragen opleveren.", href: "/" },
      { titel: "Bouwprijs en maandkosten berekenen", zin: "Je ziet de bouwprijs, met hosting en onderhoud apart vermeld.", href: "/website-kosten-calculator" },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts; PAGINAS secties (Eykelenboom-regel bij de knop)
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // bron: bouwbrief regel 6 (website en Google-profiel, grootste lekken)
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Hoe staat je site", "er nu voor?"],
    tekst:
      "In de gratis groei-analyse bekijken we je website en je Google-profiel. Je hoort waar de grootste lekken zitten, en of bijhouden genoeg is of dat er meer moet gebeuren.",
  },
};
