/* ============================================================
   PROJECTENSHOWCASE · de data van de sectie hoog op de homepage.

   Alleen echte klanten met een site die live staat. Elke schermopname
   is van de live site zelf, vastgelegd op 10 dec 2026 (desktop 1440
   breed, mobiel 390 breed op dubbele dichtheid). In de desktopopnames
   van Eykelenboom en De Reizende Kwast is het reviewblok eruit
   geknipt, en Giorgi stopt voor de testimonials: geen namen van
   reviewers op onze site.

   Regels voor wie hier iets toevoegt:
   - `regel` zegt wat er op de site te zien is. Geen klantresultaten,
     geen cijfers over aanvragen of posities, geen prijzen. De uitdaging
     en de richting staan in `cases` (lib/site.ts), niet hier.
   - `case` alleen als de casepagina af is. Zonder casepagina linkt het
     blok naar de live site.
   - `ankertekst` komt site-breed maar één keer voor.
   - `plaat`: de kleur van de plaat waarop het logo leesbaar is.
   ============================================================ */

export type ShowcaseProject = {
  id: string;
  klant: string;
  /** Korte naam voor de grote omlijnde letters achter het toestel. */
  kort: string;
  /** Plaats en vak, of alleen het vak als de plaats niet op de site staat. */
  meta: readonly string[];
  regel: string;
  domein: string;
  url: string;
  logo: { src: string; breedte: number; hoogte: number; plaat: "donker" | "licht" };
  /** Hoogte van de desktopopname in pixels (breedte is altijd 1440). */
  desktopHoogte: number;
  case?: { href: string; ankertekst: string };
};

export const MOBIEL = { breedte: 780, hoogte: 3000 } as const;

export const showcaseKop = {
  eyebrow: "Werk dat live staat",
  regels: ["Elk bedrijf een eigen site.", "Scrol er zelf doorheen."],
  intro:
    "Geen ontwerpen uit een map. Elke site hieronder staat live. Scrol, en je ziet hem zoals een klant hem ziet: op laptop en op telefoon.",
  /* onder de toestellen, alleen op een scherm met muis */
  hint: "Muis op het scherm? Dan scrolt de site.",
  slot: {
    kop: "Staat jouw bedrijf hier straks tussen?",
    tekst: "In de groei-analyse zie je wat jouw site nu laat liggen en wat wij ervan zouden maken.",
  },
} as const;

/* De galerijversie van dezelfde sectie (components/sections/
   ProjectenGalerij.tsx): alle bedrijven naast elkaar. Deelt eyebrow en
   slot met showcaseKop; alleen wat anders is staat hier. */
export const galerijKop = {
  regels: ["Onze klanten op een rij.", "Elk met een eigen site."],
  intro:
    "Elke site hieronder staat live. Je ziet hem zoals een klant hem ziet: op laptop en op telefoon.",
  /* naast de intro, alleen op een scherm met muis */
  hint: "Wijs een telefoon aan. De laptop klapt open en de site scrolt.",
  vorige: "Vorig bedrijf",
  volgende: "Volgend bedrijf",
} as const;

export const showcase: readonly ShowcaseProject[] = [
  {
    id: "rotorswing",
    klant: "RotorSwing Holland",
    kort: "RotorSwing",
    meta: ["Jachttechniek", "Engelstalig"],
    regel: "Elektrische stabilisatoren voor motorjachten van 12 tot 40 meter, helder uitgelegd.",
    domein: "rotorswing.com",
    url: "https://rotorswing.com",
    logo: { src: "/logos/rotorswing.png", breedte: 509, hoogte: 294, plaat: "donker" },
    desktopHoogte: 3000,
  },
  {
    id: "vanesch",
    klant: "R. van Esch Gevelrestauratie",
    kort: "Van Esch",
    meta: ["Liempde", "Gevelrestauratie"],
    regel: "Zijn eigen foto's van monumenten, met voor en na naast elkaar. De offerte vraag je aan in drie stappen.",
    domein: "vaneschgevelrestauratie.nl",
    url: "https://www.vaneschgevelrestauratie.nl",
    logo: { src: "/logos/vanesch.png", breedte: 2382, hoogte: 636, plaat: "licht" },
    desktopHoogte: 2400,
    case: { href: "/cases/van-esch-gevelrestauratie", ankertekst: "Lees de case over gevelrestauratie" },
  },
  {
    id: "wurms",
    klant: "Wurms Uitvaartzorg",
    kort: "Wurms",
    meta: ["Den Haag", "Uitvaartzorg"],
    regel: "Rustig en warm, in hun eigen merk. Het nummer voor dag en nacht staat direct bovenaan.",
    domein: "wurmsuitvaartzorg.nl",
    url: "https://wurmsuitvaartzorg.nl",
    logo: { src: "/logos/wurms.png", breedte: 600, hoogte: 399, plaat: "licht" },
    desktopHoogte: 3000,
    case: { href: "/cases/wurms-uitvaartzorg", ankertekst: "Zo ontstond deze uitvaartsite" },
  },
  {
    id: "eykelenboom",
    klant: "Hovenier Eykelenboom",
    kort: "Eykelenboom",
    meta: ["Den Haag", "Hovenier"],
    regel: "Een eigen pagina per dienst. Het offerteformulier staat direct bovenaan.",
    domein: "hoveniereykelenboom.nl",
    url: "https://hoveniereykelenboom.nl",
    logo: { src: "/logos/eykelenboom.png", breedte: 2100, hoogte: 900, plaat: "licht" },
    desktopHoogte: 2048,
    case: { href: "/cases/hovenier-eykelenboom", ankertekst: "Bekijk het hele hovenierstraject" },
  },
  {
    id: "kwast",
    klant: "De Reizende Kwast",
    kort: "De Reizende Kwast",
    meta: ["Leiden", "Schilders"],
    regel: "Schilderwerk binnen, buiten en aan monumenten. De klus bespreek je vanaf de eerste pagina.",
    domein: "dereizendekwast-schilders.nl",
    url: "https://dereizendekwast-schilders.nl",
    logo: { src: "/logos/reizende-kwast.png", breedte: 612, hoogte: 408, plaat: "donker" },
    desktopHoogte: 2009,
  },
  {
    id: "partytrick",
    klant: "Party Trick",
    kort: "Party Trick",
    meta: ["Utrecht", "Coverband"],
    regel: "Zes muzikanten, tweetalig. Je feestdatum vul je al in op de eerste pagina.",
    domein: "partytrick.nl",
    url: "https://partytrick.nl",
    logo: { src: "/logos/partytrick.svg", breedte: 3665, hoogte: 490, plaat: "donker" },
    desktopHoogte: 3000,
  },
  {
    id: "giorgi",
    klant: "Giorgi & The Gents",
    kort: "Giorgi",
    meta: ["Live band", "Bruiloften en bedrijfsfeesten"],
    regel: "De band zie en hoor je al in de eerste video. In het Nederlands en het Engels.",
    domein: "giorgiandthegents.nl",
    url: "https://www.giorgiandthegents.nl",
    logo: { src: "/logos/giorgi.png", breedte: 628, hoogte: 704, plaat: "donker" },
    desktopHoogte: 2690,
    case: { href: "/cases/giorgi-and-the-gents", ankertekst: "Lees hoe de bandsite ontstond" },
  },
];
