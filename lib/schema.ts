import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/metadata";

/* ============================================================
   BRANDLIFT · gestructureerde data
   Eén samenhangende entiteitsgraaf, geen losse eilandjes per pagina.
   Elke node heeft een vast @id uit het register hieronder, zodat
   pagina's naar elkaars entiteiten kunnen verwijzen in plaats van
   dezelfde gegevens telkens opnieuw (en net iets anders) te herhalen.

   @id-register
     /#organization    Organization        het bedrijf
     /#localbusiness   ProfessionalService de lokale vestiging
     /#website         WebSite
     /#founder         Person              Luca (E-E-A-T-anker)
     {path}#webpage    WebPage
     {path}#breadcrumb BreadcrumbList
     {path}#service    Service
     {path}#faq        FAQPage

   REGEL: markeer alleen wat ook echt op de pagina staat, en verzin
   nooit een getal. Ontbreekt data, dan laten we het veld weg.
   ============================================================ */

const ORG = `${site.url}/#organization`;
const BIZ = `${site.url}/#localbusiness`;
const WEB = `${site.url}/#website`;
const FOUNDER = `${site.url}/#founder`;

const LANG = "nl-NL";

/* De steden waar we daadwerkelijk een pagina en werkgebied voor hebben. */
const SERVED_CITIES = ["Den Haag", "Rotterdam", "Utrecht", "Amsterdam", "Eindhoven", "Delft"];

const areaServedNodes = [
  ...SERVED_CITIES.map((name) => ({ "@type": "City", name })),
  { "@type": "Country", name: "Nederland" },
];

/* sameAs hoort stabiele, canonieke profiel-URL's te bevatten. De
   share.google-link is een verkorter die redirect, dus die zou hier een
   onbetrouwbaar entiteitssignaal zijn - we gebruiken de cid-vorm van het
   Google Bedrijfsprofiel, dezelfde die ook in hasMap staat. */
const socialProfiles = [
  site.socials.instagram,
  site.socials.facebook,
  site.socials.linkedinCompany,
  site.gbp.map,
];

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.street,
  postalCode: site.postalCode,
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.country,
};

/* ── de vier globale entiteiten ── */

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    telephone: site.phoneE164,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/brand/logo-lockup.png`,
      caption: `${site.name} logo`,
    },
    image: `${site.url}/images/brandlift-aan-het-werk.jpg`,
    founder: { "@id": FOUNDER },
    description: site.oneLiner,
    slogan: site.tagline,
    address: postalAddress,
    identifier: {
      "@type": "PropertyValue",
      name: "KvK",
      value: site.kvk,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phoneE164,
      email: site.email,
      areaServed: "NL",
      availableLanguage: ["nl", "en"],
    },
    sameAs: socialProfiles,
    areaServed: areaServedNodes,
    knowsAbout: [
      "Website laten maken",
      "Lokale SEO",
      "Branding",
      "Conversieoptimalisatie",
      "Webdesign Den Haag",
    ],
  };
}

/* ProfessionalService i.p.v. het generieke LocalBusiness: specifieker type
   = duidelijker entiteit. Storefront-listing, dus adres blijft zichtbaar en
   moet exact overeenkomen met het Google Bedrijfsprofiel. */
function localBusinessNode() {
  return {
    "@type": "ProfessionalService",
    "@id": BIZ,
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phoneE164,
    image: `${site.url}/images/brandlift-aan-het-werk.jpg`,
    logo: `${site.url}/brand/logo-lockup.png`,
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.gbp.map,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: site.hours.open,
      closes: site.hours.close,
    },
    sameAs: socialProfiles,
    areaServed: areaServedNodes,
    founder: { "@id": FOUNDER },
    parentOrganization: { "@id": ORG },
    currenciesAccepted: "EUR",
    hasOfferCatalog: offerCatalogNode(),
    /* BEWUST GEEN aggregateRating/review. De reviews zijn op Google
       verzameld, niet op onze eigen site. Google's richtlijn: neem geen
       beoordelingen van een ander platform over in je eigen markup, en
       zelf-geplaatste reviews over je eigen bedrijf komen sowieso niet in
       aanmerking voor review-rich-results. Deze node zit in de root layout,
       dus stond de rating eerder letterlijk op elke URL van de site.
       De reviews blijven gewoon zichtbaar op de pagina - alleen de markup
       gaat eruit. Niet terugzetten, ook niet op Organization. */
  };
}

/* OfferCatalog = de 23 diensten van het Google Bedrijfsprofiel, met dezelfde
   naam en beschrijving (bron: vault klanten/brandlift-website/gbp/inhoud.json,
   live 3 dec 2026; seo-ronde-2 ARCHITECTUUR besluit 8). De url is de plek op
   de site uit ARCHITECTUUR besluit 3 (tabel "Elke GBP-dienst heeft een
   plek"). Alleen echte, openbare prijzen: de vanaf-prijs van een website
   (lib/calculator.ts) en de gratis groei-analyse. Exclusief btw (B2B).
   Wijzig je een dienst op het profiel, wijzig hem dan ook hier. */
type DienstOffer = { name: string; description: string; path: string; minPrice?: number; gratis?: boolean };

const GBP_DIENSTEN: readonly DienstOffer[] = [
  /* Webdesign (hoofdcategorie) */
  { name: "Webdesign", path: "/", description: "Webdesign dat de kwaliteit van je werk laat zien: een uitstraling, kleur en beeldtaal die passen bij je markt en je prijs. Wij ontwerpen en bouwen zelf, dus er gaat niets verloren tussen ontwerp en oplevering." },
  { name: "Website laten maken", path: "/diensten/website-laten-maken", minPrice: 1500, description: "We bouwen websites die aanvragen opleveren. We beginnen bij de vraag waarom een klant voor jou kiest. Die positionering bepaalt de structuur, de boodschap en de route naar contact, nog voor er iets ontworpen wordt. Lokale SEO en de teksten zitten er standaard in." },
  { name: "Website voor vakbedrijven", path: "/voor-wie/vakbedrijven", description: "Websites voor hoveniers, schilders, aannemers, installateurs en andere vakbedrijven die goed werk leveren, maar online niet opvallen. Met dienstpagina's, echte projectfoto's en een aanvraagformulier dat werkt op de telefoon." },
  { name: "Website voor premium en visuele bedrijven", path: "/voor-wie/premium", description: "Voor bedrijven waar beeld en uitstraling de verkoop doen. We bouwen een site die net zo verzorgd is als wat je levert, in het Nederlands en het Engels." },
  { name: "Website vernieuwen", path: "/diensten/website-vernieuwen", description: "Je hebt al een website, maar hij levert weinig op. We bouwen hem opnieuw op vanuit je positionering, en houden wat in Google al werkt: bestaande pagina's die bezoekers trekken krijgen een doorverwijzing, zodat je niets kwijtraakt." },
  { name: "Landingspagina laten maken", path: "/diensten/landingspagina-laten-maken", description: "Een losse pagina voor één dienst of campagne, met één duidelijke actie die overal binnen handbereik is en een formulier dat niet meer vraagt dan nodig." },
  { name: "Websiteteksten", path: "/diensten/websiteteksten", description: "De teksten van je site schrijven we zelf, en ze zitten in de bouwprijs. Binnen een paar seconden is duidelijk wat je doet, voor wie en waarom jij." },
  { name: "Website onderhoud en hosting", path: "/diensten/website-onderhoud", description: "Na de livegang houden we je site snel, veilig en up-to-date, met een klein maandabonnement voor hosting en onderhoud." },
  /* Internetmarketing */
  { name: "Lokale SEO", path: "/diensten/lokale-seo", description: "Gevonden worden op de klus die je wilt, in de regio waar je werkt: dienst- en plaatspagina's, gestructureerde data, een ingericht Google Bedrijfsprofiel en reviews. De basis zit in elk websiteproject." },
  { name: "Lokale SEO in Den Haag", path: "/seo-den-haag", description: "Gevonden worden in Den Haag, per dienst en per wijk, met je Bedrijfsprofiel en reviews erbij. Doorlopend werken we op websites die we zelf bouwen." },
  { name: "Google Bedrijfsprofiel optimaliseren", path: "/diensten/google-bedrijfsprofiel-optimaliseren", description: "We optimaliseren je Google Bedrijfsprofiel volledig: categorieën, diensten, foto's en berichten. Daarna beheren we het doorlopend, zodat het kaartblok niet voor een concurrent kiest." },
  { name: "SEO-nulmeting en concurrentieanalyse", path: "/diensten/lokale-seo", description: "Waar sta je nu, waar zoekt jouw klant op en wie staat er boven je? We brengen de lokale markt en je concurrentie in kaart voordat we iets bouwen." },
  { name: "Technische SEO en gestructureerde data", path: "/diensten/technische-seo", description: "Snelle, veilige techniek en gestructureerde data die Google precies vertellen wie je bent en waar je werkt." },
  { name: "Lokale vermeldingen", path: "/diensten/lokale-seo", description: "We zetten dezelfde naam-, adres- en telefoongegevens in de gidsen en platforms die er lokaal toe doen. Die consistentie geeft vertrouwen, bij Google en bij je klant." },
  { name: "Doorlopende SEO", path: "/diensten/seo-uitbesteden", description: "Lokale vindbaarheid is geen eenmalige klus. Met een doorlopend SEO-abonnement blijven we bouwen aan je pagina's, je profiel en je vermeldingen, op basis van wat de metingen laten zien." },
  /* Marketingconsultant */
  { name: "Conversie-optimalisatie", path: "/diensten/conversie-optimalisatie", description: "Meer aanvragen uit dezelfde bezoekers: een heldere belofte, zichtbaar bewijs op de plek waar de twijfel ontstaat, en een duidelijke route naar contact." },
  { name: "Website meten en verbeteren", path: "/diensten/conversie-optimalisatie", description: "We maken meetbaar wat er gebeurt, zodat je ziet welke pagina's aanvragen opleveren en waar bezoekers afhaken. Verbeteren op cijfers, niet op smaak." },
  /* Beschrijving = meta van /groei-analyse (seo-ronde-2 paginas.json): de
     tekst op het profiel noemt nog het groeigesprek (REDIRECTS-EN-NAV §5). */
  { name: "Groei-analyse van je website", path: "/groei-analyse", gratis: true, description: "Gratis groei-analyse van je website en Google-profiel. Je ziet waar je staat, waar aanvragen blijven liggen en wat wij eraan zouden doen." },
  /* Merkstrategie: kop op de conversiehub zolang er geen eigen pagina is
     (ARCHITECTUUR besluit 3, feitenvraag F4). */
  { name: "Merkstrategie en positionering", path: "/diensten/conversie-optimalisatie", description: "We bepalen waarom een klant voor jou kiest en hoe je dat consequent uitdraagt. Dat is de basis waar elke ontwerpkeuze uit volgt." },
  /* Reclamebureau */
  { name: "Branding", path: "/diensten/branding", description: "Branding die je bedrijf herkenbaar en geloofwaardig maakt: van logo en kleuren tot beeldtaal en een merkgids, en doorvertaald naar je website." },
  /* Grafisch ontwerp */
  { name: "Logo laten maken", path: "/diensten/logo-laten-maken", description: "Een logo dat je vak uitdraagt en overal werkt: op je bedrijfswagen, je drukwerk en een klein telefoonscherm. Je krijgt alle bestanden." },
  { name: "Huisstijl en merkgids", path: "/diensten/huisstijl-laten-maken", description: "Een vast palet en vaste letters, en een merkgids waarin staat hoe je het merk gebruikt: kleuren, letters, logogebruik en beeldtaal." },
  { name: "Beeldtaal en fotografie-advies", path: "/diensten/branding", description: "Afspraken over hoe je foto's eruitzien. We hebben zelf een achtergrond in fotografie, dus we denken mee over wat je laat zien en hoe." },
];

function offerCatalogNode() {
  const offer = ({ name, description, path, minPrice, gratis }: DienstOffer) => ({
    "@type": "Offer",
    name,
    description,
    url: absoluteUrl(path),
    ...(minPrice
      ? {
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice,
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
          },
        }
      : {}),
    ...(gratis ? { price: 0, priceCurrency: "EUR" } : {}),
    itemOffered: {
      "@type": "Service",
      name,
      provider: { "@id": ORG },
    },
  });

  return {
    "@type": "OfferCatalog",
    name: "Diensten van Brandlift",
    itemListElement: GBP_DIENSTEN.map(offer),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEB,
    url: site.url,
    name: site.name,
    description: site.oneLiner,
    inLanguage: LANG,
    publisher: { "@id": ORG },
  };
}

function founderNode() {
  return {
    "@type": "Person",
    "@id": FOUNDER,
    name: site.founder,
    jobTitle: "Oprichter",
    worksFor: { "@id": ORG },
    image: `${site.url}/images/portrait-luca.png`,
    email: site.email,
    knowsAbout: [
      "Webdesign",
      "Lokale SEO",
      "Branding",
      "Conversie-optimalisatie",
      "Fotografie",
      "Webdevelopment",
    ],
    sameAs: [site.socials.linkedinFounder, site.socials.instagram],
    workLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressCountry: site.country,
      },
    },
  };
}

/* De globale entiteiten staan in de root layout, dus op élke pagina. Losse
   pagina's verwijzen er alleen naar via @id en herhalen ze niet. */
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), localBusinessNode(), websiteNode(), founderNode()],
  };
}

/* ── herbruikbare node-bouwers ── */

type Crumb = { name: string; path: string };

/* Let op: deze bouwers geven een NODE terug, geen los document. Alleen de
   buitenste wrapper zet @context - een @context op geneste nodes binnen een
   @graph is ruis. */
function breadcrumbNode(crumbs: Crumb[], path: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${site.url}${path}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      /* absoluteUrl i.p.v. string-concat: bij path "/" gaf dat
         "https://brandliftagency.nl/" terwijl de canonical van de homepage
         zonder slash staat. Twee URL's voor dezelfde pagina. */
      item: absoluteUrl(c.path),
    })),
  };
}

function faqNode(faqs: readonly { q: string; a: string }[], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function webPageNode(opts: {
  path: string;
  name: string;
  description: string;
  type?: string;
  hasBreadcrumb?: boolean;
  primaryImage?: string;
  dateModified?: string;
}) {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${site.url}${opts.path}#webpage`,
    url: `${site.url}${opts.path}`,
    name: opts.name,
    description: opts.description,
    inLanguage: LANG,
    isPartOf: { "@id": WEB },
    about: { "@id": ORG },
    ...(opts.primaryImage ? { primaryImageOfPage: `${site.url}${opts.primaryImage}` } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.hasBreadcrumb ? { breadcrumb: { "@id": `${site.url}${opts.path}#breadcrumb` } } : {}),
  };
}

/* Publieke, backwards-compatible varianten (losse documenten) voor pagina's
   die deze los inprikken. */
export function breadcrumbSchema(crumbs: Crumb[], path = "") {
  return { "@context": "https://schema.org", ...breadcrumbNode(crumbs, path) };
}

export function faqSchema(faqs: readonly { q: string; a: string }[], path = "") {
  return { "@context": "https://schema.org", ...faqNode(faqs, path) };
}

/* reviewsAggregate() is bewust verwijderd. Zie de toelichting bij
   localBusinessNode(): reviews van Google horen niet in onze eigen markup,
   en dezelfde acht reviews op zes-plus URL's herhalen vergroot alleen het
   risico op een handmatige maatregel. De reviews staan gewoon zichtbaar op
   de pagina's; daar doen ze hun werk. */

/* Dienst-/stadspagina: Service + WebPage + FAQ + kruimelpad. */
export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
  faqs?: readonly { q: string; a: string }[];
  crumbs: Crumb[];
  dateModified?: string;
  /* Alleen een echte, openbare prijs. Gebruikt door /groei-analyse (gratis,
     ARCHITECTUUR besluit 8: "Service met een Offer van 0 euro"). */
  offer?: { price: number };
}) {
  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${site.url}${opts.path}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.name,
    provider: { "@id": ORG },
    areaServed: opts.areaServed
      ? { "@type": "City", name: opts.areaServed }
      : areaServedNodes,
    mainEntityOfPage: { "@id": `${site.url}${opts.path}#webpage` },
    ...(opts.offer
      ? {
          offers: {
            "@type": "Offer",
            price: opts.offer.price,
            priceCurrency: "EUR",
            url: absoluteUrl(opts.path),
            seller: { "@id": ORG },
          },
        }
      : {}),
  };

  const graph: Record<string, unknown>[] = [
    webPageNode({
      path: opts.path,
      name: opts.name,
      description: opts.description,
      hasBreadcrumb: true,
      dateModified: opts.dateModified,
    }),
    service,
    breadcrumbNode(opts.crumbs, opts.path),
  ];
  if (opts.faqs && opts.faqs.length) graph.push(faqNode(opts.faqs, opts.path));

  /* Een stadspagina beschrijft een echte plaats - geef die een eigen node. */
  if (opts.areaServed) {
    graph.push({
      "@type": "Place",
      name: opts.areaServed,
      address: { "@type": "PostalAddress", addressLocality: opts.areaServed, addressCountry: "NL" },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* Hub-pagina: CollectionPage + ItemList van de echte onderliggende pagina's. */
export function collectionSchema(opts: {
  name: string;
  description: string;
  path: string;
  /* `path` is intern; geef `url` mee voor een externe bestemming (bijv.
     de live site van een klant). Dan wordt die URL letterlijk gebruikt
     in plaats van hem achter site.url te plakken. */
  items: readonly { name: string; path?: string; url?: string; description?: string }[];
  crumbs: Crumb[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          path: opts.path,
          name: opts.name,
          description: opts.description,
          type: "CollectionPage",
          hasBreadcrumb: true,
        }),
        mainEntity: { "@id": `${site.url}${opts.path}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}${opts.path}#list`,
        name: opts.name,
        numberOfItems: opts.items.length,
        itemListElement: opts.items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          url: it.url ?? `${site.url}${it.path ?? ""}`,
          ...(it.description ? { description: it.description } : {}),
        })),
      },
      breadcrumbNode(opts.crumbs, opts.path),
    ],
  };
}

/* Kennisbank-artikel: Article met een echte auteur en datums. */
export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  crumbs: Crumb[];
  faqs?: readonly { q: string; a: string }[];
}) {
  const graph: Record<string, unknown>[] = [
    {
      ...webPageNode({
        path: opts.path,
        name: opts.headline,
        description: opts.description,
        hasBreadcrumb: true,
        dateModified: opts.dateModified ?? opts.datePublished,
      }),
    },
    {
      "@type": "Article",
      "@id": `${site.url}${opts.path}#article`,
      headline: opts.headline,
      description: opts.description,
      ...(opts.image ? { image: `${site.url}${opts.image}` } : {}),
      datePublished: opts.datePublished,
      dateModified: opts.dateModified ?? opts.datePublished,
      author: { "@id": FOUNDER },
      publisher: { "@id": ORG },
      mainEntityOfPage: { "@id": `${site.url}${opts.path}#webpage` },
      inLanguage: LANG,
    },
    breadcrumbNode(opts.crumbs, opts.path),
  ];
  if (opts.faqs && opts.faqs.length) graph.push(faqNode(opts.faqs, opts.path));
  return { "@context": "https://schema.org", "@graph": graph };
}

/* Contactpagina. */
export function contactSchema(opts: { path: string; name: string; description: string; crumbs: Crumb[] }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          path: opts.path,
          name: opts.name,
          description: opts.description,
          type: "ContactPage",
          hasBreadcrumb: true,
        }),
        mainEntity: { "@id": BIZ },
      },
      breadcrumbNode(opts.crumbs, opts.path),
    ],
  };
}

/* Calculator: een echte webapplicatie, geen artikel. */
export function webAppSchema(opts: {
  name: string;
  description: string;
  path: string;
  crumbs: Crumb[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({
        path: opts.path,
        name: opts.name,
        description: opts.description,
        hasBreadcrumb: true,
      }),
      {
        "@type": "WebApplication",
        "@id": `${site.url}${opts.path}#app`,
        name: opts.name,
        description: opts.description,
        url: `${site.url}${opts.path}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        browserRequirements: "Vereist JavaScript",
        inLanguage: LANG,
        publisher: { "@id": ORG },
        /* De tool zelf is gratis; dat is een feit, geen marketingclaim. */
        offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
      },
      breadcrumbNode(opts.crumbs, opts.path),
    ],
  };
}

/* Over-pagina: AboutPage die naar de bestaande Person-node verwijst. */
export function aboutSchema() {
  const path = "/over-brandlift";
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Over Brandlift", path },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          path,
          name: "Over Brandlift - het bureau achter je website",
          description: site.oneLiner,
          type: "AboutPage",
          hasBreadcrumb: true,
        }),
        mainEntity: { "@id": FOUNDER },
      },
      breadcrumbNode(crumbs, path),
    ],
  };
}

/* Case: Article over een echte klant. */
export function caseSchema(opts: {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  crumbs: Crumb[];
  clientName?: string;
  /* Alleen invullen als er echt een video op de pagina staat. Google
     negeert een VideoObject dat niet zichtbaar is - of erger, ziet het
     als misleiding. Duur in ISO 8601 (PT2M18S), datum als de echte
     publicatiedatum op YouTube. */
  video?: {
    name: string;
    description: string;
    thumbnail: string;
    uploadDate: string;
    duration: string;
    embedUrl: string;
    /* optioneel (Van Esch, 7 dec 2026): hoofdstukken als Clip, zodat Google
       "belangrijke momenten" kan tonen, en de letterlijke tekst van de video */
    contentUrl?: string;
    clips?: { name: string; start: number; end: number; url: string }[];
    transcript?: string;
  };
}) {
  const graph: Record<string, unknown>[] = [
    webPageNode({
      path: opts.path,
      name: opts.headline,
      description: opts.description,
      hasBreadcrumb: true,
      primaryImage: opts.image,
    }),
    {
      "@type": "Article",
      "@id": `${site.url}${opts.path}#article`,
      headline: opts.headline,
      description: opts.description,
      image: `${site.url}${opts.image}`,
      datePublished: opts.datePublished,
      dateModified: opts.dateModified ?? opts.datePublished,
      author: { "@id": FOUNDER },
      publisher: { "@id": ORG },
      mainEntityOfPage: { "@id": `${site.url}${opts.path}#webpage` },
      inLanguage: LANG,
      ...(opts.clientName
        ? { about: { "@type": "Organization", name: opts.clientName } }
        : {}),
      ...(opts.video ? { video: { "@id": `${site.url}${opts.path}#video` } } : {}),
    },
    breadcrumbNode(opts.crumbs, opts.path),
  ];

  if (opts.video) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${site.url}${opts.path}#video`,
      name: opts.video.name,
      description: opts.video.description,
      thumbnailUrl: [`${site.url}${opts.video.thumbnail}`],
      uploadDate: opts.video.uploadDate,
      duration: opts.video.duration,
      embedUrl: opts.video.embedUrl,
      ...(opts.video.contentUrl ? { contentUrl: opts.video.contentUrl } : {}),
      ...(opts.video.transcript ? { transcript: opts.video.transcript } : {}),
      ...(opts.video.clips?.length
        ? {
            hasPart: opts.video.clips.map((c) => ({
              "@type": "Clip",
              name: c.name,
              startOffset: c.start,
              endOffset: c.end,
              url: c.url,
            })),
          }
        : {}),
      publisher: { "@id": ORG },
      inLanguage: LANG,
      ...(opts.clientName
        ? { about: { "@type": "Organization", name: opts.clientName } }
        : {}),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
