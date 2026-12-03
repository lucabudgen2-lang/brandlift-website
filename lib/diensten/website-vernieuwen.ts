/* ============================================================
   DIENST · Website vernieuwen (/diensten/website-vernieuwen)
   SEO-ronde 2, deel A (web-tak). Ouder: / (Home > Diensten > dienst).

   Bronnen (afkortingen in de commentaren hieronder):
   - PAGINAS   vault klanten/brandlift-website/seo-ronde-2/paginas.json,
               object "/diensten/website-vernieuwen" (H1, title, meta,
               secties, FAQ-onderwerpen, ankers: letterlijk overgenomen)
   - GBP       vault klanten/brandlift-website/gbp/inhoud.json diensten[4]
               "Website vernieuwen" (beschrijving)
   - CASE      app/cases/van-esch-gevelrestauratie/page.tsx (r106, r271-274,
               r770-781, r840-848) en lib/cases/vanesch.ts (oudeSite,
               pijlers, samenwerkingStats)
   - WERKWIJZE app/werkwijze/page.tsx (fases r37-100, nodig r130-145,
               faqs r150-172)
   - CONVERSIE app/diensten/conversie-optimalisatie/page.tsx faqs
               ("Kunnen jullie mijn bestaande website optimaliseren?")
   - HUB       lib/site.ts websiteHub.faqs ("Kan Brandlift mijn bestaande
               website vernieuwen?", r808-811)
   - CALC      lib/calculator.ts (TYPE_OPTIONS, included, monthly, BEELD_NODIG)
   - FACTS     geheugen brandlift-company-facts.md (3-4 weken, teksten in de
               bouwprijs, NL+EN, Den Haag + heel Nederland)
   - GOOGLE    developers.google.com/search/docs/crawling-indexing/
               site-move-with-url-changes ("Expect temporary fluctuation in
               site ranking during the move", "a few weeks or more")
   Geen klantresultaten: alleen het Eykelenboom-cijfer via de vlag.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

export const websiteVernieuwen: DienstData = {
  pad: "/diensten/website-vernieuwen",
  // bron: GBP diensten[4].naam (zelfde naam als op het profiel)
  naam: "Website vernieuwen",
  // bron: PAGINAS title + meta (letterlijk)
  meta: {
    titel: "Website vernieuwen met behoud van je Google-plek",
    beschrijving:
      "Website vernieuwen zonder je plek in Google te verliezen. We bouwen opnieuw vanuit je positionering en verwijzen elke oude pagina netjes door.",
  },
  bijgewerkt: "2026-12-03",

  // bron: PAGINAS h1; intro uit GBP beschrijving ("opnieuw op vanuit je positionering",
  // "houden wat in Google al werkt") en CASE r780 (doorverwijzing per oud adres);
  // voordelen: CASE r780, GBP, CALC included ("Alle teksten", "Lokale SEO-basis")
  hero: {
    eyebrow: "Website vernieuwen",
    h1: "Website vernieuwen zonder je plek in Google te verliezen",
    intro:
      "Website vernieuwen begint bij wat er al staat. We bouwen je site opnieuw op vanuit je positionering en houden vast wat in Google al werkt: elk oud adres krijgt een doorverwijzing naar de nieuwe pagina over hetzelfde onderwerp.",
    voordelen: ["Elk oud adres doorverwezen", "Opnieuw opgebouwd vanuit je positionering", "Teksten en lokale SEO in de prijs"],
  },

  uitleg: {
    eyebrow: "Wat vernieuwen is",
    kop: ["Een nieuwe site,", "op wat al werkt."],
    // bron: GBP beschrijving ("Je hebt al een website, maar hij levert weinig op. We bouwen hem opnieuw op")
    inleiding:
      "Een website vernieuwen betekent bij ons: de site opnieuw opbouwen, en meenemen wat Google en je klanten al van je kennen.",
    alineas: [
      // bron: CASE r271-274 (52 pagina's, Google liet er een stuk of tien zien, vier over hetzelfde onderwerp);
      // GBP ("We bouwen hem opnieuw op vanuit je positionering"); WERKWIJZE fase 1 (sitemap vóór ontwerp)
      "Neem de oude site van Van Esch Gevelrestauratie. Die was in de loop der jaren gegroeid tot 52 pagina's, maar Google liet er maar een stuk of tien van zien, en vier pagina's gingen over hetzelfde onderwerp. Meer pagina's leverden dus niet meer op. Daarom begint een vernieuwing bij je positionering, en pas daarna bij het ontwerp.",
      // bron: GBP ("bestaande pagina's die bezoekers trekken krijgen een doorverwijzing, zodat je niets kwijtraakt");
      // CASE r845 (domein en e-mail bleven waar ze waren); CASE review Rudy (profiel aangepast)
      "Wat je in de loop der jaren hebt opgebouwd, nemen we mee: pagina's die bezoekers trekken, je domein, je e-mailadres, je Google-profiel en je reviews. Wat al werkt, krijgt een plek in de nieuwe opbouw of een doorverwijzing, zodat je niets kwijtraakt.",
      // bron: CONVERSIE faq "Kunnen jullie mijn bestaande website optimaliseren?"; HUB faq r808-811
      "Soms volstaat minder dan een herbouw. Zit het probleem in een paar pagina's of in de route naar contact, dan lossen gerichte aanpassingen het op. Zit het in de structuur, dan is een herbouw voordeliger. Dat zeggen we eerlijk, ook als het advies is dat je bij je huidige site blijft.",
      // bron: CALC included (teksten, lokale SEO-basis). Vestiging en werkgebied staan in de band van het sjabloon.
      "Teksten en de lokale SEO-basis zitten erin, net als bij een nieuwe website, dus die hoef je niet apart in te kopen.",
    ],
    voorWie: {
      kop: "Vernieuwen past bij je als",
      // bron: GBP ("levert weinig op"); lib/site.ts problem.items ("Wat je doet en voor wie staat er niet scherp genoeg");
      // GBP ("bestaande pagina's die bezoekers trekken")
      past: [
        "je site er al jaren staat en weinig aanvragen oplevert",
        "op je site niet scherp staat wat je doet en voor wie",
        "je pagina's hebt die in Google al gevonden worden",
      ],
      // bron: CONVERSIE faq (gerichte aanpassingen)
      pastNiet: {
        kop: "Minder nodig als",
        punten: ["alleen een paar pagina's of de route naar contact haperen: dan zijn gerichte aanpassingen genoeg"],
      },
    },
  },

  // Signatuursectie: voor-na, wat je houdt en wat verandert.
  // Elk paar is een bewering met bron: (1) CASE r780 + r845, GBP; (2) GBP; (3) lib/cases/vanesch.ts
  // oudeSite ("4 losse pagina's") + pijlers ("Twintig pagina's, elk met één onderwerp en één zoekterm");
  // (4) CASE r845 ("zijn domein en e-mail bleven waar ze waren, alleen de site verhuisde");
  // (5) lib/site.ts reviews Rudy ("Google bedrijfsprofiel helemaal aangepast, zodat alles optimaal samenwerkt")
  // + vanesch.ts profielStats ("diensten met een beschrijving uit de sitetekst")
  tekening: {
    eyebrow: "Wat blijft, wat verandert",
    kop: ["Vernieuwen zonder", "opnieuw te beginnen."],
    intro: "Links wat je nu hebt, rechts wat er na het vernieuwen staat. Wat in Google al werkt, blijft.",
    bijschrift: "Een werktekening van een vernieuwing, met de voorbeelden uit de case van Van Esch Gevelrestauratie.",
    tekening: {
      soort: "voor-na",
      voor: "Wat er nu staat",
      na: "Na het vernieuwen",
      paren: [
        { voor: "Oude adressen die Google al kent", na: "Elk oud adres krijgt een doorverwijzing naar de nieuwe pagina over hetzelfde onderwerp" },
        { voor: "Pagina's die bezoekers trekken", na: "Een plek in de nieuwe opbouw of een doorverwijzing, zodat je niets kwijtraakt" },
        { voor: "Losse pagina's die over hetzelfde gaan", na: "Eén pagina per onderwerp, elk met één zoekterm" },
        { voor: "Je domein en je e-mailadres", na: "Kunnen blijven waar ze zijn: bij Van Esch verhuisde alleen de site" },
        { voor: "Je Google-profiel met je reviews", na: "Blijft staan en wordt afgestemd op de nieuwe pagina's" },
      ],
    },
  },

  // bron: CASE r106 (restaureert oude en monumentale gevels, Liempde), r271 (52 pagina's), r780 (doorverwijzing
  // voor elk van de 52 adressen), r845 (domein en e-mail bleven); vanesch.ts pijlers (twintig pagina's, één onderwerp),
  // samenwerkingStats (2 gesprekken); citaat: lib/site.ts reviews.items Rudy van Esch (woordelijk fragment);
  // anker: PAGINAS interne_links_uit[1]. Geen prijzen, telefoons, partijen of resultaten.
  // Beeld: uitsnede van site-kaart.jpg (de kaart op de projectenpagina, CASE via vanesch.ts eigenElementen
  // "De kaart van zijn werk"), zonder kopbalk en belknop: geen telefoonnummer, jaartal, garantie of reviewscore.
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Van Esch Gevelrestauratie:", "een oude site van 52 pagina's."],
    tekst:
      "Rudy van Esch restaureert oude en monumentale gevels vanuit Liempde. Zijn oude site had titels vol zoekwoorden en meerdere pagina's over hetzelfde onderwerp. We bouwden een nieuwe site waarop elke pagina één taak heeft, en gaven elk adres uit de oude sitemap een doorverwijzing. Zijn domein en e-mail bleven waar ze waren.",
    klant: "R. van Esch Gevelrestauratie",
    domein: "vaneschgevelrestauratie.nl",
    beeld: {
      src: "/images/cases/vanesch/site-kaart-schoon.jpg",
      alt: "De kaart op de projectenpagina van de vernieuwde website van R. van Esch Gevelrestauratie, met een stip voor elke plaats waar Rudy een project deed",
      breedte: 1440,
      hoogte: 676,
    },
    feiten: [
      { waarde: "52", label: "oude adressen, elk met een doorverwijzing" },
      { waarde: "20", label: "nieuwe pagina's, elk met één onderwerp" },
      { waarde: "2", label: "gesprekken om de site samen door te lopen" },
    ],
    citaat: {
      tekst: "Het contact met Luca was meteen vanaf de eerste kennismaking prettig, omdat hij goed luistert wat voor mij belangrijk is en wat ik wil bereiken met de nieuwe website.",
      naam: "Rudy van Esch",
      rol: "R. van Esch Gevelrestauratie, Liempde",
    },
    link: { label: "Traject van Van Esch Gevelrestauratie", href: "/cases/van-esch-gevelrestauratie" },
  },

  // bron: WERKWIJZE fase 1 (gesprek van een half uur, onderzoek), nodig r143-144 (toegang tot domein, hosting,
  // profiel), fase 2 (ontwerp en teksten op zoekintentie, één feedbackronde), fase 3-4 (bouw, laatste controle
  // op snelheid, mobiel en formulieren); CASE r780 (doorverwijzing per adres uit de oude sitemap) en r826-834
  // (besloten testversie, "vertellen, kijken en zeggen wat er niet klopte")
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Zo verloopt een vernieuwing,", "stap voor stap."],
    intro: "Per stap zie je wat wij doen en wat we van jou nodig hebben. Het meeste werk ligt bij ons: jij vertelt, kijkt en zegt wat er niet klopt.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Gesprek en onderzoek",
        wij: "We lopen je huidige site en je Google-profiel door en zoeken uit waar je klanten op zoeken en welke positie je kunt pakken.",
        jij: "Een gesprek van een half uur over wat je doet en van welke klussen je er meer wilt.",
      },
      {
        titel: "De oude site in kaart",
        wij: "We zetten elk adres uit je huidige sitemap op een rij en bepalen per adres naar welke nieuwe pagina het gaat.",
        jij: "Toegang tot je domein, je huidige hosting en je Google-profiel. Weet je niet waar dat staat, dan zoeken we het samen uit.",
      },
      {
        titel: "Ontwerp en teksten",
        wij: "We ontwerpen de belangrijkste pagina's en schrijven de teksten, op wat je klant intikt bij Google.",
        jij: "Foto's van je eigen werk en één feedbackronde op het ontwerp.",
      },
      {
        titel: "Bouw en testversie",
        wij: "We bouwen de nieuwe site en zetten hem op een besloten testversie, waar je op elke plek een opmerking kunt zetten.",
        jij: "Kijken en zeggen wat er niet klopt.",
      },
      {
        titel: "Overstap en livegang",
        wij: "Na een laatste controle op snelheid, mobiel en formulieren gaat de site live en sturen de oude adressen door.",
        jij: "Je akkoord op de laatste versie.",
      },
    ],
  },

  // bron: CALC TYPE_OPTIONS (vanaf-bedragen via soort "calculator"), included, monthly ("Hosting en onderhoud,
  // apart, voordelig maandbedrag"); PAGINAS faq-bron ("zelfde staffel als nieuwbouw"); WERKWIJZE r118-119
  // ("Je weet vooraf wat het kost en wat je krijgt")
  prijs: {
    eyebrow: "Kosten",
    kop: ["Wat kost", "een website vernieuwen?"],
    intro:
      "We bouwen je site opnieuw op, dus je rekent met dezelfde prijzen als voor een nieuwe website. De teksten en de lokale SEO-basis zitten erin.",
    bladTitel: "Indicatie voor een vernieuwde site",
    regels: [
      { soort: "calculator", type: "eenvoudig" },
      { soort: "calculator", type: "vakbedrijf" },
      { soort: "calculator", type: "maatwerk" },
    ],
    inbegrepen: {
      kop: "In elke website inbegrepen",
      punten: [
        "Strategie en positionering",
        "Alle teksten, door ons geschreven",
        "Lokale SEO-basis met je Google Bedrijfsprofiel",
        "Snelle, veilige techniek",
      ],
    },
    noot: "Dit is een indicatie. Hosting en onderhoud lopen apart, via een voordelig maandbedrag. Je weet vooraf wat het kost en wat je krijgt.",
  },

  // bron: lib/site.ts reviews.items[8] Steven de Oude ("ingeschakeld voor het vernieuwen van onze website")
  reviews: { kop: ["Klanten over hun nieuwe site,", "woord voor woord van Google."], startBij: 8 },

  faq: {
    kop: "Vragen over website vernieuwen.",
    vragen: [
      {
        // bron: CASE r780 (doorverwijzing voor elk van de 52 adressen); GOOGLE (tijdelijke schommeling, een paar weken of langer)
        q: "Verlies ik mijn plek in Google als ik mijn website vernieuw?",
        a: "Dat risico is er als oude adressen op een foutpagina uitkomen. Daarom krijgt elk oud adres een doorverwijzing naar de nieuwe pagina over hetzelfde onderwerp, zoals we bij Van Esch deden voor alle 52 adressen. Google zegt zelf dat je tijdens zo'n verhuizing tijdelijke schommelingen kunt verwachten, en dat het een paar weken of langer kan duren voordat de nieuwe adressen overal staan.",
        link: { label: "Google over een verhuizing naar nieuwe adressen", href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
      },
      {
        // bron: HUB faq r808-811; CONVERSIE faq "Kunnen jullie mijn bestaande website optimaliseren?"
        q: "Moet ik mijn website vernieuwen of helemaal opnieuw laten bouwen?",
        a: "Dat hangt af van waar het probleem zit. We kijken eerst wat er staat, wat werkt en wat beter kan. Liggen de problemen in een paar pagina's of in de route naar contact, dan zijn gerichte aanpassingen genoeg. Zit het in de structuur, dan is opnieuw bouwen voordeliger. Je krijgt daar een eerlijk advies over, ook als dat betekent dat je je huidige site houdt.",
      },
      {
        // bron: CALC TYPE_OPTIONS (vanaf €1.500, €2.000, €5.000), included, monthly
        q: "Wat kost een website vernieuwen?",
        a: "Een vernieuwde site bouwen we opnieuw op, dus je rekent met dezelfde staffel als voor een nieuwe website: vanaf €1.500 voor een eenvoudige site, vanaf €2.000 voor een site voor een vakbedrijf en vanaf €5.000 voor maatwerk. De teksten en de lokale SEO-basis zitten in die prijs. Hosting en onderhoud lopen apart, via een voordelig maandbedrag.",
      },
      {
        // bron: WERKWIJZE nodig r135-136 (eigen foto's beter dan stock), r582-586 ("Je hoeft geen teksten te
        // schrijven ... Jij corrigeert alleen waar we jouw vak nog niet goed genoeg begrijpen"); CALC BEELD_NODIG
        // + included "Professionele fotografie"; FACTS (teksten in de bouwprijs)
        q: "Kunnen mijn huidige teksten en foto's mee naar de nieuwe site?",
        a: "Je foto's graag, als ze van je eigen werk zijn, want die werken beter dan stockbeelden. Heb je geen bruikbaar beeld, dan verzorgen we fotografie en komt dat bij de prijs. Je oude teksten zijn materiaal, geen eindtekst: de nieuwe teksten schrijven wij, en dat zit in de bouwprijs. Jij corrigeert alleen waar we je vak nog niet goed genoeg begrijpen.",
      },
      {
        // bron: FACTS (meestal 3-4 weken); WERKWIJZE faq r150-151 (tempo hangt af van beeld en feedback;
        // groter maatwerk met meertaligheid of koppelingen duurt langer, dat hoor je vooraf); CASE r141-145 en
        // vanesch.ts samenwerkingStats ("7 weken van akkoord tot livegang"), pijlers (twintig pagina's), CASE r780
        // (doorverwijzing voor elk van de 52 adressen uit de oude sitemap)
        q: "Hoe lang duurt het vernieuwen van een website?",
        a: "Meestal drie tot vier weken, van het eerste gesprek tot de livegang. Het tempo hangt vooral af van hoe snel we beeld en feedback van je terugkrijgen. Een grote site duurt langer: bij Van Esch Gevelrestauratie kwamen er twintig nieuwe pagina's en kregen 52 oude adressen een doorverwijzing, en daar zaten zeven weken tussen akkoord en livegang. Hoe lang het bij jou wordt, hoor je vooraf.",
      },
    ],
  },

  // Links: omhoog naar de ouder (anker uit PAGINAS interne_links_uit[0]) en de calculator (PAGINAS secties:
  // "prijs: ... of een link naar de calculator"). Geen zusterpagina's.
  // bron zinnen: lib/site.ts hero.sub (strategische websites met branding en lokale SEO); CALC (type, extra's, beeld)
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Eerst het grotere plaatje?",
    items: [
      { titel: "Ons webdesign vanuit Den Haag", zin: "Hoe we strategische websites bouwen, met branding en lokale SEO erin.", href: "/" },
      { titel: "Reken de prijs van je nieuwe site uit", zin: "Kies het type website en een paar extra's, en je ziet meteen een indicatie.", href: "/website-kosten-calculator" },
    ],
  },

  // bron: lib/sjablonen/aanbod.ts (hoofdaanbod); PAGINAS secties (Eykelenboom-regel bij de knop)
  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // bron: bouwbrief regel 6 (website en Google-profiel bekeken, de grootste lekken)
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Twijfel je of vernieuwen", "nodig is?"],
    tekst:
      "Vraag de gratis groei-analyse aan. We bekijken je website en je Google-profiel en zeggen eerlijk of een nieuwe site nodig is, of dat gerichte aanpassingen op de grootste lekken genoeg zijn.",
  },
};
