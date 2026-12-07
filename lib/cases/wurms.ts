/* ============================================================
   CASE · WURMS UITVAARTZORG - de enige bron voor deze pagina.

   Elk getal en elke datum staat in het feitendossier
   klanten/wurms-uitvaartzorg/case/CASE-FEITEN.md (vault, 5 dec 2026),
   met per regel de bron. De belangrijkste:
   - fact-lock en afspraken: PROJECT.md §1-§6
   - verloop met data: status.md, communicatie/*-verslag.md
   - onboarding: onboarding/secties.py (16 delen, 00-15) en
     onboarding/inzending/2026-10-02-samenvatting.txt (8 blokken
     "Wat we al weten" vooraf ingevuld; ingevuld door Marcel, "Samen")
   - SEO: seo/ONDERZOEK.md §2-§5; raster uit seo/data/grid_summary.json
     (meting 5 okt 2026); volumes = Google Ads, okt 2026 (volumes.json)
   - Google-profiel: gbp/UITVOERING.md (vóór 5 nov, na 4 dec)
   - merk: brandbook van Voulgaris (2024), PROJECT.md r.102 (logo niet
     uit elkaar halen), wurmsuitvaartzorg/src/lib/vormen.ts
   - feedback: communicatie/2026-11-23-feedback-export.json
   - livegang: LIVEGANG-CLOUDFLARE.md, live 4 dec 2026
   - snelheid: Lighthouse 13.6 op de live homepage, 5 dec 2026
     (mediaan van drie runs per apparaat)
   Niet op deze pagina (fact-lock §4 en CASE-FEITEN §8): prijzen en
   bedragen, het startjaar, eerdere banen, de familie van Natalie,
   eigen familiekamer of rouwauto, "team", aantallen families,
   keurmerken, namen van collega-uitvaartondernemers, leveranciers en
   andere bureaus, de oude bouwer en provider, de brief van een
   familie, gezichten of namen van families en reviewers, citaten
   zonder toestemming, rankings en aanvragen ná de livegang.
   ============================================================ */

export const IMG = "/images/cases/wurms";

/* Marcel aan het woord: zijn eigen Google-review op het Brandlift-profiel,
   geplaatst 4 dec 2026 (DataForSEO-stand 7 dec). De tekst staat letterlijk
   in lib/site.ts `reviews`; hier alleen naam en datum. */
export const marcel = {
  review: { naam: "Marcel Wurms", datum: "4 december 2026" },
} as const;

export const caseWurms = {
  slug: "wurms-uitvaartzorg",
  client: "Wurms Uitvaartzorg",
  kortNaam: "Wurms Uitvaartzorg",
  contact: "Natalie en Marcel Wurms",
  url: "wurmsuitvaartzorg.nl",
  updated: "2026-12-05",
  metaTitle: "Case Wurms Uitvaartzorg: website en Google-profiel",
  metaDescription:
    "Onderzoek, Google-profiel en een website van 38 pagina's voor uitvaartondernemer Wurms Uitvaartzorg uit Den Haag. Het hele traject, stap voor stap.",
  h1: "Wurms Uitvaartzorg: een website die rust geeft, dag en nacht",
} as const;

export const kort = [
  { k: "Klant", v: "Wurms Uitvaartzorg" },
  { k: "Eigenaren", v: "Natalie Wurms-Suurland en Marcel Wurms" },
  { k: "Vanuit", v: "Ypenburg, Den Haag" },
  { k: "Vak", v: "Uitvaartverzorging en stervensbegeleiding" },
  { k: "Slogan", v: "In liefdevolle handen" },
  { k: "Live", v: "4 december 2026" },
] as const;

export const opleveringen = [
  "Analyse + homepageconcept",
  "Onboarding",
  "SEO-onderzoek",
  "Google-bedrijfsprofiel",
  "Website-ontwerp in hun eigen merk",
  "Teksten voor 38 pagina's",
  "Blog met 3 artikelen",
  "Development en hosting",
  "Overstap en livegang",
  "Reviewkaartjes met NFC",
] as const;

/* De acht stappen - ook de ankers voor de voortgangsrail. */
export const fases = [
  { id: "analyse", nr: "01", kort: "Analyse", titel: "Analyse vooraf", lijn: "Eerst laten zien wat er beter kan, nog vóór het akkoord." },
  { id: "onboarding", nr: "02", kort: "Onboarding", titel: "Onboarding", lijn: "Eén formulier in 16 delen, al half ingevuld met wat we wisten." },
  { id: "onderzoek", nr: "03", kort: "Onderzoek", titel: "SEO-onderzoek", lijn: "106 meetpunten rond Ypenburg, de zee niet meegeteld." },
  { id: "profiel", nr: "04", kort: "Google-profiel", titel: "Google-profiel en site", lijn: "Van één categorie naar drie, elk met een eigen pagina." },
  { id: "merk", nr: "05", kort: "Merk", titel: "Het merk", lijn: "Het logo bleef heel. De vlinder vloog verder." },
  { id: "ontwerp", nr: "06", kort: "Ontwerp", titel: "Website-ontwerp", lijn: "Rust als regel: niets opent vanzelf, bellen staat voorop." },
  { id: "bouw", nr: "07", kort: "Teksten + bouw", titel: "Teksten en bouw", lijn: "Achtendertig pagina's, waar er eerst negen waren." },
  { id: "livegang", nr: "08", kort: "Livegang", titel: "Samenwerking en livegang", lijn: "Drie gesprekken, alles afgevinkt, live op 4 december." },
] as const;

/* ── De uitdaging: de oude site (ONDERZOEK §2 en r.215-216; meting 16 sept) ── */
export const oudeSite = [
  { n: "9", t: "pagina's op de oude site" },
  { n: "0", t: "pagina's over een dienst, zoals crematie of begrafenis" },
  { n: "0", t: "diensten in het Google-bedrijfsprofiel" },
  { n: "4", t: "zoekwoorden waarop de site gevonden werd, geen enkele over een uitvaart" },
] as const;

/* ── Stap 01 · analyse vóór het akkoord (meting 16 sept) ── */
export const analysePunten = [
  "Hoe hun Google-profiel ervoor stond, gemeten vanuit verschillende punten in de stad",
  "Hoe de oude site in elkaar zat, en wat Google daarvan begreep",
  "Wat alleen zij hebben: geen van negen Haagse collega's die we bekeken noemt stervensbegeleiding",
  "Een homepageconcept met een nachtsectie en een klok die de tijd van nu laat zien",
] as const;

/* ── Stap 02 · onboarding ── */
export const onboardingStats = [
  { n: "16", label: "delen, van hun verhaal tot hun werkwijze" },
  { n: "8", label: "blokken vooraf ingevuld uit onze gesprekken" },
  { n: "27", label: "diensten zelf aangevinkt, in vier groepen" },
  { n: "5", label: "soorten aanvragen, door hen zelf gekozen" },
] as const;

/* Echte antwoorden uit het formulier en wat er op de site mee gebeurde. */
export const onboardingKoppelingen = [
  { vraag: "Welke woorden liever niet", antwoord: "“klanten, concurrenten”", landt: "Die woorden staan nergens op de site. Het zijn families en collega's" },
  { vraag: "Prijzen", antwoord: "“Wij leveren geen pakketten, wij leveren maatwerk.”", landt: "De pakketten zijn weg. De kostenpagina legt uit hoe een begroting ontstaat, zonder eigen bedragen" },
  { vraag: "Gezicht bij WhatsApp", antwoord: "“Natalie”", landt: "Een zwevende knop “Stuur Natalie een bericht”, op elke pagina" },
] as const;

/* ── Stap 03 · onderzoek (ONDERZOEK §2-§3, SITEMAP r.215) ── */
export const onderzoekStats = [
  { n: "106", label: "meetpunten in een raster van 25 bij 25 km rond Ypenburg" },
  { n: "354", label: "vragen uit Google's “Mensen vragen ook”" },
  { n: "2.118", label: "zoekzinnen verzameld en ingedeeld" },
  { n: "504", label: "bedrijven in de kaartresultaten geteld" },
] as const;

/* Rankmap 11×11 (N boven, W links, midden [5][5] = de vestiging in
   Ypenburg). Positie 1-20; 0 = niet in de top 20; -1 = zee (niet
   gemeten). Letterlijk uit seo/data/grid_summary.json, meting 5 okt
   2026; zeepunten uit grid_points.json. Volume = Google Ads, okt 2026,
   NL, voor de genoemde zoekzin. */
const Z = -1;
const leeg = (): number[][] => {
  const zee = [4, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0];
  return zee.map((n) => Array.from({ length: 11 }, (_, j) => (j < n ? Z : 0)));
};
export type Raster = { term: string; zoekzin: string; volume: number; top3: number; top20: number; tekst: string; grid: number[][] };
export const rasters: Raster[] = [
  {
    term: "uitvaartondernemer",
    zoekzin: "uitvaartondernemer den haag",
    volume: 260,
    top3: 1,
    top20: 18,
    tekst: "De hoofdterm. In de top 3 alleen op het punt van hun eigen adres. Eén meetpunt verder, op 2,5 kilometer, zakten ze naar plek 6 tot 8. Op 7,5 kilometer stonden ze bijna nergens meer in de top 20.",
    grid: [
      [Z, Z, Z, Z, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, Z, Z, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, Z, 0, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [Z, 0, 0, 0, 12, 6, 12, 16, 0, 0, 0],
      [Z, 0, 0, 0, 8, 1, 8, 13, 0, 0, 0],
      [0, 0, 0, 0, 8, 6, 7, 11, 0, 0, 0],
      [0, 0, 0, 0, 18, 14, 13, 18, 0, 0, 0],
      [0, 0, 0, 0, 0, 19, 14, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    term: "uitvaartverzorger",
    zoekzin: "uitvaartverzorger den haag",
    volume: 90,
    top3: 1,
    top20: 23,
    tekst: "Hier reikten ze iets verder: op 23 punten in de top 20. Maar in de top 3 nog steeds alleen thuis.",
    grid: [
      [Z, Z, Z, Z, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, Z, Z, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, Z, 0, 0, 0, 0, 18, 0, 0, 0],
      [Z, Z, 0, 0, 0, 20, 19, 18, 0, 0, 0],
      [Z, 0, 0, 0, 8, 5, 13, 17, 0, 0, 0],
      [Z, 0, 0, 0, 8, 1, 7, 10, 19, 0, 0],
      [0, 0, 0, 0, 9, 4, 5, 11, 0, 0, 0],
      [0, 0, 0, 0, 19, 15, 9, 14, 0, 0, 0],
      [0, 0, 0, 0, 0, 17, 9, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    term: "uitvaart",
    zoekzin: "uitvaart den haag",
    volume: 260,
    top3: 1,
    top20: 12,
    tekst: "Het woord dat de meeste mensen gewoon typen. Twaalf punten in de top 20, allemaal vlak rond Ypenburg.",
    grid: [
      [Z, Z, Z, Z, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, Z, Z, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, Z, 0, 0, 0, 0, 0, 0, 0, 0],
      [Z, Z, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [Z, 0, 0, 0, 20, 9, 16, 0, 0, 0, 0],
      [Z, 0, 0, 0, 9, 1, 8, 20, 0, 0, 0],
      [0, 0, 0, 0, 13, 10, 7, 17, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 17, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    term: "crematie",
    zoekzin: "crematie den haag",
    volume: 480,
    top3: 0,
    top20: 0,
    tekst: "Een van hun belangrijkste diensten. Op geen enkel punt in de top 20, ook niet op hun eigen adres. Op de kaart stonden hier vooral crematoria.",
    grid: leeg(),
  },
  {
    term: "stervensbegeleiding",
    zoekzin: "stervensbegeleiding",
    volume: 480,
    top3: 0,
    top20: 0,
    tekst: "Natalie's eigen dienst. Op de kaart stonden hier vooral zorgorganisaties, en Wurms op geen enkel punt.",
    grid: leeg(),
  },
];

/* Woordenboek: de woorden die mensen typen (ONDERZOEK §5 r.175-194). Volume NL. */
export const woordenWel = [
  { woord: "wat te doen bij overlijden", volume: 590, noot: "in plaats van “eerste stappen bij overlijden”, waar bijna niemand op zoekt; hun eigen woorden bleven als kop" },
  { woord: "uitvaartondernemer den haag", volume: 260, noot: "de titel van de homepage: vaker gezocht dan uitvaartverzorger (90) of begrafenisondernemer (110)" },
  { woord: "repatriëring", volume: 2400, noot: "voor families van wie iemand in het buitenland overleed, met een eigen pagina" },
  { woord: "stille crematie", volume: 1900, noot: "een eigen pagina naast crematie, want het is een andere vraag" },
] as const;

export const woordenNiet = [
  { woord: "uitvaartverzekering", volume: 12100, noot: "wie een polis zoekt, vindt die niet bij hen; wel uitleg over je vrije keuze" },
  { woord: "condoleance", volume: 9900, noot: "vooral webshops en uitleg, geen vraag naar een uitvaartondernemer" },
  { woord: "rouwkaarten", volume: 6600, noot: "webshops; rouwdrukwerk kreeg wel een eigen pagina" },
  { woord: "goedkope uitvaart", volume: 390, noot: "geen eigen pagina; de kostenpagina legt uit hoe de kosten van een uitvaart ontstaan" },
] as const;

/* ── Stap 04 · Google-profiel ↔ site (gbp/UITVOERING.md r.80-120) ── */
export const spiegel = [
  {
    categorie: "Uitvaartondernemer",
    rol: "Hoofdcategorie",
    pagina: "Uitvaartondernemer in Den Haag",
    pad: "/",
    diensten: [
      "Uitvaart regelen", "Eerste stappen na een overlijden", "Crematie", "Stille crematie", "Begrafenis",
      "Stervensbegeleiding", "Uitvaartwensen vastleggen", "Nazorg na de uitvaart", "Hulp bij de uitvaartverzekering",
      "Repatriëring", "Aangifte en documenten", "Grafmonument uitzoeken", "Rouwvervoer", "Rouwdrukwerk en rouwkaarten",
      "Rouwadvertentie", "Uitvaartkisten en manden",
    ],
  },
  {
    categorie: "Uitvaartcentrum",
    rol: "Extra categorie",
    pagina: "Opbaren in een uitvaartcentrum",
    pad: "/uitvaartcentrum",
    diensten: ["Laatste verzorging", "Opbaren in een familiekamer", "Thuisopbaring", "Uitvaartlocatie regelen", "Afscheid op een bijzondere plek"],
  },
  {
    categorie: "Service voor uitvaartceremonies",
    rol: "Extra categorie",
    pagina: "Afscheidsdienst in Den Haag",
    pad: "/service-voor-uitvaartceremonies",
    diensten: [
      "Afscheidsdienst", "Uitvaartmuziek", "Uitvaartfotograaf regelen", "Livestream uitvaart", "Koffietafel na de uitvaart",
      "Rouwbloemen", "Katholieke en christelijke uitvaart",
    ],
  },
] as const;

export const profielStats = [
  { n: "3", label: "categorieën, elk met een eigen pagina (was 1)" },
  { n: "28", label: "diensten met een beschrijving uit de sitetekst (was 0)" },
  { n: "6", label: "producten met tekst en beeld (was 0)" },
  { n: "19", label: "plaatsen in het werkgebied (was 10)" },
] as const;

/* ── Stap 05 · het merk (brandbook Voulgaris p.7; site: basis.css) ── */
export const merkKleuren = [
  { naam: "Dusty pink", hex: "#CB96A0", herkomst: "Uit hun brandbook", licht: false },
  { naam: "Light brown", hex: "#AB988A", herkomst: "Uit hun brandbook", licht: false },
  { naam: "Basic beige", hex: "#EEE6E2", herkomst: "Uit hun brandbook", licht: true },
  { naam: "Crème", hex: "#FDFAF8", herkomst: "Uit het concept: de grond van de site", licht: true },
  { naam: "Nachtbruin", hex: "#3E2F28", herkomst: "Uit het concept: de nacht onderaan elke pagina", licht: false },
] as const;

/* ── Stap 06 · ontwerp: onderdelen die alleen bij Wurms passen (live, 5 dec) ── */
export const eigenElementen = [
  { kop: "De nacht onderaan elke pagina", tekst: "Een sterrenhemel met de maan in de stand van vannacht, berekend in je browser. Een vlinder vliegt mee op de vluchtlijn. Daaronder drie wegen: bellen, appen of rustig een gesprek plannen.", src: `${IMG}/site-nacht.jpg`, alt: "De nachtsectie van Wurms Uitvaartzorg: sterren, een maansikkel en de kop Wij nemen op, ook midden in de nacht" },
  { kop: "Het is nu…", tekst: "In het vak “Dag en nacht bereikbaar” loopt een klok met de tijd van dit moment. Toen wij deze schermafbeelding maakten, stond er: het is nu 06:44. Bellen kan, ook dan.", src: `${IMG}/site-klok.jpg`, alt: "De contactpagina met de klok Het is nu 06:44, Dag en nacht bereikbaar" },
  { kop: "De begraafplaatsen op een kaart", tekst: "Ypenburg in het midden, en een speld voor elke begraafplaats, elk crematorium en elke aula uit de tekst. Lees je een alinea, dan lichten de plekken op waar die over gaat.", src: `${IMG}/site-kaart.jpg`, alt: "Een getekende kaart van Den Haag en omgeving met de begraafplaatsen, naast de tekst over begraven" },
  { kop: "De dienst als programmablad", tekst: "Hoe een afscheidsdienst verloopt, staat er als het blaadje dat gasten bij de deur krijgen: van binnenkomen tot de koffie.", src: `${IMG}/site-draaiboek.jpg`, alt: "Het verloop van een afscheidsdienst als programmablad, met de vlinder bovenaan" },
  { kop: "Een checklist zonder haast", tekst: "Wie een uitvaart regelt, vinkt hier de keuzes af die de eerste dagen op je afkomen. Er wordt niets bewaard.", src: `${IMG}/site-checklist.jpg`, alt: "De checklist Waar denkt u aan bij het regelen van een uitvaart, met keuzes om af te vinken" },
  { kop: "Ook de foutpagina neemt op", tekst: "Een pagina die niet meer bestaat, krijgt de vlinder, het nummer en drie wegen terug. Ook hier: bel dag en nacht.", src: `${IMG}/site-404.jpg`, alt: "De foutpagina Deze pagina bestaat niet (meer) met de opnieuw getekende vlinder" },
] as const;

/* ── Stap 07 · teksten en bouw (Lighthouse: mediaanrun op prestatiescore, docs/bronnen/lighthouse-wurms-2026-12-05-*.json) ── */
export const lighthouse = {
  gemeten: "5 december 2026",
  desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100, lcp: "0,7 s", cls: "0", tbt: "0 ms" },
  mobiel: { performance: 99, accessibility: 100, bestPractices: 100, seo: 100, lcp: "1,4 s", cls: "0", tbt: "20 ms" },
} as const;

export const pijlers = [
  {
    kop: "Teksten die rust geven",
    punten: [
      "In hun eigen woorden: families en collega's",
      "Geen pakketten en geen eigen bedragen, wel uitleg over hoe een begroting ontstaat",
      "Zinnen die op meerdere pagina's terugkwamen: van 67 naar 5",
    ],
  },
  {
    kop: "Gebouwd om gevonden te worden",
    punten: [
      "Elke dienst een eigen pagina, met één onderwerp en één zoekterm",
      "Vragen uit Google's “Mensen vragen ook”, beantwoord op de pagina waar ze horen",
      "Links tussen categorie en dienst, zoals in het Google-profiel",
      "Gestructureerde data die Google vertelt wie Wurms is en wat ze doen",
    ],
  },
  {
    kop: "Licht en snel",
    punten: [
      "Statische pagina's, direct vanaf een wereldwijd netwerk",
      "Elke pagina getest op acht schermbreedtes, zonder één melding",
      "Elk adres van de oude site stuurt door naar een nieuwe pagina",
    ],
  },
] as const;

/* ── Stap 08 · tijdlijn (CASE-FEITEN §4; 29 nov bewust weggelaten) ──
   `zelf` = momenten waarop Natalie of Marcel iets deed. */
export const tijdlijn = [
  { d: "15 sep", kop: "Eerste gesprek", tekst: "Marcel mailde, en belde terug. Een eerste kennismaking aan de telefoon.", zelf: true },
  { d: "17 sep", kop: "Analyse besproken", tekst: "De analyse en het concept samen besproken.", zelf: true },
  { d: "1 okt", kop: "Akkoord", tekst: "Natalie en Marcel gaan door.", zelf: true },
  { d: "2 okt", kop: "Formulier ingevuld", tekst: "Alle 16 delen, samen ingevuld.", zelf: true },
  { d: "5-7 okt", kop: "SEO-onderzoek", tekst: "Het raster van 106 punten, zoekvolumes, en een steekproef in een schone browser.", zelf: false },
  { d: "13-14 okt", kop: "Paginaplan", tekst: "De vragen van families uit Google erbij. Het plan staat: 38 pagina's.", zelf: false },
  { d: "16 okt", kop: "Alle teksten", tekst: "De 38 teksten geschreven en gecontroleerd.", zelf: false },
  { d: "17 okt", kop: "Homepage", tekst: "De eerste pagina gebouwd, op het plan en in hun merk.", zelf: false },
  { d: "20 okt", kop: "Eerste check", tekst: "Samen door de homepage, met Natalie ernaast.", zelf: true },
  { d: "25 okt", kop: "Binnenpagina's", tekst: "Tot 1 november alle pagina's gebouwd, daarna een sitebrede controle.", zelf: false },
  { d: "5 nov", kop: "Google-profiel klaar", tekst: "Categorieën, diensten, producten en omschrijving staan klaar.", zelf: false },
  { d: "12 nov", kop: "Tweede check", tekst: "De hele site samen doorgelopen.", zelf: true },
  { d: "17-22 nov", kop: "Alles afgevinkt", tekst: "Op een besloten testversie vinkt Natalie alle 38 pagina's af en plaatst elf opmerkingen.", zelf: true },
  { d: "24 nov", kop: "Feedback verwerkt", tekst: "Marcel laat weten dat alles gecheckt is.", zelf: true },
  { d: "26 nov", kop: "De nacht", tekst: "De nachtsectie krijgt diepte: de maan van vannacht en een vlinder die meevliegt.", zelf: false },
  { d: "4 dec", kop: "Live", tekst: "Presentatie, akkoord van Marcel, en dezelfde dag live. Het Google-profiel gaat mee.", zelf: true },
  { d: "5 dec", kop: "Bij Google aangemeld", tekst: "De nieuwe pagina's aangeboden om te indexeren.", zelf: false },
] as const;

export const samenwerkingStats = [
  { n: "3", label: "gesprekken om de site samen door te lopen" },
  { n: "38", label: "pagina's door Natalie afgevinkt" },
  { n: "11", label: "opmerkingen op de testversie" },
  { n: "9", label: "weken van akkoord tot livegang" },
] as const;
