/* ============================================================
   BRANDLIFT · sitemap + mega-nav information architecture
   Each mega dropdown lists ONLY the pages that live under it.
   ============================================================ */

export type SubLink = { label: string; href: string; desc?: string };
export type MegaColumn = { heading: string; links: SubLink[] };

/* a mega item = a top-level section that owns child pages */
export type MegaItem = {
  label: string;
  key: string;
  href: string; // the section's own index page
  overview: string; // label for the "view all" link
  pages: SubLink[]; // ONLY the pages that fall under this section
  /* Optioneel: dezelfde pagina's in groepen met een kop (megamenu Diensten,
     seo-ronde-2 REDIRECTS-EN-NAV §2.1). `pages` is dan de platte lijst. */
  groups?: MegaColumn[];
};

export type NavItem =
  | { label: string; href: string } // direct link (no children)
  | MegaItem; // mega panel

export function isMega(item: NavItem): item is MegaItem {
  return "key" in item;
}

/* founder spotlight: the constant left rail of every mega panel */
export const megaSpotlight = {
  name: "Luca Budgen",
  role: "Oprichter",
  photo: "/images/portrait-luca-chip.jpg",
  href: "/over-brandlift",
  tagline: "Geen leverancier, maar een partner.",
};

/* Megamenu Diensten in vier groepen, gelijk aan de vier takken van de
   boom (seo-ronde-2 ARCHITECTUUR besluit 3 en 6, REDIRECTS-EN-NAV §2.1).
   Een item staat er alleen als de pagina gebouwd wordt: merkstrategie en
   positionering ontbreekt (voorwaardelijk, feitenvraag F4). */
const dienstenGroepen: MegaColumn[] = [
  {
    heading: "Website",
    links: [
      { label: "Website laten maken", href: "/diensten/website-laten-maken", desc: "Strategische websites die aanvragen opleveren" },
      { label: "Website vernieuwen", href: "/diensten/website-vernieuwen", desc: "Opnieuw bouwen met behoud van je Google-plek" },
      { label: "Landingspagina", href: "/diensten/landingspagina-laten-maken", desc: "Eén pagina voor één dienst of campagne" },
      { label: "Websiteteksten", href: "/diensten/websiteteksten", desc: "Teksten die uitleggen waarom jij" },
      { label: "Onderhoud en hosting", href: "/diensten/website-onderhoud", desc: "Snel, veilig en up-to-date" },
    ],
  },
  {
    heading: "Vindbaarheid",
    links: [
      { label: "Lokale SEO", href: "/diensten/lokale-seo", desc: "Beter gevonden worden in je regio" },
      { label: "SEO Den Haag", href: "/seo-den-haag", desc: "Gevonden worden in Den Haag" },
      { label: "Google Bedrijfsprofiel", href: "/diensten/google-bedrijfsprofiel-optimaliseren", desc: "Zichtbaar in het kaartblok" },
      { label: "Technische SEO", href: "/diensten/technische-seo", desc: "Snelheid, schema en indexatie" },
      { label: "SEO uitbesteden", href: "/diensten/seo-uitbesteden", desc: "Doorlopend werk per maand" },
    ],
  },
  {
    heading: "Merk",
    links: [
      { label: "Branding", href: "/diensten/branding", desc: "Een uitstraling die vertrouwen wekt" },
      { label: "Logo laten maken", href: "/diensten/logo-laten-maken", desc: "Een logo dat je vak uitdraagt" },
      { label: "Huisstijl en merkgids", href: "/diensten/huisstijl-laten-maken", desc: "Kleuren, letters en beeldtaal vastgelegd" },
    ],
  },
  {
    heading: "Groei",
    links: [
      { label: "Conversie-optimalisatie", href: "/diensten/conversie-optimalisatie", desc: "Meer halen uit je bezoekers" },
      { label: "Gratis groei-analyse", href: "/groei-analyse", desc: "Zie waar je aanvragen laat liggen" },
      { label: "Website kosten berekenen", href: "/website-kosten-calculator", desc: "Bereken direct een prijsindicatie" },
    ],
  },
];

export const megaNav: NavItem[] = [
  {
    label: "Diensten",
    key: "diensten",
    href: "/diensten",
    overview: "Alle diensten",
    pages: dienstenGroepen.flatMap((g) => g.links),
    groups: dienstenGroepen,
  },
  {
    /* REDIRECTS-EN-NAV §2.2, zonder aannemers en bouwbedrijven (die pagina
       wordt in deze ronde niet gebouwd). */
    label: "Voor wie",
    key: "voor-wie",
    href: "/voor-wie",
    overview: "Bekijk voor wie",
    pages: [
      { label: "Vakbedrijven en servicebedrijven", href: "/voor-wie/vakbedrijven", desc: "Hoveniers, schilders, aannemers, installateurs" },
      { label: "Hoveniers", href: "/voor-wie/hoveniers", desc: "Website en vindbaarheid voor hoveniers" },
      { label: "Schilders", href: "/voor-wie/schilders", desc: "Binnen- en buitenschilderwerk" },
      { label: "Gevel en restauratie", href: "/voor-wie/gevel-en-restauratie", desc: "Specialistisch werk helder uitgelegd" },
      { label: "Premium en visuele bedrijven", href: "/voor-wie/premium", desc: "Vastgoed, maritiem en jacht, interieurdesign, klinieken" },
      { label: "Overige bedrijven", href: "/voor-wie#overig", desc: "Webshops, horeca, retail, praktijken, B2B" },
    ],
  },
  {
    label: "Cases",
    key: "cases",
    href: "/cases",
    overview: "Alle cases",
    pages: [
      { label: "Wurms Uitvaartzorg", href: "/cases/wurms-uitvaartzorg", desc: "Uitvaartzorg / stervensbegeleiding" },
      { label: "Van Esch Gevelrestauratie", href: "/cases/van-esch-gevelrestauratie", desc: "Gevelrestauratie / monumenten" },
      { label: "Hovenier Eykelenboom", href: "/cases/hovenier-eykelenboom", desc: "Hoveniers / groenvoorziening" },
      { label: "Giorgi & The Gents", href: "/cases/giorgi-and-the-gents", desc: "Live muziek / bruiloften en bedrijfsfeesten" },
      { label: "Voorbeelden", href: "/voorbeelden", desc: "Meer websites die we bouwden" },
    ],
  },
  {
    label: "Kennisbank",
    key: "kennisbank",
    href: "/kennisbank",
    overview: "Alle gidsen",
    pages: [
      { label: "Wat kost een website laten maken?", href: "/kennisbank/wat-kost-een-website-laten-maken", desc: "Prijzen en keuzes uitgelegd" },
      { label: "Wat is lokale SEO?", href: "/kennisbank/wat-is-lokale-seo", desc: "Hoe lokale vindbaarheid werkt" },
      { label: "Onze werkwijze", href: "/werkwijze", desc: "Van start tot livegang" },
    ],
  },
  {
    label: "Over",
    key: "over",
    href: "/over-brandlift",
    overview: "Over Brandlift",
    pages: [
      { label: "Over Brandlift", href: "/over-brandlift", desc: "Founder-led, vanuit Den Haag" },
      { label: "Werkwijze", href: "/werkwijze", desc: "Hoe we van start tot livegang werken" },
      { label: "Contact", href: "/contact", desc: "Plan een groeigesprek van 30 minuten" },
    ],
  },
];

/* ── Footer sitemap ── */
export const footerNav: MegaColumn[] = [
  {
    /* Dezelfde diensten als het megamenu (REDIRECTS-EN-NAV §2.3), zonder
       de korte omschrijving. */
    heading: "Diensten",
    links: dienstenGroepen
      .flatMap((g) => g.links.map(({ label, href }) => ({ label, href })))
      .filter((l) => l.href !== "/seo-den-haag"), // staat al onder Steden
  },
  {
    /* De regel voor Den Haag is weg: de stadspagina verwijst met een 301
       naar de homepage (ARCHITECTUUR besluit 1). Geen nieuwe steden erbij. */
    heading: "Steden",
    links: [
      { label: "Website laten maken Rotterdam", href: "/website-laten-maken-rotterdam" },
      { label: "Website laten maken Eindhoven", href: "/website-laten-maken-eindhoven" },
      { label: "Website laten maken Utrecht", href: "/website-laten-maken-utrecht" },
      { label: "Website laten maken Amsterdam", href: "/website-laten-maken-amsterdam" },
      { label: "Website laten maken Delft", href: "/website-laten-maken-delft" },
      { label: "SEO Den Haag", href: "/seo-den-haag" },
    ],
  },
  {
    heading: "Werk & doelgroep",
    links: [
      { label: "Cases & portfolio", href: "/cases" },
      { label: "Voorbeelden", href: "/voorbeelden" },
      { label: "Voor wie", href: "/voor-wie" },
      { label: "Vakbedrijven", href: "/voor-wie/vakbedrijven" },
      { label: "Hoveniers", href: "/voor-wie/hoveniers" },
      { label: "Schilders", href: "/voor-wie/schilders" },
      { label: "Gevel en restauratie", href: "/voor-wie/gevel-en-restauratie" },
      { label: "Premium & visuele bedrijven", href: "/voor-wie/premium" },
    ],
  },
  {
    heading: "Bedrijf",
    links: [
      { label: "Over Brandlift", href: "/over-brandlift" },
      { label: "Werkwijze", href: "/werkwijze" },
      { label: "Kennisbank", href: "/kennisbank" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const footerLegal: SubLink[] = [
  { label: "Privacybeleid", href: "/privacybeleid" },
  { label: "Algemene voorwaarden", href: "/algemene-voorwaarden" },
];
