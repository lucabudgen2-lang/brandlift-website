/* ============================================================
   DIENST · Google Bedrijfsprofiel optimaliseren
   Route: app/diensten/google-bedrijfsprofiel-optimaliseren/page.tsx
   Ouder: /diensten/lokale-seo (hub Internetmarketing).

   Bronnen (vault = brandlift-vault/klanten/brandlift-website/):
   - PAGINAS  seo-ronde-2/paginas.json, object van deze URL (h1, title,
              meta, secties, faq_onderwerpen, ankers)
   - GBP      gbp/UITVOERING.md en gbp/inhoud.json (onze werkwijze bij een
              profiel; hier zonder klantnamen of cijfers)
   - G-checks systeem/kwaliteit/checks/gbp.md (G1, G4, G6, G8, G9, G17, G21)
   - C30      skill core-30-local-seo, ref 01 (afstand, relevantie,
              vertrouwen) en ref 02 (bedrijfsnaam)
   - SITE     app/diensten/lokale-seo/page.tsx, app/seo-den-haag/page.tsx,
              app/werkwijze/page.tsx, lib/calculator.ts, lib/site.ts
   - CASE     app/cases/hovenier-eykelenboom/page.tsx (fase 3)
   - TRACKER  geheugen local-seo-tracker.md (nulmeting vóór elke
              wijziging aan een profiel)
   Geen klantresultaten behalve het Eykelenboom-cijfer via de vlag.
   ============================================================ */

import type { DienstData } from "./types";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";

const LOKALE_SEO = "/diensten/lokale-seo";
const CASE = "/cases/hovenier-eykelenboom";

export const googleBedrijfsprofielOptimaliseren: DienstData = {
  pad: "/diensten/google-bedrijfsprofiel-optimaliseren",
  /* GBP-dienstnaam (gbp/inhoud.json), ook de naam in het Service-schema */
  naam: "Google Bedrijfsprofiel optimaliseren",
  // bron: PAGINAS title en meta, letterlijk
  meta: {
    titel: "Google Bedrijfsprofiel laten optimaliseren",
    beschrijving:
      "Google Bedrijfsprofiel laten optimaliseren: categorieën, diensten, foto's en wekelijkse berichten. Zodat het kaartblok jou laat zien en niet je concurrent.",
  },
  bijgewerkt: "2026-12-03",
  // bron: ARCHITECTUUR besluit 6, kruimelpad Home > Diensten > [hub] > [dienst]
  kruimels: [
    { name: "Home", path: "/" },
    { name: "Diensten", path: "/diensten" },
    { name: "Lokale SEO", path: LOKALE_SEO },
  ],

  // bron: PAGINAS h1; intro: lokale-seo r19-25 (kaartblok), G1 (meting), G8/G17 (eigen foto's), GBP-dienst "daarna beheren"
  hero: {
    eyebrow: "Lokale SEO · Google Bedrijfsprofiel",
    h1: "Google Bedrijfsprofiel laten optimaliseren en beheren",
    intro:
      "Zoekt iemand een vakman in de buurt, dan ziet hij eerst het kaartblok met drie bedrijven. Wat daar over jou staat, komt uit je Google Bedrijfsprofiel, dus dat profiel bepaalt de eerste indruk. Wij richten het in op basis van een meting, met de juiste categorieën, je diensten en je eigen foto's, en houden het daarna bij als je dat wilt.",
    // bron: G1 (categorieën uit de rastertelling), G4 (minstens 20 diensten), G8/G17 (alleen eigen foto's)
    voordelen: ["Categorieën gekozen op een meting", "Minstens twintig diensten met uitleg", "Je eigen foto's, geen stock"],
  },

  uitleg: {
    eyebrow: "Wat het is",
    kop: ["Het kaartblok kiest", "uit wat je profiel zegt."],
    // bron: seo-den-haag r35-38 ("ingevuld bij de oprichting en daarna nooit meer aangeraakt")
    inleiding:
      "Je Google Bedrijfsprofiel laten optimaliseren betekent dat elk veld een reden krijgt, in plaats van wat er bij het aanmaken toevallig in kwam.",
    alineas: [
      // bron: C30 ref 01 (afstand vanaf de pin, relevantie, vertrouwen); GBP UITVOERING B8 (afstand meet vanaf de pin)
      "Google kiest de bedrijven in het kaartblok op drie dingen: hoe goed je profiel past bij de zoekopdracht, hoe dicht je zit bij wie zoekt, en hoeveel vertrouwen andere bronnen in je hebben. Aan de afstand verander je weinig, want Google meet die vanaf je adres. De andere twee kun je wel sturen, en daar begint ons werk.",
      // bron: G1 (tel de categorieën van de top 3 in het raster, kies er 3-5 die waar zijn), G21 (Nederlands label, beschermde titel)
      "Hoe goed je past, zit vooral in je categorieën en je diensten. Daarom kiezen we de categorieën niet op gevoel. We meten op een raster van punten rond je vestiging welke bedrijven in het kaartblok staan, en tellen welke categorieën die gebruiken. Daaruit kiezen we de drie tot vijf die echt bij je werk passen. Van elke categorie lezen we het Nederlandse label, zodat je nooit een beschermde beroepstitel voert.",
      // bron: G4 (20-30 diensten, koppeling dienst naar pagina of kop); CASE fase 3 r487-491 (site als spiegel van het profiel)
      "Daarna komen je diensten erin: minstens twintig, elk met een korte beschrijving in dezelfde woorden als op je website. Elke dienst krijgt op je site een eigen pagina of een eigen kop, zodat profiel en site hetzelfde vertellen. Dat is ook de reden dat we een profiel nooit los van je website bekijken.",
      // bron: G9 (reviewvraag zonder beloning, die beschrijvingen oplevert); GBP UITVOERING (wekelijkse posts met een foto)
      "Vertrouwen groeit met reviews en met een profiel dat leeft. We helpen je om reviews te vragen zoals Google het toestaat: zonder beloning, en met een vraag waarop je klant vanzelf vertelt wat je deed. En we plaatsen berichten met een foto van je werk, zodat een klant ziet dat je bedrijf in beweging is.",
      // bron: lib/site.ts aboutFaqs ("Ons kantoor staat in Den Haag ... De meeste samenwerking verloopt online")
      "Ons kantoor staat in Den Haag, maar we richten profielen in voor bedrijven door heel Nederland. De samenwerking verloopt grotendeels online, dus waar je zit maakt voor dit werk niet uit.",
    ],
    voorWie: {
      kop: "Dit past bij jou als",
      // bron: lokale-seo r24-25 (verwaarloosd profiel, kaartblok kiest de concurrent); seo-den-haag r35-38
      past: [
        "je klanten uit je eigen regio komen",
        "je profiel ooit is aangemaakt en daarna is blijven liggen",
        "je concurrent in het kaartblok staat en jij niet",
      ],
      // bron: seo-den-haag FAQ "Wat telt is dat je klanten in de buurt zoeken"
      pastNiet: {
        kop: "Minder geschikt als",
        punten: ["je alleen online verkoopt, zonder klanten in de buurt"],
      },
    },
  },

  /* De signatuursectie. Elk label is een woord uit deze pagina; elke uitleg
     is een bewering met de bron erachter. */
  tekening: {
    eyebrow: "Zo zit een profiel in elkaar",
    kop: ["Negen onderdelen.", "Elk met een eigen taak."],
    intro: "Wijs een onderdeel aan en je ziet waar het in het profiel staat en wat we ermee doen.",
    bijschrift: "Een werktekening van een profiel, geen schermafbeelding. Er staan geen namen, scores of cijfers in.",
    tekening: {
      soort: "profiel",
      onderdelen: [
        // bron: C30 ref 02 (zoekwoorden in de naam verhogen de kans op schorsing)
        { deel: "naam", label: "Bedrijfsnaam", uitleg: "Je naam zoals hij op je bus en je factuur staat. Zonder plaatsnamen of zoekwoorden erachter, want dat vergroot de kans dat Google je profiel schorst." },
        // bron: G1 (3-5 categorieën, uit de rastertelling)
        { deel: "categorie", label: "Categorieën", uitleg: "Eén hoofdcategorie en twee tot vier extra, gekozen op wat de bedrijven in het kaartblok gebruiken en op wat echt bij je werk past." },
        // bron: G9
        { deel: "reviews", label: "Reviews", uitleg: "Je klanten schrijven ze. Wij helpen je erom te vragen, zonder beloning, zodat ze beschrijven wat je voor ze deed." },
        // bron: gbp/inhoud.json website (link met kenmerk), kenmerken url_appointment
        { deel: "knoppen", label: "Websiteknop", uitleg: "Wijst naar je website, met een kenmerk erachter waaraan je herkent dat een bezoeker via het profiel kwam. Heb je een pagina om een afspraak te maken, dan krijgt die een eigen knop." },
        // bron: GBP UITVOERING (eigen beelden, zonder EXIF); G8 (geen herkenbare bewoners of naambordjes); G17
        { deel: "fotos", label: "Foto's", uitleg: "Alleen je eigen werk. We halen de verborgen gegevens uit de bestanden en laten geen bewoners of naambordjes herkenbaar in beeld." },
        // bron: G4
        { deel: "diensten", label: "Diensten", uitleg: "Minstens twintig, elk met een beschrijving in dezelfde woorden als op je website." },
        // bron: G6 (NAP en tijden gelijk aan de site); lokale-seo r55-58 (inconsistentie kost vertrouwen)
        { deel: "tijden", label: "Openingstijden", uitleg: "Gelijk aan wat op je website staat, net als je adres en telefoonnummer. Verschillen kosten vertrouwen, bij Google en bij je klant." },
        // bron: GBP UITVOERING B8 (werkgebied telt niet mee voor de ranking, afstand meet vanaf de pin)
        { deel: "werkgebied", label: "Werkgebied", uitleg: "De plaatsen waar je echt komt. Het helpt je klant, maar Google meet de afstand vanaf je adres. Een lange lijst plaatsen levert dus geen extra plek op de kaart op." },
        // bron: GBP UITVOERING (één post per week, met foto)
        { deel: "berichten", label: "Berichten", uitleg: "Korte updates met een foto van een klus, één per week, zodat je profiel laat zien dat je aan het werk bent." },
      ],
    },
  },

  // bron: CASE r51-57 (opleveringen), r59-64 (onderzoek), r487-491 (fase 3); citaat letterlijk uit lib/site.ts reviews.items[0]
  bewijs: {
    eyebrow: "Uit eigen werk",
    kop: ["Hovenier Eykelenboom:", "profiel en site als spiegel."],
    tekst:
      "Voor Hovenier Eykelenboom in Den Haag richtten we het Google Bedrijfsprofiel volledig in: categorieën, diensten en foto's. De website bouwden we er als spiegel omheen, met voor elke categorie op het profiel een eigen pagina en verdiepende dienstpagina's eronder.",
    klant: "Hovenier Eykelenboom",
    domein: "hoveniereykelenboom.nl",
    // bron: lib/site.ts caseEykelenboom.image en imageAlt
    beeld: {
      src: "/images/macbook-only-bigger.jpg",
      alt: "De website die we bouwden voor Hovenier Eykelenboom, getoond op een laptop",
      breedte: 2136,
      hoogte: 1423,
    },
    feiten: [
      { waarde: "188", label: "zoekwoorden onderzocht voor profiel en site" },
      { waarde: "42", label: "clusters gevormd uit dat onderzoek" },
      { waarde: "34", label: "pagina's op de website, gebouwd rond het profiel" },
    ],
    citaat: {
      tekst: "Het google business profile is aangemaakt en geoptimaliseerd.",
      naam: "Sebastiaan Eykelenboom",
      rol: "Hovenier Eykelenboom, Den Haag",
    },
    // anker: PAGINAS interne_links_uit (case)
    link: { label: "Bedrijfsprofiel en site van Eykelenboom", href: CASE },
    toonEykelenboom: true,
  },

  // bron: TRACKER (nulmeting vóór elke wijziging), G1, GBP UITVOERING (back-up vooraf, teruglezing achteraf), G9; lokale-seo r84 (daarna doorlopend beheren)
  werkwijze: {
    eyebrow: "Werkwijze",
    kop: ["Eerst meten,", "dan pas invullen."],
    intro: "Per stap zie je wat wij doen en wat we van jou nodig hebben. Het meeste werk ligt bij ons.",
    kolommen: { wij: "Wat wij doen", jij: "Wat we van jou nodig hebben" },
    stappen: [
      {
        titel: "Meting",
        wij: "We leggen een raster van punten rond je vestiging en kijken per punt wie er in het kaartblok staat, op de zoektermen die bij je werk horen. Dat is het uitgangspunt, nog voordat we iets veranderen.",
        jij: "Je bedrijfsnaam en de diensten die je het liefst doet.",
      },
      {
        titel: "Keuzes",
        wij: "Uit de meting volgen de categorieën. Daarna schrijven we je diensten met een beschrijving, je omschrijving en je kenmerken, en leggen we alles naast je website.",
        jij: "Een korte controle: klopt alles met hoe jij werkt?",
      },
      {
        titel: "Inrichten",
        wij: "We zetten alles in je profiel, met een back-up vooraf en een controle achteraf of het er staat zoals bedoeld.",
        jij: "Toegang tot je profiel en je eigen foto's van klussen.",
      },
      {
        titel: "Bijhouden",
        wij: "Wekelijkse berichten met een foto van je werk, nieuwe foto's en wijzigingen in je diensten of openingstijden. Dit deel hoort bij doorlopende SEO.",
        jij: "Na een klus je klant om een review vragen. Wij geven je een korte tekst die je kunt sturen.",
      },
    ],
  },

  // bron: lib/calculator.ts (included: "Lokale SEO-basis (schema, vermeldingen, Google Bedrijfsprofiel)"); lokale-seo r662 en seo-den-haag r651 (doorlopend: maandbedrag naar markt en ambitie)
  prijs: {
    eyebrow: "Kosten",
    kop: ["Inrichten zit", "in elke website."],
    intro:
      "Bij elke website die we bouwen hoort de lokale SEO-basis, en daar valt het inrichten van je Google Bedrijfsprofiel onder. Je betaalt er dus niet apart voor. Het bijhouden daarna doen we binnen doorlopende SEO, met een bedrag per maand dat past bij je markt.",
    bladTitel: "Indicatie",
    regels: [
      { soort: "calculator", type: "eenvoudig" },
      { soort: "calculator", type: "vakbedrijf" },
      {
        soort: "eigen",
        label: "Bijhouden na de livegang",
        toelichting: "Berichten, foto's en wijzigingen, als onderdeel van doorlopende SEO.",
        bedrag: "per maand, op maat",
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
    // bron: lib/calculator.ts kop ("Altijd een INDICATIE")
    noot: "Dit is een indicatie. De exacte prijs hoor je in een gesprek, voordat je ergens aan vastzit.",
  },

  // bron: lib/site.ts reviews (ons eigen profiel); startBij 3 = Rudy van Esch, die zijn profiel noemt
  reviews: { kop: ["Ons eigen profiel,", "met echte reviews."], startBij: 3 },

  faq: {
    kop: "Vragen over je Google Bedrijfsprofiel.",
    vragen: [
      {
        // bron: C30 ref 01 (drie factoren); lokale-seo FAQ "Niemand bepaalt de resultaten van Google, behalve Google"; externe link: Google zelf
        q: "Wat doet een geoptimaliseerd profiel voor mijn plek op de kaart?",
        a: "Het maakt je relevanter voor de zoekopdrachten die bij je werk horen, en dat is een van de drie dingen waarop Google het kaartblok kiest. De andere twee zijn de afstand tot wie zoekt en het vertrouwen dat andere bronnen in je hebben. Een plek beloven we dus niet, want alleen Google bepaalt de volgorde. Wel richten we alles in waar je zelf invloed op hebt.",
        link: { label: "Google over de lokale ranking", href: "https://support.google.com/business/answer/7091?hl=nl" },
      },
      {
        // bron: G1 (meting), G9 (reviews vragen); blog-idee 15 nog niet live, dus geen link
        q: "Kan ik mijn profiel niet gewoon zelf bijhouden?",
        a: "Dat kan, en een deel doe je zelfs beter zelf: reviews vragen na een klus bijvoorbeeld, want dat moment heb jij. Het inrichten vraagt vooral tijd en een meting die je niet zomaar zelf doet, namelijk welke categorieën de bedrijven gebruiken die nu boven je staan. Wil je eerst weten waar je profiel nu staat, dan laat de gratis groei-analyse dat zien.",
      },
      {
        // bron: seo-den-haag oorzaak 04 (aantal en versheid van reviews), G9 (zonder beloning); geen getal (PAGINAS: tot blog-idee 23 gemeten is)
        q: "Hoeveel reviews heb ik nodig?",
        a: "Daar is geen vast getal voor. Het hangt af van wat de bedrijven boven je hebben, en dat verschilt per vak en per plaats. Daarom kijken we in de meting ook naar hun reviews. Wat altijd telt, zijn reviews die beschrijven wat je deed, en een vaste gewoonte om erom te vragen. Een beloning geven voor een review doen we niet, want dat staat Google niet toe.",
      },
      {
        // bron: lib/calculator.ts (Lokale SEO-basis met Google Bedrijfsprofiel inbegrepen); werkwijze r171 (doorlopende lokale SEO is een losse keuze)
        q: "Zit het inrichten van mijn profiel in een nieuwe website?",
        a: "Ja. Bij elke website die we bouwen hoort de lokale SEO-basis, en daar valt je Google Bedrijfsprofiel onder: categorieën, diensten, omschrijving, foto's en kenmerken. Het bijhouden daarna, met berichten en nieuwe foto's, hoort bij doorlopende SEO. Dat is een losse keuze die je maakt als je hem wilt, en niet iets waar je na de livegang automatisch in rolt.",
      },
      {
        // bron: lokale-seo versus r58 ("Jij bent en blijft eigenaar van alles"); GBP UITVOERING (werken in het bestaande profiel)
        q: "Blijft het profiel van mij?",
        a: "Ja. Jij bent en blijft eigenaar van je profiel, met alle reviews en foto's die erop staan. We werken in je bestaande profiel, zodat je geschiedenis en je reviews blijven staan, en we krijgen alleen de toegang die jij ons geeft. Stop je met ons, dan verandert er aan het eigendom niets, want het profiel stond altijd al op jouw naam.",
      },
    ],
  },

  /* Alleen omhoog en naar de eigen case (PAGINAS interne_links_uit). Het
     sjabloon vraagt minstens twee regels; zusterlinks mogen niet. */
  verwant: {
    eyebrow: "Verder lezen",
    kop: "Het profiel is één deel van lokale vindbaarheid.",
    items: [
      // anker: PAGINAS ("complete lokale SEO-aanpak"); bron zin: lokale-seo r19-25
      { titel: "Complete lokale SEO-aanpak", zin: "Het profiel, de pagina's per dienst, de techniek en de vermeldingen, als één geheel.", href: LOKALE_SEO },
      // anker: PAGINAS; bron zin: CASE fase 3
      { titel: "Bedrijfsprofiel en site van Eykelenboom", zin: "Hoe het profiel en de website van een Haagse hovenier elkaar spiegelen.", href: CASE },
    ],
  },

  aanbod: { ...AANBOD_GROEI_ANALYSE, toonEykelenboom: true },

  // bron: ARCHITECTUUR besluit 7; BOUWBRIEF regel 6 (website en profiel bekeken, grootste lekken, 30 minuten, gratis)
  slot: {
    eyebrow: "Gratis groei-analyse",
    kop: ["Hoe staat jouw profiel", "er nu voor?"],
    tekst:
      "Je profiel is vaak de eerste plek waar een klant je ziet. In een gratis gesprek van 30 minuten hoor je waar de grootste lekken zitten.",
  },
};
