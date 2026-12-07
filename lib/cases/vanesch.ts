/* ============================================================
   CASE · R. VAN ESCH GEVELRESTAURATIE - de enige bron voor deze pagina.

   Elk getal en elke datum is terug te voeren op iets dat bestaat
   (paden in de vault: klanten/van-esch-gevelrestauratie/):
   - fact-lock en afspraken: PROJECT.md §1-§6
   - verloop met data: status.md, calls/*.md, geheugen van-esch
   - onboarding: onboarding/secties.py (19 delen, 00-18) en
     onboarding/inzending/2026-10-03-submission.json (31 antwoorden
     vooraf ingevuld als ".bekend", Rudy bevestigde of vulde aan)
   - SEO: seo/ONDERZOEK.md §1-§8 (rankmap §3, woordenboek §5,
     huidige site §7); volumes = Google Ads, okt 2026
   - Google-profiel: gbp/UITVOERING.md, status.md 6 en 14 nov
   - merkboek: merk/merkboek-vanesch.json + merkboek.py (v1.0, 28 p.)
   - feedback: feedback/FEEDBACK-ronde1.md (62 opmerkingen, 58 verwerkt)
   - livegang: LIVEGANG-CLOUDFLARE.md, "LIVE 18 nov 2026"
   - snelheid: Lighthouse 13.6 op de live homepage, 24 nov 2026
   Niet op deze pagina (vertrouwelijk of fact-lock §4): prijzen,
   bezwaren uit de gesprekken, de oude provider, telefoonnummers,
   concurrentnamen, certificaten, rankings ná de livegang (nog niet
   gemeten), groeibeloftes.
   ============================================================ */

export const IMG = "/images/cases/vanesch";

export const caseVanEsch = {
  slug: "van-esch-gevelrestauratie",
  client: "R. van Esch Gevelrestauratie",
  kortNaam: "Van Esch Gevelrestauratie",
  contact: "Rudy van Esch",
  url: "vaneschgevelrestauratie.nl",
  published: "2026-11-24",
  updated: "2026-12-07",   // video van Rudy toegevoegd
  metaTitle: "Case Van Esch Gevelrestauratie: website, merk en SEO",
  metaDescription:
    "Onderzoek, merkboek, Google-profiel en een website van 20 pagina's voor gevelrestaurateur Rudy van Esch uit Liempde. Het hele traject, stap voor stap.",
  metaDescriptionMetVideo:
    "Onderzoek, merkboek, Google-profiel en een website van 20 pagina's voor gevelrestaurateur Rudy van Esch uit Liempde. Met Rudy zelf aan het woord op video.",
  h1: "R. van Esch Gevelrestauratie: een website voor onzichtbaar vakwerk",
} as const;

export const kort = [
  { k: "Klant", v: "R. van Esch Gevelrestauratie" },
  { k: "Eigenaar", v: "Rudy van Esch" },
  { k: "Vanuit", v: "Liempde, Noord-Brabant" },
  { k: "Vak", v: "Restauratie van oude en monumentale gevels" },
  { k: "Eigen bedrijf", v: "Sinds 2005" },
  { k: "Live", v: "18 november 2026" },
] as const;

export const opleveringen = [
  "Analyse + homepageconcept",
  "Onboarding",
  "SEO-onderzoek",
  "Google-bedrijfsprofiel",
  "Merkboek (28 pagina's)",
  "Website-ontwerp",
  "Teksten voor 20 pagina's",
  "Development en hosting",
  "Overstap en livegang",
] as const;

/* De acht stappen - ook de ankers voor de voortgangsrail. */
export const fases = [
  { id: "analyse", nr: "01", kort: "Analyse", titel: "Analyse vooraf", lijn: "Eerst laten zien wat er beter kan, nog vóór het akkoord." },
  { id: "onboarding", nr: "02", kort: "Onboarding", titel: "Onboarding", lijn: "Eén formulier in 19 delen, al half ingevuld met wat we wisten." },
  { id: "onderzoek", nr: "03", kort: "Onderzoek", titel: "SEO-onderzoek", lijn: "Waar staat Rudy in Google, en waar juist niet?" },
  { id: "profiel", nr: "04", kort: "Google-profiel", titel: "Google-profiel en site", lijn: "Drie categorieën, drie pagina's: profiel en site spiegelen." },
  { id: "merkboek", nr: "05", kort: "Merkboek", titel: "Het merkboek", lijn: "Het logo uit 2016 ontleed, gemeten en vastgelegd." },
  { id: "ontwerp", nr: "06", kort: "Ontwerp", titel: "Website-ontwerp", lijn: "Zijn foto's doen het werk, de rest maakt ruimte." },
  { id: "bouw", nr: "07", kort: "Teksten + bouw", titel: "Teksten en bouw", lijn: "Twintig pagina's, snel en gebouwd om gevonden te worden." },
  { id: "livegang", nr: "08", kort: "Livegang", titel: "Samenwerking en livegang", lijn: "Twee calls, een testversie, live op 18 november." },
] as const;

/* ── Wie: de skyline uit het logo bestaat echt (merkboek spread 01) ──
   Regio's in logo-punten (x0-x1), gemeten op de vectorvlakken. */
export const skyline = [
  { id: "toren", label: "De toren", x0: 35.4, x1: 64.6, foto: `${IMG}/foto-duiventoren.jpg`, alt: "De duiventoren bij het Groot Duijfhuis in Liempde, na het voegwerk", project: "Duiventoren, Groot Duijfhuis", plaats: "Liempde", jaar: "2021" },
  { id: "molen", label: "De molen", x0: 64.6, x1: 97.4, foto: `${IMG}/foto-molen-korenaar.jpg`, alt: "Molen De Korenaar in Oirschot", project: "Molen De Korenaar", plaats: "Oirschot", jaar: "2023" },
  { id: "kerk", label: "De kerktoren", x0: 124.6, x1: 140.4, foto: `${IMG}/foto-sintjan-toren.jpg`, alt: "Een toren van de Sint-Jan in Den Bosch, vanaf de steiger gefotografeerd", project: "Sint-Jan, vanaf de steiger", plaats: "Den Bosch", jaar: "2005-2006" },
  { id: "gevel", label: "De gevel", x0: 140.4, x1: 183.6, foto: `${IMG}/foto-oirschot-1674.jpg`, alt: "Een gevel uit 1674 in Oirschot", project: "Gevel uit 1674", plaats: "Oirschot", jaar: "2026" },
] as const;

/* ── De uitdaging: de oude site (ONDERZOEK §7, analyse 23 sept) ── */
export const oudeSite = [
  { n: "52", t: "pagina's in de sitemap, waarvan Google er ongeveer 10 liet zien" },
  { n: "28", t: "pagina's met minder dan 150 woorden" },
  { n: "4", t: "losse pagina's die allemaal over knipvoeg gingen" },
  { n: "0", t: "diensten in het Google-bedrijfsprofiel" },
] as const;

/* ── Stap 01 · analyse vóór het akkoord ── */
export const analysePunten = [
  "Hoe zijn Google-profiel ervoor stond, met zijn eigen reviews erbij",
  "Hoe de oude site in elkaar zat: tientallen dunne pagina's en titels vol zoekwoorden",
  "Een homepageconcept in zijn eigen logo en kleuren, met zijn echte projecten",
] as const;

/* ── Stap 02 · onboarding ── */
export const onboardingStats = [
  { n: "19", label: "delen, van zijn verhaal tot zijn werkwijze" },
  { n: "31", label: "antwoorden vooraf ingevuld uit onze gesprekken" },
  { n: "16+", label: "projectmappen met foto's in een gedeelde map" },
  { n: "4", label: "diensten op volgorde van belang, door Rudy zelf gekozen" },
] as const;

/* Echte antwoorden uit het formulier en wat er op de site mee gebeurde. */
export const onboardingKoppelingen = [
  { vraag: "Toon", antwoord: "“Mijn foto's moeten het meeste werk doen.”", landt: "Grote eigen projectfoto's op elke pagina, tekst in korte blokken eromheen" },
  { vraag: "Wat liever niet", antwoord: "Alles van na de Tweede Wereldoorlog, behalve scheurherstel.", landt: "De teksten richten zich op gevels van vóór 1940; scheurherstel staat open voor elk bouwjaar" },
  { vraag: "Nooit", antwoord: "“Ik wil niet gevonden worden als voegbedrijf.”", landt: "Dat woord staat nergens op de site of in het profiel, ook al wordt er veel op gezocht" },
  { vraag: "Doel", antwoord: "“Onzichtbaar restaureren, dat is eigenlijk altijd mijn doel.”", landt: "De slogan in het merkboek en de grote kop van de homepage" },
] as const;

/* ── Stap 03 · onderzoek (ONDERZOEK §1-§3, §5) ── */
export const onderzoekStats = [
  { n: "49", label: "meetpunten in een raster van 30 bij 30 km rond Liempde" },
  { n: "661", label: "zoektermen met een maandvolume" },
  { n: "189", label: "bedrijven in de kaartresultaten vergeleken" },
  { n: "700", label: "opvragingen van zoek- en kaartdata" },
] as const;

/* Rankmap 7×7 (N boven, W links, midden = Rudy's vestiging). Positie
   1-20; 15 = "ergens op 10-20" (het rapport noteert die als +);
   0 = niet in de top 20. Letterlijk uit ONDERZOEK §3. */
const P = 15;
export type Raster = { term: string; volume: number; top3: string; tekst: string; grid: number[][] };
export const rasters: Raster[] = [
  {
    term: "gevelrestauratie",
    volume: 210,
    top3: "34,7%",
    tekst: "Op gevelrestauratie stond Rudy in de meting van oktober op 17 van de 49 punten in de top 3, en op elk punt in de top 20. De nummer twee kwam op 18,4%.",
    grid: [
      [P, P, P, P, P, P, 8],
      [P, 9, P, 6, 3, 6, 9],
      [7, 5, 4, 2, 2, 4, 8],
      [5, 3, 1, 1, 1, 3, 8],
      [8, 2, 1, 1, 1, 1, 7],
      [P, 3, 3, 1, 4, 4, 7],
      [5, 3, 4, 5, 6, 7, P],
    ],
  },
  {
    term: "voegwerk",
    volume: 590,
    top3: "6,1%",
    tekst: "Op voegwerk alleen in de top 3 vlak rond Liempde zelf. Verder weg zakte hij snel, en op bijna de helft van de punten stond hij niet in de top 20.",
    grid: [
      [0, 0, 0, 0, 0, 0, 0],
      [0, P, P, P, P, 0, 0],
      [0, P, 6, 6, 9, P, 0],
      [0, 9, 4, 1, 2, P, 0],
      [0, 9, 4, 2, 6, P, 0],
      [0, P, 9, P, P, 0, 0],
      [0, P, P, P, 0, 0, 0],
    ],
  },
  {
    term: "scheurherstel",
    volume: 260,
    top3: "0%",
    tekst: "Zijn best betaalde werk. Op geen enkel punt in de top 20, ook niet in zijn eigen dorp.",
    grid: Array.from({ length: 7 }, () => Array(7).fill(0)),
  },
  {
    term: "knipvoeg",
    volume: 1300,
    top3: "0%",
    tekst: "De term met het meeste volume. Ook hier nergens, terwijl zijn oude site er vier pagina's over had.",
    grid: Array.from({ length: 7 }, () => Array(7).fill(0)),
  },
];

/* Woordenboek: de woorden die mensen typen (ONDERZOEK §5). */
export const woordenWel = [
  { woord: "baksteen repareren", volume: 480, noot: "in plaats van “steenreparatie” (50): het vakwoord dat bijna niemand typt" },
  { woord: "knipvoeg en snijvoeg", volume: 1890, noot: "1.300 + 590 per maand, samen op één pagina: Google toont bij allebei dezelfde vakbedrijven" },
  { woord: "langgevelboerderij", volume: 320, noot: "een echt Brabants woord, en veel van zijn projecten zijn boerderijen" },
  { woord: "gevel repareren", volume: 320, noot: "de brede term voor herstel, met een eigen pagina" },
] as const;

export const woordenNiet = [
  { woord: "voegbedrijf", volume: 1000, noot: "trekt nieuwbouw, precies de aanvragen die Rudy afwijst" },
  { woord: "gevelrenovatie", volume: 5400, noot: "alleen als uitleg: restauratie of renovatie?" },
  { woord: "gevelreiniging", volume: 2400, noot: "werk dat hij niet doet" },
  { woord: "gevel impregneren", volume: 1600, noot: "werk dat hij niet doet" },
] as const;

/* ── Stap 04 · Google-profiel ↔ site (ONDERZOEK §8, SITEMAP, GBP) ── */
export const spiegel = [
  {
    categorie: "Restauratie van gebouwen",
    rol: "Hoofdcategorie",
    pagina: "Homepage",
    pad: "/",
    diensten: ["Patineren en bijkleuren", "Monument restaureren", "Onderhoud van monumenten", "Langgevelboerderij restaureren"],
  },
  {
    categorie: "Metselaar",
    rol: "Extra categorie",
    pagina: "Voegwerk",
    pad: "/metselaar",
    diensten: ["Knipvoeg en snijvoeg", "Voegwerk herstellen", "Voegwerk vervangen", "Doorgestreken voegwerk", "Cementvoegen verwijderen"],
  },
  {
    categorie: "Bouwbedrijf",
    rol: "Extra categorie",
    pagina: "Gevel repareren",
    pad: "/bouwbedrijf",
    diensten: ["Scheurherstel", "Baksteen repareren"],
  },
] as const;

export const profielStats = [
  { n: "3", label: "categorieën, elk met een eigen pagina" },
  { n: "20", label: "diensten met een beschrijving uit de sitetekst" },
  { n: "14", label: "producten met tekst en beeld" },
  { n: "32", label: "eigen foto's, met herkomst per foto" },
  { n: "20", label: "plaatsen in het werkgebied" },
] as const;

/* ── Stap 05 · merkboek (merkboek-vanesch.json "ontleding") ──
   doel = punt in logo-coördinaten; viewBox logo 33.46 127.47 533.07 145.06 */
export const LOGO_VIEWBOX = { x: 33.46, y: 127.47, w: 533.07, h: 145.06 } as const;
export const ontleding = [
  { nr: "01", naam: "De toren", doel: [50, 151], tekst: "Een ronde kasteeltoren met vijf kantelen, bijna drie keer zo hoog als breed. Hij wordt de kantelenrand op de site." },
  { nr: "02", naam: "De molen", doel: [85, 170], tekst: "Twee schuine wieken, onder ongeveer 45 en 130 graden. Daaruit komt het kruis." },
  { nr: "03", naam: "De gevels", doel: [114, 168], tekst: "Puntgevels van 55 tot 65 graden en trapgevels. De gevel is wat Rudy herstelt, dus de horizon loopt door de hele site." },
  { nr: "04", naam: "De kerktoren", doel: [133, 135], tekst: "Het hoogste punt van het logo: een toren in vier geledingen met lantaarn en naald." },
  { nr: "05", naam: "De grondlijn", doel: [180, 226], tekst: "De stad staat op de basislijn van de naam: 226,2 tegen 225,4 punten. Dat werd de regel van het merk: alles staat op één lijn." },
  { nr: "06", naam: "De balk", doel: [564, 252], tekst: "Navy, 39,6 punten hoog: bijna de kapitaalhoogte van de naam. Rechts precies gelijk met de H. De balk wordt het label boven elke kop." },
  { nr: "07", naam: "Het schild", doel: [61.5, 266], tekst: "Het blauw-witte schild van beschermd erfgoed. De ruit staat op precies 45 graden. Op de site staat het bij de kop en als opsommingsteken." },
] as const;

export const merkKleuren = [
  { naam: "Monumentrood", hex: "#EF4036", herkomst: "Uit het logobestand", licht: false },
  { naam: "Gevelnavy", hex: "#262261", herkomst: "Uit het logobestand", licht: false },
  { naam: "Schildgrijs", hex: "#D1D3D4", herkomst: "Uit het logobestand", licht: true },
  { naam: "Baksteen", hex: "#886259", herkomst: "Gemeten op foto's van zijn eigen muren", licht: false },
  { naam: "Kalkvoeg", hex: "#C6BEB5", herkomst: "Gemeten op dezelfde foto's", licht: true },
  { naam: "Kalkwit", hex: "#F6F3EE", herkomst: "Lichter gemaakt uit de kalkvoeg", licht: true },
] as const;

export const merkPaginas = [
  { src: `${IMG}/merkboek-01.jpg`, alt: "Omslag van het merkboek van R. van Esch Gevelrestauratie met het logo en een boerderij met steiger", caption: "De omslag" },
  { src: `${IMG}/merkboek-05.jpg`, alt: "Merkboekpagina: elk gebouwtype uit het logo is ook een klus van Rudy, met vier projectfoto's", caption: "De skyline bestaat echt" },
  { src: `${IMG}/merkboek-07.jpg`, alt: "Merkboekpagina met het logo, ontleed in zeven genummerde vormen", caption: "Het logo, ontleed" },
  { src: `${IMG}/merkboek-12.jpg`, alt: "Merkboekpagina met negen kleuren, uit het logo en uit de muur", caption: "Kleur" },
  { src: `${IMG}/merkboek-15.jpg`, alt: "Merkboekpagina over de letters: Cormorant Garamond, Cinzel en Source Sans 3", caption: "Letter" },
  { src: `${IMG}/merkboek-17.jpg`, alt: "Merkboekpagina met zeven vormen uit het logo, elk met een vaste plek", caption: "Zeven vormen" },
  { src: `${IMG}/merkboek-20.jpg`, alt: "Merkboekpagina over beeld: eigen projectfoto's van dichtbij en van ver", caption: "Beeld" },
  { src: `${IMG}/merkboek-23.jpg`, alt: "Merkboekpagina met de vijf waarden die Rudy koos", caption: "Vijf waarden" },
] as const;

/* ── Stap 06 · ontwerp: elementen die alleen bij Rudy passen ── */
export const eigenElementen = [
  { kop: "De voor/na-schuif", tekst: "Op de scheurherstelpagina schuif je zelf tussen de scheur en het herstel. Het bewijs bij “nagenoeg onzichtbaar”, met zijn eigen foto's.", src: `${IMG}/site-voorna.jpg`, alt: "De voor/na-schuif op de scheurherstelpagina: links de gevel met scheur, rechts na het herstel" },
  { kop: "De kaart van zijn werk", tekst: "Op de projectenpagina staat elk project als stip op een kaart, van Liempde tot de Domkerk. Tik op een stip en je ziet wat hij daar deed. Een klant ziet zo of Rudy al eens in de buurt werkte.", src: `${IMG}/site-kaart.jpg`, alt: "De kaart op de projectenpagina met een stip voor elke plaats waar Rudy een project deed" },
  { kop: "Projecten als bewijs", tekst: "Van de Domkerk tot een langgevelboerderij: projecten met foto's, plaats, jaar en de techniek. Grote klussen als bewijs van wat hij kan.", src: `${IMG}/site-projecten.jpg`, alt: "De projectenpagina met de Sint-Jan in Den Bosch" },
  { kop: "Hier ontbreekt een steen", tekst: "Zelfs de foutpagina praat zijn taal: een muur met één lege plek. Wie via een oude link binnenkomt, vindt direct de weg terug.", src: `${IMG}/site-404.jpg`, alt: "De foutpagina 'Hier ontbreekt een steen' met een getekende muur" },
] as const;

/* ── Stap 07 · teksten en bouw ── */
export const lighthouse = {
  gemeten: "24 november 2026",
  desktop: { performance: 99, accessibility: 97, bestPractices: 100, seo: 100, lcp: "0,9 s", cls: "0", tbt: "0 ms" },
  mobiel: { performance: 92, accessibility: 97, bestPractices: 100, seo: 100, lcp: "2,9 s", cls: "0,01", tbt: "200 ms" },
} as const;

export const pijlers = [
  {
    kop: "Teksten die het vak uitleggen",
    punten: [
      "Elke pagina in zijn stem: “ik”, en de lezer met “u”",
      "Echte vragen van huiseigenaren als kop, het antwoord eerst",
      "Zijn eigen kennis erin: kalkmortel per pand, de restauratieladder",
      "Elke pagina door een aparte controleronde, met fouten die we er bewust in stopten om te testen of de controle ze vond",
    ],
  },
  {
    kop: "Gebouwd om gevonden te worden",
    punten: [
      "Twintig pagina's, elk met één onderwerp en één zoekterm",
      "Links alleen omhoog en omlaag in de boom, zoals het profiel",
      "Gestructureerde data die Google vertelt wie Rudy is en wat hij doet",
      "Elk adres uit de oude sitemap stuurt door naar een nieuwe pagina",
    ],
  },
  {
    kop: "Licht en snel",
    punten: [
      "Statische pagina's, direct vanaf een wereldwijd netwerk",
      "Foto's per schermformaat, in moderne formaten",
      "Video pas laden na een klik",
      "Een aanvraagformulier dat ook foto's van de gevel meeneemt",
    ],
  },
] as const;

/* ── Stap 08 · tijdlijn (status.md, calls, LIVEGANG) ──
   Elke steen is een moment. `rudy` = momenten waarop Rudy iets deed. */
export const tijdlijn = [
  { d: "15 sep", kop: "Eerste gesprek", tekst: "Een kennismaking aan de telefoon. Rudy vertelt over zijn vak en zijn site.", rudy: true },
  { d: "23 sep", kop: "Analyse besproken", tekst: "We lopen samen door de analyse en het homepageconcept: wat er nu is en wat het kan worden.", rudy: true },
  { d: "29 sep", kop: "Akkoord", tekst: "Rudy gaat door. Dezelfde dag staan het formulier en de gedeelde map klaar.", rudy: true },
  { d: "3 okt", kop: "Formulier ingevuld", tekst: "Alle 19 delen, plus ruim zestien projectmappen met foto's.", rudy: true },
  { d: "4 okt", kop: "SEO-onderzoek", tekst: "Rankmap, zoekvolumes, concurrenten en de oude site. Daarna twee onafhankelijke controles.", rudy: false },
  { d: "7 okt", kop: "Merkboek", tekst: "Het logo ontleed en de huisstijl op papier, nog vóór de eerste pagina.", rudy: false },
  { d: "10 okt", kop: "Homepage", tekst: "De eerste pagina gebouwd, op het merkboek en het paginaplan.", rudy: false },
  { d: "12 okt", kop: "Twintig pagina's", tekst: "Alle pagina's staan, elk beoordeeld met een vaste scorekaart.", rudy: false },
  { d: "15 okt", kop: "Teksten opnieuw", tekst: "Alle teksten herschreven: meer vertellen, minder opsommen.", rudy: false },
  { d: "20 okt", kop: "Eerste check", tekst: "In een call lopen we samen door de eerste pagina's. Rudy geeft zijn eerste reacties.", rudy: true },
  { d: "31 okt", kop: "Testversie", tekst: "Een besloten testversie met een knop om op elke plek een opmerking te zetten.", rudy: false },
  { d: "4 nov", kop: "Presentatie", tekst: "De hele site samen doorgelopen. Het merkboek is definitief.", rudy: true },
  { d: "6 nov", kop: "Google-profiel", tekst: "Categorieën, diensten, foto's en omschrijving staan in het profiel.", rudy: false },
  { d: "7 nov", kop: "Feedback klaar", tekst: "Rudy vinkt alle 20 pagina's af en plaatst zijn opmerkingen.", rudy: true },
  { d: "14 nov", kop: "Alles verwerkt", tekst: "58 opmerkingen verwerkt. Het profiel is compleet met producten en werkgebied.", rudy: false },
  { d: "18 nov", kop: "Live", tekst: "De nieuwe site staat live. Zijn e-mail en domein bleven waar ze waren.", rudy: true },
] as const;

export const samenwerkingStats = [
  { n: "2", label: "gesprekken met Rudy om de site samen door te lopen" },
  { n: "58", label: "opmerkingen van Rudy verwerkt op de testversie" },
  { n: "20", label: "pagina's door Rudy afgevinkt voor de livegang" },
  { n: "7", label: "weken van akkoord tot livegang" },
] as const;

/* ── Rudy aan het woord ──
   Leeg tot ze er echt zijn. Geen verzonnen citaat, geen nepspeler,
   niets in de reviewdata of het schema. Vul in zodra ze binnen zijn:
   - review: de letterlijke Google-review van Rudy (en zet hem ook in
     lib/site.ts → reviews, dan pakt GoogleReview hem op)
   - video: YouTube-id + echte uploaddatum (voor caseSchema)

   Video (7 dec 2026): de 16:9-testimonial (3:06,6; YouTube toont 3:06), door Luca goedgekeurd
   op 7 dec; toestemming van Rudy bevestigd door Luca (7 dec). Titel = YouTube-titel. Bron: brandlift-reels,
   public/vanesch/ruw.json. Hoofdstukken = die van de YouTube-beschrijving
   (out/vanesch-youtube/YOUTUBE.txt); de tekst per hoofdstuk is woord voor
   woord de ondertiteling van de video, per fragment, zonder ingrepen. */
const YOUTUBE_ID = "hvwl-xztc2w";          // https://youtu.be/hvwl-xztc2w (kanaal @brandliftnl)
const YOUTUBE_UPLOAD = "2026-12-07";      // publicatiedatum op YouTube, JJJJ-MM-DD

export const videoHoofdstukken = [
  { t: 0, naam: "Voorproef", tekst: "Ik vind het sowieso lastig om dingen uit handen te geven. Maar ik vond het heel erg meevallen, moet ik zeggen. Ik denk dat Brandlift vooral heel goed kijkt naar wat de klant wil. Ik zou niet zo graag een concurrent bij jou aanbevelen." },
  { t: 21, naam: "Wie is Rudy van Esch", tekst: "Ik ben Rudy van Esch, ik ben gevelrestaurateur en ik woon in Liempde, Noord-Brabant. Ik probeer mijn werk eigenlijk altijd zo uit te voeren dat mijn werk onzichtbaar is. Dus kleine herstellingen onzichtbaar restaureren." },
  { t: 37, naam: "Waarom een nieuwe website", tekst: "Tegenwoordig heb je brede beeldschermen. Mijn website was voornamelijk smal. En aan de zijkant opgevuld met de foto. En alleen in het midden kun je dan je tekst en je foto's kwijt." },
  { t: 52, naam: "Waarom Brandlift", tekst: "En jouw verhaal sprak me wel aan. Ook met de vindbaarheid beter maken, goed bedrijfsprofiel, al die zaken." },
  { t: 62, naam: "Het traject", tekst: "Ik vind het sowieso lastig om dingen uit handen te geven. Dus ik vind het ook niet erg om dingen zelf te doen. Maar ik vond het heel erg meevallen, moet ik zeggen. Dus ik heb het gewoon op me af laten komen. En dat was gewoon goed bevallen." },
  { t: 76, naam: "Feedback geven op de testversie", tekst: "Het feedback geven was eigenlijk heel makkelijk. Je krijgt gewoon je website te zien. En je kunt op elk gewenst vlak feedback geven. Dus op een foto, op een stukje tekst. Bij de eerste versie van de website had ik al gelijk van, nou ja, dit ziet er wel gewoon goed uit. Ik vind de tijdslijn die erop staat, die vind ik wel erg mooi." },
  { t: 100, naam: "Google-profiel en NFC-kaartje", tekst: "Leuke toevoeging nog is het NFC-kaartje die ik eigenlijk meteen erbij heb gekregen. Dus na oplevering van een werk, het NFC-kaartje tegen de telefoon van de klant te houden. En zo komen ze gelijk op de reviewscherm." },
  { t: 117, naam: "Offerte aanvragen, WhatsApp en zelf aanpassen", tekst: "Dus meteen een offerte aanvragen met knoppen om bij de juiste werkzaamheden te komen. En zo krijg ik al meteen een goed beeld van wat de mensen willen. Ik heb nu dus ook een WhatsApp-knop op de website staan. Dus mensen die kunnen gelijk op de WhatsApp-knop klikken en mijn bericht sturen. Ik vind het wel fijn dat ik zelf ook aanpassingen kan doen. En volgens mij werkt het vrij makkelijk. Ik moet het nog eventjes gaan bekijken natuurlijk." },
  { t: 148, naam: "Zou hij Brandlift aanraden?", tekst: "Ik denk dat Brandlift vooral heel goed kijkt naar wat de klant wil. Wat hij wil bereiken. En hoe daar te komen. Dus ook goed luisteren naar wat ik dan wil. Ik zou niet zo graag een concurrent bij jou aanbevelen. Op het moment als er mensen een website willen laten bouwen of vernieuwen, dan zal ik jou zeker aanbevelen." },
  { t: 176, naam: "Tot slot", tekst: "Ik neem aan dat ik nu voor de komende tien jaar wel weer gebakken zit, zeg maar." },
] as const;

export const rudy: {
  review: { naam: string; datum: string } | null;
  video: {
    youtubeId: string;
    titel: string;
    beschrijving: string;
    duur: string;        // ISO 8601
    duurLabel: string;   // zoals op het scherm
    seconden: number;
    uploadDate: string;
    poster: string;
  } | null;
} = {
  /* geplaatst op Google op 26 nov 2026; de tekst staat in lib/site.ts */
  review: { naam: "Rudy van Esch", datum: "26 november 2026" },
  video: YOUTUBE_ID && YOUTUBE_UPLOAD
    ? {
        youtubeId: YOUTUBE_ID,
        titel: "Liever geen concurrent aanbevelen - Rudy, R. van Esch Gevelrestauratie | Brandlift",
        beschrijving:
          "Rudy van Esch restaureert gevels van monumentale panden, vanuit Liempde. Hij vertelt hoe het traject met Brandlift voor hem ging: van zijn oude, smalle website naar een nieuwe site, feedback geven op de testversie, zijn Google-bedrijfsprofiel en het NFC-kaartje voor reviews, en het offerteformulier met knoppen en WhatsApp.",
        duur: "PT3M6S",
        duurLabel: "3:06",
        seconden: 186,
        uploadDate: YOUTUBE_UPLOAD,
        poster: `${IMG}/rudy-van-esch-video.jpg`,
      }
    : null,
};
