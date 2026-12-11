/* ============================================================
   BRANDLIFT · central site content · v2 (redesign)
   Copy source: docs/homepage-blueprint-v1.md (APPROVED, verbatim)
   All customer-facing copy is Dutch, plain hyphens only.
   ============================================================ */

import { SPECTRUM } from "@/lib/calculator";
import googleStand from "./google-stand.json";

export const site = {
  name: "Brandlift",
  /* Eenmanszaak: KvK-inschrijving staat op de persoon, "Brandlift" is de
     handelsnaam. legalName hoort dus de juridische naam te zijn. */
  legalName: "Luca Budgen",
  domain: "brandliftagency.nl",
  url: "https://brandliftagency.nl",
  email: "luca@brandliftagency.nl",
  /* phone = weergave, phoneE164 = schema/tel:-links (E.164, verplicht formaat
     voor LocalBusiness telephone en voor click-to-call) */
  phone: "06 80 22 71 95",
  phoneE164: "+31680227195",
  street: "Guirlande 118",
  postalCode: "2496 WT",
  city: "Den Haag",
  region: "Zuid-Holland",
  country: "NL",
  kvk: "88162427",
  geo: { lat: 52.0479085, lng: 4.3651425 },
  geoLabel: "52.04790° N · 4.36514° O",
  hours: { days: "ma - za", open: "08:00", close: "20:00" },
  socials: {
    instagram: "https://www.instagram.com/brandliftnl/",
    facebook: "https://www.facebook.com/brandliftnl",
    linkedinCompany: "https://www.linkedin.com/company/brandliftnl/",
    linkedinFounder: "https://www.linkedin.com/in/luca-budgen-730571106/",
  },
  /* Google Bedrijfsprofiel. De cid-URL is de stabiele, canonieke vorm van de
     plek en is afgeleid uit de hex in de Maps-URL (0xb2cffb70371bb9b8) -
     geverifieerd tegen de CID uit de GBP-console. */
  gbp: {
    /* De share.google-verkorter staat bewust NIET in sameAs: hij redirect
       en is geen stabiele entiteit-URL. De cid-vorm is de canonieke plek. */
    share: "https://share.google/Aez7TnNc91jE2omA",
    map: "https://maps.google.com/?cid=12884793518309751224",
  },
  founder: "Luca Budgen",
  tagline: "Meer zichtbaarheid. Meer vertrouwen. Meer aanvragen.",
  oneLiner:
    "Brandlift bouwt strategische websites met lokale SEO voor Nederlandse bedrijven die meer zichtbaarheid, meer vertrouwen en meer aanvragen willen.",
} as const;

/* Hoofdaanbod = gratis groei-analyse, tweede optie = groeigesprek
   (seo-ronde-2 ARCHITECTUUR besluit 7, REDIRECTS-EN-NAV §4). Dezelfde
   teksten staan in lib/sjablonen/aanbod.ts voor de sjablonen.
   primaryHome wijst naar het formulier onderaan de homepage (FinalCta,
   #contact); dat is sinds ronde 2 het groei-analyseformulier. */
export const cta = {
  primary: { label: "Vraag je gratis groei-analyse aan", href: "/groei-analyse" },
  primaryHome: { label: "Vraag je gratis groei-analyse aan", href: "#contact" },
  /* korte versie voor de menubalk */
  short: { label: "Gratis groei-analyse", href: "/groei-analyse" },
  secondaryContact: { label: "Of plan een groeigesprek van 30 minuten", href: "/contact" },
  secondary: { label: "Ontdek De Brandlift Methode", href: "#methode" },
  /* Eén regel onder elke hoofdknop op de homepage (homepage-audit-2026-12).
     Bestaande tekst: ctaBand.microcopy + finalCta.body. */
  microcopy: "Gratis en vrijblijvend. Geen salespitch.",
} as const;

/* ── 01 Hero ── */
export const hero = {
  eyebrow: "Website · Branding · Lokale SEO · Conversie",
  pillars: ["Website", "Branding", "Lokale SEO", "Conversie"],
  /* De H1 is de kleine regel boven de slogan - bewust, want de H1 moet de
     zoekopdracht dekken en de slogan het merk. Sinds SEO ronde 2 is de
     homepage eigenaar van "webdesign den haag" EN "website laten maken den
     haag": de oude stadspagina is vervallen (ARCHITECTUUR besluit 1).
     Letterlijk uit seo-ronde-2/paginas.json. */
  h1: "Webdesign in Den Haag: een website laten maken die aanvragen oplevert",
  /* De slogan is visueel de grote kop, maar semantisch geen H1. */
  sloganLines: ["Online net zo sterk", "als in het echt."],
  sub: "Brandlift bouwt strategische websites met branding en lokale SEO. Zo word je beter gevonden, kom je professioneler over en zetten meer bezoekers de stap naar contact.",
  trustLine: "Gevestigd in Den Haag, actief in heel Nederland.",
  benefits: [
    { icon: "search", label: "Lokaal gevonden" },
    { icon: "shield", label: "Sterke uitstraling" },
    { icon: "chart", label: "Meer aanvragen" },
  ],
  showcase: {
    label: "Hovenier Eykelenboom",
    deliverables: [
      "Complete rebranding",
      "Lokale SEO-optimalisatie",
      "Custom website ontwerp + bouw",
      "Brandlift Methode AI-CMS",
    ],
    stat: { from: "2", to: "24", unit: "aanvragen p/m", caption: "sinds livegang" },
  },
} as const;

/* ── 02 Trust-strip ── */
export const trust = {
  headingA: "Zij leveren het vakwerk,",
  headingB: "wij laten het zien",
  sub: "Een greep van onze helden",
} as const;

/* ── 02 Trust-strip (marquee) ── */
export const clientLogos = [
  { name: "RotorSwing Holland", src: "/logos/rotorswing.png" },
  { name: "Hovenier Eykelenboom", src: "/logos/eykelenboom.png" },
  { name: "R. van Esch Gevelrestauratie", src: "/logos/vanesch.png" },
  { name: "De Reizende Kwast", src: "/logos/reizende-kwast.png" },
  { name: "Corda Solar", src: "/logos/corda-solar.png" },
  { name: "ACG", src: "/logos/acg.webp" },
] as const;

export const trustBadges = [
  "Website + Lokale SEO",
  "Eigen AI-systemen",
  "Founder-led aanpak",
  "Den Haag · heel Nederland",
] as const;

/* ── 03 Probleem ── */
export const problem = {
  eyebrow: "Herken je dit?",
  h2: "Je levert goed werk. Online zie je dat niet terug.",
  intro:
    "De meeste bedrijven die vakwerk leveren, komen online te zwak over. Niet omdat het werk niet klopt, maar omdat de website niet is gebouwd om te overtuigen en gevonden te worden.",
  items: [
    {
      title: "De site oogt prima, maar de telefoon blijft stil.",
      body: "Bezoekers kijken rond en klikken weg. Er is geen duidelijke route naar contact.",
    },
    {
      title: "Klanten vinden je niet in Google.",
      body: "Op de zoekopdrachten die ze gebruiken sta je niet, of onder je concurrent.",
    },
    {
      title: "Je diensten zijn niet meteen duidelijk.",
      body: "Wat je doet en voor wie staat er niet scherp genoeg. Twijfel kost je de aanvraag.",
    },
    {
      title: "Je merk doet je vakmanschap tekort.",
      body: "Online lijk je kleiner dan je bent. Dat kost vertrouwen, en dus klussen.",
    },
  ],
  outro: "Herkenbaar? Dan zit er meer in je website dan er nu uitkomt.",
} as const;

/* ── 04 Voor wie · twee werelden, één methode ── */
export const voorWie = {
  eyebrow: "Voor wie",
  h2: "Voor bedrijven die al goed werk leveren, en online willen groeien.",
  intro:
    "Brandlift begrijpt vakbedrijven en servicebedrijven als geen ander. Maar we bouwen net zo graag voor visuele en premium bedrijven die professioneel en betrouwbaar willen overkomen.",
  bridgeLead: "Dezelfde beproefde methode, elke keer op maat voor jouw bedrijf.",
  bridge: "Ontdek De Brandlift Methode",
  panels: [
    {
      id: "vak",
      index: "01",
      label: "Vakbedrijven & servicebedrijven",
      desc: "Brandlift begrijpt vakbedrijven en servicebedrijven als geen ander.",
      items: [
        "Hoveniers",
        "Schilders",
        "Aannemers",
        "Installateurs",
        "Dakdekkers",
        "Elektriciens",
        "Loodgieters",
        "Renovatie- en bouwbedrijven",
        "Lokale servicebedrijven",
      ],
      photo: "/images/audience-vak.jpg",
      photoAlt: "Vakmensen aan het werk op een bouwplaats",
      proof: [
        { name: "Hovenier Eykelenboom", src: "/logos/eykelenboom.png" },
        { name: "R. van Esch Gevelrestauratie", src: "/logos/vanesch.png" },
        { name: "De Reizende Kwast", src: "/logos/reizende-kwast.png" },
      ],
      href: "/voor-wie/vakbedrijven",
      linkLabel: "Onze aanpak voor vakbedrijven",
    },
    {
      id: "premium",
      index: "02",
      label: "Premium & visuele bedrijven",
      desc: "We bouwen net zo graag voor visuele en premium bedrijven die professioneel en betrouwbaar willen overkomen.",
      items: ["Vastgoed", "Maritiem & jacht", "Interieurdesign", "Klinieken"],
      photo: "/images/audience-premium.jpg",
      photoAlt: "Superjacht voor anker aan een groene kustlijn",
      proof: [{ name: "RotorSwing Holland", src: "/logos/rotorswing.png" }],
      href: "/voor-wie/premium",
      linkLabel: "Bekijk de aanpak voor premium merken",
    },
    {
      id: "overig",
      index: "03",
      label: "Overige bedrijven",
      desc: "Val jouw bedrijf hier niet tussen? Geen probleem. Lever je goed werk en wil je online sterker overkomen, dan bouwen we er net zo graag voor.",
      items: ["Webshops", "Horeca", "Retail", "B2B-dienstverleners", "Praktijken & coaches"],
      photo: "/images/audience-overig.jpg",
      photoAlt: "Interieur van een eigentijdse lokale winkel",
      proof: [] as { name: string; src: string }[],
      note: "Twijfel je of het past? Eén groeigesprek geeft antwoord.",
      href: "/contact",
      linkLabel: "Bespreek jouw situatie",
    },
  ],
} as const;

/* ── 05 Hub van de hoofdcategorie Webdesign (SEO ronde 2, besluit 1 en 3) ──
   Core 30-contract: per eigen dienst een H3, 50 tot 100 woorden en precies
   één redactionele link omlaag. Ankers letterlijk uit
   seo-ronde-2/paginas.json ("/" interne_links_uit).
   `bordje` is het woord op het liftdisplay; het komt uit de eigen titel. */
export const webdesignHub = {
  eyebrow: "Webdesign · vijf diensten",
  kop: ["Webdesign in Den Haag,", "vijf diensten onder één dak."],
  // bron: gbp/inhoud.json dienst "Webdesign" (wij ontwerpen en bouwen zelf)
  intro:
    "We ontwerpen en bouwen zelf, dus er gaat niets verloren tussen ontwerp en oplevering. Hieronder staan de vijf diensten die bij een website horen. Elke dienst heeft een eigen pagina: de lift brengt je een verdieping lager.",
  verdiepingen: [
    {
      id: "website-laten-maken",
      bordje: "Nieuw",
      titel: "Website laten maken",
      // bron: gbp/inhoud.json "Website laten maken"; company-facts (3 tot 4 weken, teksten en lokale SEO inbegrepen)
      voor: "Een nieuwe website begint bij ons met je positionering: wat jou onderscheidt van de bedrijven om je heen. Die bepaalt de structuur, de boodschap en de route naar contact, nog voor er iets ontworpen wordt. Daarna ontwerpen en bouwen we zelf. De teksten en de lokale SEO zitten er standaard in, en meestal staat je site er binnen 3 tot 4 weken. Alles over een ",
      link: { anker: "strategische website laten maken", href: "/diensten/website-laten-maken" },
      na: " lees je op de pagina van die dienst.",
    },
    {
      id: "website-vernieuwen",
      bordje: "Vernieuwen",
      titel: "Website vernieuwen",
      // bron: gbp/inhoud.json "Website vernieuwen"
      voor: "Heb je al een website, maar levert hij weinig op? Dan bouwen we hem opnieuw op vanuit je positionering. Wat in Google al werkt, houden we: bestaande pagina's die bezoekers trekken krijgen een doorverwijzing, zodat je niets kwijtraakt van wat je al had. Zo past je site weer bij het bedrijf dat je nu bent. Lees hoe we ",
      link: { anker: "je bestaande website vernieuwen", href: "/diensten/website-vernieuwen" },
      na: ".",
    },
    {
      id: "landingspagina",
      bordje: "Eén pagina",
      titel: "Landingspagina laten maken",
      // bron: gbp/inhoud.json "Landingspagina laten maken"
      voor: "Een landingspagina is een losse pagina voor één dienst of één campagne. Hij heeft maar één doel, en dus één duidelijke actie die overal binnen handbereik is. Het formulier vraagt niet meer dan nodig, zodat invullen weinig moeite kost. Daardoor weet een bezoeker meteen wat hij bij jou kan doen. Bekijk wat een ",
      link: { anker: "losse landingspagina voor een campagne", href: "/diensten/landingspagina-laten-maken" },
      na: " inhoudt.",
    },
    {
      id: "websiteteksten",
      bordje: "Teksten",
      titel: "Websiteteksten",
      // bron: gbp/inhoud.json "Websiteteksten"; company-facts (teksten in de bouwprijs, Luca 27 nov)
      voor: "De teksten van je site schrijven we zelf, en ze zitten in de bouwprijs. Je hoeft dus niet zelf achter een leeg scherm te gaan zitten. We letten er vooral op dat binnen een paar seconden duidelijk is wat je doet, voor wie en waarom jij. Want een bezoeker die dat niet meteen ziet, klikt weg. Lees hoe we de ",
      link: { anker: "teksten voor je website", href: "/diensten/websiteteksten" },
      na: " schrijven.",
    },
    {
      id: "onderhoud-en-hosting",
      bordje: "Onderhoud",
      titel: "Onderhoud en hosting",
      // bron: gbp/inhoud.json "Website onderhoud en hosting"; company-facts (los maandabonnement, geen bedrag)
      voor: "Na de livegang houden we je site snel, veilig en up-to-date. Dat loopt via een klein maandabonnement voor hosting en onderhoud, los van de bouwprijs. Zo blijft je website werken zoals hij is opgeleverd, en weet je bij wie je terechtkunt als er iets moet veranderen. Lees wat er valt onder ",
      link: { anker: "onderhoud en hosting na livegang", href: "/diensten/website-onderhoud" },
      na: ".",
    },
  ],
} as const;

/* ── 05b De drie andere GBP-categorieën: één H2 per categorie, 50 tot 100
   woorden en één link naar de hub (Core 30 ref 02, signaal 4). ── */
export const categorieHubs = {
  eyebrow: "Ook onder dit dak",
  items: [
    {
      id: "lokale-seo",
      h2: "Lokale SEO en internetmarketing",
      // bron: gbp/inhoud.json "Lokale SEO" en "Doorlopende SEO"; company-facts (basis altijd inbegrepen)
      voor: "Een website die niemand vindt, levert niets op. Daarom zit de basis van lokale SEO in elk websiteproject: dienst- en plaatspagina's, gestructureerde data en een ingericht Google Bedrijfsprofiel. Zo word je gevonden op de klus die je wilt, in de regio waar je werkt. Wil je daarna doorgroeien, dan kan dat met doorlopende SEO. Lees meer over ",
      link: { anker: "lokale vindbaarheid in je regio", href: "/diensten/lokale-seo" },
      na: ".",
    },
    {
      id: "branding",
      h2: "Branding en grafisch ontwerp",
      // bron: gbp/inhoud.json "Branding"; lib/site.ts problem.items[3] (online kleiner dan je bent, kost vertrouwen)
      voor: "Veel goede bedrijven lijken online kleiner dan ze zijn, en dat kost vertrouwen. Branding maakt je bedrijf herkenbaar en geloofwaardig: van logo en kleuren tot beeldtaal en een merkgids, en dat alles doorvertaald naar je website. Zo zie je er op je bus, je drukwerk en je site hetzelfde uit. Bekijk wat er komt kijken bij een ",
      link: { anker: "logo, huisstijl en merkgids", href: "/diensten/branding" },
      na: ".",
    },
    {
      id: "conversie",
      h2: "Conversie en advies",
      // bron: gbp/inhoud.json "Conversie-optimalisatie" en "Website meten en verbeteren"
      voor: "Bezoekers heb je vaak al. De vraag is waarom ze geen contact opnemen. Conversie-optimalisatie geeft je site een heldere belofte, zichtbaar bewijs op de plek waar de twijfel ontstaat en een duidelijke route naar contact. We maken ook meetbaar wat er gebeurt, zodat je elke verbetering op cijfers kunt baseren. Lees hoe je ",
      link: { anker: "meer aanvragen uit bestaande bezoekers", href: "/diensten/conversie-optimalisatie" },
      na: " haalt.",
    },
  ],
} as const;

/* ── 06 Waarom Brandlift ── */
export const waarom = {
  eyebrow: "Waarom Brandlift",
  h2: "Verder dan mooi. Gebouwd om te presteren.",
  intro:
    "Een goedkope website is zo gemaakt. Een website die klanten oplevert vraagt om strategie. Daar zit het verschil.",
  benefits: [
    {
      title: "Strategie, SEO en conversie als basis",
      body: "Elke pagina is gebouwd op een doel, niet op een sjabloon.",
      wide: true,
      icon: "target",
    },
    {
      title: "Ervaring uit de Amerikaanse markt",
      body: "Aangescherpt in een van de meest competitieve online markten ter wereld.",
      wide: false,
      icon: "globe",
    },
    {
      title: "Eigen AI-systemen",
      body: "Sneller en scherper werken met eigen workflows voor research en kwaliteit, nooit als vervanging van strategie.",
      wide: false,
      icon: "chip",
    },
    {
      title: "Een partner, geen leverancier",
      body: "Je werkt direct met de persoon achter de strategie. Kort lijntje, echt meedenken.",
      wide: true,
      icon: "partners",
    },
    {
      title: "Premium uitstraling, praktische groei",
      body: "Ziet er serieus uit en levert tegelijk aanvragen op.",
      wide: false,
      icon: "gem",
    },
    {
      title: "Vakbedrijven door en door",
      body: "We weten wat jouw klant zoekt en wat hem over de streep trekt.",
      wide: false,
      icon: "tools",
    },
  ],
} as const;

/* ── 07 De Brandlift Methode ── */
export const methode = {
  eyebrow: "De Brandlift Methode",
  h2: "Van groeigesprek naar een website die klopt.",
  intro:
    "Geen website die toevallig werkt. Een vaste aanpak, stap voor stap, gebouwd op vindbaarheid, vertrouwen en conversie.",
  steps: [
    { n: "01", title: "Positionering", body: "We bepalen hoe je bedrijf sterker en betrouwbaarder overkomt dan de concurrent." },
    { n: "02", title: "Structuur", body: "Een heldere sitemap en paginastructuur, logisch voor bezoekers en zoekmachines." },
    { n: "03", title: "Branding", body: "De uitstraling gaat passen bij je kwaliteit, doelgroep en gewenste marktpositie." },
    { n: "04", title: "Lokale SEO", body: "Een sterke lokale basis, zodat diensten, locaties en zoekintentie goed worden afgedekt." },
    { n: "05", title: "Conversie", body: "Pagina's gericht op vertrouwen, duidelijkheid en actie, zodat bezoekers sneller contact opnemen." },
    { n: "06", title: "Techniek", body: "Snel, modern en schaalbaar gebouwd, met een custom CMS waar dat nodig is." },
    { n: "07", title: "Groei", body: "Na livegang uit te breiden met SEO, content, advertenties en verdere optimalisatie." },
  ],
  aiNote: "Versneld met eigen AI-systemen voor research, structuur en kwaliteit.",
  outro: "Benieuwd hoe dit er voor jouw bedrijf uitziet?",
} as const;

/* ── 08 Cases ── */
export const casesHead = {
  eyebrow: "Cases",
  h2: "Strategisch gebouwd. Niet alleen mooi gemaakt.",
  intro:
    "Voor elk bedrijf begon het bij dezelfde vraag: hoe kom je online net zo sterk over als in het echt?",
  allLabel: "Bekijk alle cases",
  allHref: "/cases",
} as const;

export const cases = [
  {
    id: "wurms",
    client: "Wurms Uitvaartzorg",
    sector: "Uitvaartzorg / stervensbegeleiding",
    challenge: "Bovenaan in de eigen wijk, maar daarbuiten onvindbaar, met een site zonder één pagina over een dienst.",
    direction: "Onderzoek, Google-profiel en 38 rustige pagina's in hun bestaande merk, gebouwd rond dag en nacht bereikbaar.",
    href: "/cases/wurms-uitvaartzorg",
    logo: "/logos/wurms.png",
    url: "wurmsuitvaartzorg.nl",
    photo: "/images/cases/wurms/site-home.jpg",
  },
  {
    id: "van-esch",
    client: "R. van Esch Gevelrestauratie",
    sector: "Gevelrestauratie / monumenten",
    challenge: "Goed te vinden op gevelrestauratie, maar onvindbaar op zijn specialisme: scheurherstel en knipvoeg.",
    direction: "Onderzoek, merkboek, Google-profiel en twintig pagina's die het vak uitleggen, met zijn eigen foto's.",
    href: "/cases/van-esch-gevelrestauratie",
    logo: "/logos/vanesch.png",
    url: "vaneschgevelrestauratie.nl",
    photo: "/images/cases/vanesch/site-home.jpg",
  },
  {
    id: "eykelenboom",
    client: "Hovenier Eykelenboom",
    sector: "Hoveniers / groenvoorziening",
    challenge: "Vakwerk dat lokaal te weinig werd gevonden en te weinig aanvragen opleverde.",
    direction: "Complete website met een lokale SEO-structuur per dienst, gebouwd op vindbaarheid.",
    href: "/cases/hovenier-eykelenboom",
    logo: "/logos/eykelenboom.png",
    url: "hoveniereykelenboom.nl",
    photo: "/images/macbook-only-bigger.jpg",
  },
  {
    id: "rotorswing",
    client: "RotorSwing Holland",
    sector: "Maritiem / jachttechniek",
    challenge: "Een technisch sterk product dat online niet de premium indruk maakte die het verdient.",
    direction: "Positionering als premium jachtmerk, met een adviestool die bezoekers naar de juiste stabilisator leidt.",
    /* Geen `href`: de casepagina is bewust verwijderd en wordt later
       opnieuw opgebouwd. RotorSwing blijft wel een echte klant, dus de
       kaart blijft staan - alleen niet meer klikbaar. */
    logo: "/logos/rotorswing.png",
    /* Live op rotorswing.com (Engelstalig) sinds de lancering; de NL- en
       DE-versie volgen. Geen "binnenkort live" meer (showcase 10 dec). */
    url: "rotorswing.com",
  },
  {
    id: "giorgi",
    client: "Giorgi & The Gents",
    sector: "Live muziek / bruiloften en bedrijfsfeesten",
    challenge: "Een nieuwe band zonder website, reviews of naam in Google, voor klanten die in twee seconden beslissen.",
    direction: "Onderzoek, merkboek en een snelle tweetalige site waarop je de band hoort voordat je boekt.",
    href: "/cases/giorgi-and-the-gents",
    logo: "/logos/giorgi.png",
    url: "giorgiandthegents.nl",
    photo: "/images/cases/giorgi/site-home.jpg",
  },
  {
    id: "de-reizende-kwast",
    client: "De Reizende Kwast",
    sector: "Schilders / afwerking",
    challenge: "Een ambachtelijk schildersbedrijf zonder website die het vakmanschap overtuigend liet zien.",
    direction: "Merkuitstraling en heldere dienstenstructuur die vertrouwen opbouwt en tot aanvragen leidt.",
    /* Geen `href`: de casepagina is bewust verwijderd en wordt later
       opnieuw opgebouwd. De site zelf staat wel live en is te bekijken
       via /voorbeelden. */
    logo: "/logos/reizende-kwast.png",
    url: "dereizendekwast-schilders.nl",
  },
] as const;

/* ── 09 CTA-band ── */
export const ctaBand = {
  h3: "Zie je jouw bedrijf hierin terug?",
  body: "In een gratis groei-analyse bekijken we je website en je Google-profiel, en laten we zien waar aanvragen blijven liggen.",
  cta: "Vraag je gratis groei-analyse aan",
  microcopy: "Gratis en vrijblijvend.",
} as const;

/* ── 10 Over Brandlift ── */
export const founder = {
  eyebrow: "Achter Brandlift",
  h2: "Geen anoniem bureau. Gewoon Luca, die je site zelf bouwt.",
  body: [
    "Brandlift is ontstaan uit ergernis. Te veel Nederlandse bureaus behandelen je als klantnummer 147: je praat met een accountmanager, je site verdwijnt in een wachtrij, en \"SEO\" betekent een rapportje met groene vinkjes dat niemand snapt, en dat je geen enkele klant oplevert.",
    "Bij ons is dat anders. Je praat direct met de persoon die je site ook echt ontwerpt, bouwt en oplevert. We leerden het vak in de Amerikaanse markt, waar je online meteen opvalt of verdwijnt, en combineren dat met een achtergrond in fotografie, branding en development. Geen vinkjes, maar SEO die er echt voor zorgt dat je gevonden wordt door mensen die klaar zijn om te bellen.",
    "Kort lijntje, eerlijk advies, en iemand die net zo graag wil dat het werkt als jij.",
  ],
  /* Uit de vervallen stadspagina (ARCHITECTUUR besluit 1). Geen jaartal.
     bron: brandlift-company-facts (Luca groeide op in de Bomenbuurt; vast
     team; Nederlands en Engels, vertalers voor andere talen) */
  lokaal: {
    kop: "Opgegroeid in de Bomenbuurt. Gebouwd voor Den Haag.",
    tekst:
      "Luca groeide op in de Bomenbuurt, en vanuit Den Haag bouwen we voor Haagse en Nederlandse bedrijven. We werken in het Nederlands en het Engels. Voor andere talen schakelen we professionele vertalers in, en dat is handig in een internationale stad als Den Haag.",
  },
  proof: "Zo bouwden we onder meer de nieuwe site voor Hovenier Eykelenboom in Den Haag.",
  quote: "Ik behandel jouw website zoals jij een klus aanpakt: doordacht, opgemeten en werkend opgeleverd.",
  points: [
    "Je spreekt de bouwer zelf, geen tussenlagen",
    "Aanpak uit de veeleisende Amerikaanse markt",
    "Fotografie, branding én development in één hand",
    "Gevestigd in Den Haag",
  ],
  ctaLabel: "Vraag je gratis groei-analyse aan",
} as const;

/* ── 11 Den Haag-blok: de homepage is eigenaar van Den Haag (besluit 1) ──
   Stadsdelen, wijken en omliggende plaatsen komen van de vervallen
   stadspagina (was cityPages["den-haag"]). /seo-den-haag leest de wijken
   ook hier. */
export const denHaag = {
  eyebrow: "Den Haag · heel Nederland",
  h2: "Gebouwd vanuit Den Haag. Gemaakt voor groei in heel Nederland.",
  // bron: vervallen stadspagina, sectie "Waarom een lokale website loont in Den Haag" (ingekort) + areasIntro
  body: "Haagse klanten zoeken lokaal: een bedrijf in hun eigen buurt dat betrouwbaar oogt en snel bereikbaar is. Daarom bouwen we je website met een lokale basis van dienstpagina's, locatiesignalen en een scherp Google Bedrijfsprofiel, zodat je verschijnt op het moment dat iemand in jouw wijk zoekt. We werken voor bedrijven in heel Den Haag, van het Centrum tot de kust en van Ypenburg tot Loosduinen.",
  gebieden: [
    {
      label: "Stadsdelen",
      namen: ["Centrum", "Escamp", "Haagse Hout", "Laak", "Leidschenveen-Ypenburg", "Loosduinen", "Scheveningen", "Segbroek"],
    },
    {
      label: "Wijken, onder meer",
      namen: ["Zeeheldenkwartier", "Benoordenhout", "Bezuidenhout", "Statenkwartier", "Archipelbuurt", "Duinoord", "Bomenbuurt", "Vogelwijk", "Mariahoeve", "Ypenburg", "Leidschenveen", "Wateringse Veld", "Kijkduin"],
    },
    {
      label: "Ook in de regio",
      namen: ["Delft", "Zoetermeer", "Rijswijk", "Leidschendam-Voorburg", "Westland", "Wassenaar"],
    },
  ],
  /* De homepage doet dienst als plaatsenhub (afwijking A-3): één bodylink
     naar de enige Haagse plaatspagina. Anker uit paginas.json. */
  seo: {
    voor: "Heb je al een website die technisch prima is, en wil je alleen beter gevonden worden in de stad? Dan is een nieuwe site vaak niet nodig. Bekijk dan ",
    link: { anker: "SEO voor Haagse bedrijven", href: "/seo-den-haag" },
    na: ".",
  },
  /* De vijf andere stadspagina's (bevroren, AUDIT besluit 6). Den Haag staat
     er niet meer bij: dat is deze pagina zelf. */
  steden: [
    { city: "Rotterdam", slug: "website-laten-maken-rotterdam" },
    { city: "Delft", slug: "website-laten-maken-delft" },
    { city: "Utrecht", slug: "website-laten-maken-utrecht" },
    { city: "Amsterdam", slug: "website-laten-maken-amsterdam" },
    { city: "Eindhoven", slug: "website-laten-maken-eindhoven" },
  ],
} as const;

/* De wijken los, voor /seo-den-haag. */
export const haagseWijken = denHaag.gebieden[1].namen;

/* ── 11b Prijsblok "Wat kost een website laten maken in Den Haag?" ──
   Bedragen staan hier NIET: het blok leest ze uit lib/calculator.ts. */
export const prijsDenHaag = {
  eyebrow: "Investering",
  kop: ["Wat kost een website", "laten maken in Den Haag?"],
  // bron: vervallen stadspagina r494 e.v.; brandlift-company-facts (hosting en onderhoud los; lokale SEO en teksten inbegrepen)
  intro:
    "Wat het precies wordt, hangt af van je doel, de omvang en de mate van maatwerk. Het soort website is de grootste knop. In elke website zitten strategie, teksten, een ontwerp dat vertrouwen wekt en een lokale SEO-basis. Hosting en onderhoud lopen apart via een maandbedrag.",
  bladTitel: "Prijsindicatie per soort website",
  inbegrepenKop: "Zit er altijd in",
  // bron: brandlift-company-facts (garantie: we werken gratis door tot je tevreden bent)
  garantie: "We werken door totdat je tevreden bent, zonder extra kosten.",
  noot: "Dit zijn indicaties. De exacte prijs hoor je nadat we je situatie hebben bekeken.",
  calculator: { voor: "Wil je het voor jouw bedrijf weten? ", anker: "Reken je eigen website door", href: "/website-kosten-calculator", na: " in de calculator." },
  gids: { voor: "Of ", anker: "lees wat de prijs van een website bepaalt", href: "/kennisbank/wat-kost-een-website-laten-maken", na: "." },
} as const;

/* ── 12 FAQ ── staat onderaan dit bestand (heeft caseEykelenboom nodig). */

/* ── 13 Slot-CTA ── */
/* Bron: app/contact/page.tsx r39-46 (wat we vooraf bekijken, een half uur,
   waar aanvragen blijven liggen); gbp/inhoud.json "Groei-analyse van je
   website" (vrijblijvend). Geen levertermijn (feitenvraag F1). */
export const finalCta = {
  eyebrow: "Gratis groei-analyse",
  h2: "Klaar om je website serieuzer voor je bedrijf te laten werken?",
  body: "We bekijken je website, je Google-profiel en wie er in je regio boven je staat. In een half uur hoor je waar aanvragen blijven liggen en welke aanpak logisch is. Geen salespitch.",
  steps: [
    "We bekijken je website en je Google-profiel",
    "We laten zien waar aanvragen blijven liggen",
    "Je krijgt een concrete aanpak, vrijblijvend",
  ],
} as const;

/* ── Kennisbank teasers (used on stub/kennisbank pages) ── */
export const articles = [
  {
    title: "Wat kost een website laten maken?",
    lead: "Welke keuzes de prijs bepalen: van strategie en design tot SEO, techniek en maatwerk.",
    href: "/kennisbank/wat-kost-een-website-laten-maken",
    tag: "Kosten",
  },
  {
    title: "Wat is lokale SEO?",
    lead: "Hoe lokale vindbaarheid werkt en waarom die begint bij je eigen website.",
    href: "/kennisbank/wat-is-lokale-seo",
    tag: "Lokale SEO",
  },
  {
    title: "Onze werkwijze",
    lead: "Van groeigesprek tot livegang: wat er in welke volgorde gebeurt.",
    href: "/werkwijze",
    tag: "Proces",
  },
] as const;

/* ── Over Brandlift (about page) ── */
export const aboutPage = {
  hero: {
    eyebrow: "Over Brandlift",
    h1Lines: ["Geen anoniem bureau.", "Wel het bureau dat je", "site zelf bouwt."],
    sub: "Achter elke Brandlift-website zit Luca Budgen, die je project persoonlijk ontwerpt, bouwt en oplevert. Kort lijntje, eerlijk advies, en iemand die net zo graag wil dat het werkt als jij.",
    cta: "Vraag je gratis groei-analyse aan",
  },
  origin: {
    eyebrow: "Waarom we bestaan",
    h2: "Ontstaan uit ergernis.",
    paras: [
      "Te veel Nederlandse bureaus behandelen je als klantnummer 147. Je praat met een accountmanager die je site nooit aanraakt, je project verdwijnt in een wachtrij, en na drie weken krijg je een SEO-rapportje met groene vinkjes dat niemand snapt, en dat geen enkele klant oplevert.",
      "Wij besloten het tegenovergestelde te bouwen. Geen tussenlagen, geen wachtrijen, geen rapportjes voor de vorm. Gewoon een bureau waar de persoon die je spreekt ook de persoon is die je site ontwerpt, bouwt en oplevert.",
    ],
    payoff: "Bij ons praat je direct met de bouwer. Geen vinkjes, wel resultaat.",
  },
  luca: {
    eyebrow: "Dit is Luca",
    h2: "De bouwer achter elke Brandlift-site.",
    blocks: [
      {
        n: "01",
        title: "Aangescherpt in de Amerikaanse markt",
        body: "Luca leerde het vak in een van de meest competitieve online markten ter wereld, waar je meteen opvalt of verdwijnt. Die lat gaat mee naar elk Nederlands project.",
      },
      {
        n: "02",
        title: "Strategie, beeld en techniek in één hand",
        body: "Een achtergrond in fotografie, branding én development betekent dat er niets verloren gaat tussen ontwerp en oplevering. Wat bedacht wordt, wordt ook zo gebouwd.",
      },
      {
        n: "03",
        title: "Founder-led, van begin tot eind",
        body: "Je spreekt geen accountmanager maar de bouwer zelf. Eén aanspreekpunt dat elk detail van je project kent, van het eerste gesprek tot livegang.",
      },
    ],
  },
  principles: {
    eyebrow: "Waar we in geloven",
    h2: "Vier principes. Eén doel: dat het werkt.",
    items: [
      {
        title: "Strategie voor mooi",
        believe: "Een site die er goed uitziet maar niets oplevert, is een dure brochure.",
        get: "Elke pagina begint bij een doel, en levert daaraan af.",
      },
      {
        title: "Eerlijk boven verkopen",
        believe: "Een lange offerte is geen strategie.",
        get: "Als iets niet nodig is, zeggen we het. Geen salespitch.",
      },
      {
        title: "Eén aanspreekpunt",
        believe: "Tussenlagen kosten tijd, geld en kwaliteit.",
        get: "De persoon die adviseert, bouwt ook. Kort lijntje.",
      },
      {
        title: "Gebouwd om gevonden te worden",
        believe: "SEO is geen rapportje met vinkjes.",
        get: "Vindbaarheid die klanten oplevert die klaar zijn om te bellen.",
      },
    ],
  },
  contrast: {
    eyebrow: "Wat ons anders maakt",
    h2: "Een typisch bureau, en hoe wij het doen.",
    themLabel: "Een typisch bureau",
    usLabel: "Brandlift",
    rows: [
      { them: "Je praat met een accountmanager", us: "Je praat met de bouwer zelf" },
      { them: "Een template met jouw logo erop", us: "Strategie en ontwerp per pagina" },
      { them: "Een SEO-rapport met groene vinkjes", us: "SEO die aanvragen oplevert" },
      { them: "Je project verdwijnt in een wachtrij", us: "Kort lijntje, snel schakelen" },
    ],
  },
  proof: {
    eyebrow: "Bewijs",
    h2: "Geen beloftes, maar werk dat het laat zien.",
    stat: {
      from: "2",
      to: "24",
      unit: "aanvragen p/m",
      caption: "Hovenier Eykelenboom, na de nieuwe site met lokale SEO-structuur",
    },
    ctaLabel: "Bekijk alle cases",
  },
  process: {
    eyebrow: "Zo werken we",
    line: "Elke site doorloopt dezelfde zeven stappen: van positionering tot groei. Geen improvisatie, wel een methode die zich bewezen heeft.",
    ctaLabel: "Ontdek de volledige werkwijze",
  },
  audience: {
    eyebrow: "Voor wie we bouwen",
    line: "Van hoveniers en installateurs tot jachttechniek en interieurdesign: we bouwen voor bedrijven die goed werk leveren en daar online sterker mee willen overkomen.",
    groups: ["Vakbedrijven & servicebedrijven", "Premium & visuele bedrijven", "Overige bedrijven"],
    ctaLabel: "Bekijk voor wie",
  },
  practical: {
    eyebrow: "Praktisch",
    h2: "Gevestigd in Den Haag. Werkt door heel Nederland.",
    body: "Ons kantoor staat in Den Haag, maar afstand speelt geen rol: de meeste samenwerking verloopt online, snel en zonder reistijd.",
  },
  slotCta: {
    h2: "Benieuwd wat we voor jouw bedrijf kunnen betekenen?",
    body: "We bekijken je website en je Google-profiel, en vertellen je in een half uur waar aanvragen blijven liggen. Gratis en vrijblijvend.",
    ctaLabel: "Vraag je gratis groei-analyse aan",
    micro: "Gratis en vrijblijvend. Geen salespitch.",
  },
} as const;

export const aboutFaqs = [
  {
    q: "Werk ik echt met Luca zelf, of met een accountmanager?",
    a: "Met Luca zelf. Brandlift heeft bewust geen tussenlagen: de persoon die je spreekt is ook de persoon die je site ontwerpt, bouwt en oplevert.",
  },
  {
    q: "Waar zit Brandlift?",
    a: "Ons kantoor staat in Den Haag, maar we bouwen voor bedrijven door heel Nederland. De meeste samenwerking verloopt online, snel en zonder reistijd.",
  },
  {
    q: "Is een klein bureau geen nadeel?",
    a: "Het is precies waarom klanten voor ons kiezen. Geen wachtrijen, geen ruis tussen afdelingen en niemand die je project half kent. Wel directe communicatie en iemand die elk detail overziet.",
  },
  {
    q: "Hebben jullie ervaring in mijn branche?",
    a: "We bouwden onder meer voor hoveniers, schilders, jachttechniek en zonne-energie. Belangrijker dan de branche is de aanpak: we verdiepen ons in jouw klant en bouwen daar de strategie omheen.",
    link: { label: "Bekijk onze cases", href: "/cases" },
  },
  {
    q: "Wat kost het om te starten?",
    a: "Dat hangt af van je doel en de omvang van het project. In een gratis groeigesprek van 30 minuten geven we een eerlijke indicatie, zonder verplichtingen.",
    link: { label: "Plan een groeigesprek van 30 minuten", href: "/contact" },
  },
] as const;

/* ── Google-reviews (echt, verbatim overgenomen) ── */
/* Score en aantal komen uit lib/google-stand.json. Dat bestand werkt de
   wekelijkse reviewcheck op de server bij (systeem/server/reviews-ophalen.py,
   maandag 07:00) via een PR. Nooit hier hard coderen. */
export const reviews = {
  /* Stand 7 dec 2026: 4,8 uit 17 reviews (DataForSEO). Hieronder alle 16
     reviews met vijf sterren, letterlijk. Nieuwe reviewteksten komen niet
     vanzelf: de server zet ze in vault klanten/brandlift-website/reviews. De ene review met één ster (17 nov, over een
     ongevraagde e-mail) staat niet op de site (Luca 24 nov), maar telt
     wel mee in score en aantal: die moeten gelijk zijn aan wat Google laat
     zien. Sebastiaan, Max, Maud, Rudy en Marcel staan vooraan: klanten uit de cases. */
  source: "Google",
  rating: googleStand.score,
  count: googleStand.aantal,
  items: [
    {
      /* Van de klant uit de case zelf. Woordelijk overgenomen van het
         Bedrijfsprofiel, inclusief de kleine letter in "google business
         profile" - een review corrigeren maakt het geen review meer. */
      name: "Sebastiaan Eykelenboom",
      role: "Hovenier Eykelenboom, Den Haag",
      stars: 5,
      text: "Wij, van Hovenier Eykelenboom uit Den Haag, hebben enkele fantastische diensten van Brandlift mogen ontvangen. Het google business profile is aangemaakt en geoptimaliseerd. We hebben de branding (logo; brandguide) met Brandlift gedaan en we hebben de gehele site door hen laten maken. We merken gigantisch veel verschil in aanvragen. Door met Brandlift samen te werken konden we groeien van een klein bedrijf, naar nu een bedrijf met personeel en meerdere lopende klussen naast elkaar. Ik kan ze van harte aanbevelen.",
    },
    {
      /* Van Max Groenen (JungleBookings), klant uit de Giorgi-case.
         Woordelijk van het Bedrijfsprofiel, inclusief "website's",
         "maakte wij" en "3(!!!)". De witregels staan erin omdat Max
         zijn review in alinea's schreef. */
      name: "Max Groenen",
      role: "JungleBookings, voor Giorgi & The Gents",
      stars: 5,
      text: "Het verkopen van muziek op een bruiloft of bedrijfsfeest is waar JungleBookings gespecialiseerd in is. Een website die, snel werkt, goed converteert en er geweldig uit ziet is voor het verkopen van een band of act heel erg belangrijk. De klant maakt een beslissing in 2 seconden om verder te kijken.\n\nEerder maakte wij zelf de website's via Wix, een tijdrovende klus met een middelmatige uitkomst. Voor de band Giorgi & the Gents wilden we het anders aanpakken. We namen contact op met Luca en konden dezelfde week nog een online intake met hem inplannen. Op basis van een korte (maar grondige) vragenlijst heeft Luca onderzoek gedaan in onze niche en gekeken wat werkt en wat niet. Het contact was heel prettig en vlot. Binnen 3(!!!) weken hadden wij een website waar we echt heel erg blij mee zijn. In de tussentijd hadden we nog wat extra features gevraagd zoals een Behind the Scenes pagina en dat was ook geen enkel probleem.\n\nLuca werkt snel, secuur en levert echt geweldig resultaat. Voor ons is dit vanaf nu een no brainer, een website die converteert als een malle is voor ons onbetaalbaar.\n\nZeker voor herhaling vatbaar!",
    },
    {
      name: "Maud Wachelder",
      role: "RotorSwing Holland",
      stars: 5,
      text: "Wij zijn RotorSwing, een Nederlands bedrijf gespecialiseerd in jachtstabilisatie. In deze specifieke nichemarkt is onze website meer dan een online overzicht: het is hét visitekaartje van ons bedrijf.\n\nVia een simpele vraag over SEO kwamen we in contact met Luca en niet veel later namen we het besluit om samen een volledig nieuwe website te bouwen. En WAUW! Het eindresultaat straalt exact uit wat we voor ogen hadden. Luca heeft de balans weten te vinden tussen de hoogwaardige techniek en het comfort dat onze systemen bieden. Geen standaard pagina’s vol techniek, maar een site die een beleving uitstraalt.\n\nDe samenwerking verliep vanaf het eerste moment super fijn. Heldere communicatie, houdt je continu goed op de hoogte van de voortgang en geeft heel duidelijk aan wat er nog nodig is.\n\nEr staat nu een website waar we ontzettend trots op zijn. Dankjewel Luca! Zeker een aanrader!!",
    },
    {
      /* 26 nov 2026, klant uit de case Van Esch. Letterlijk, met zijn
         eigen regelafbrekingen en "Kortom...een topbedrijf!". */
      name: "Rudy van Esch",
      role: "R. van Esch Gevelrestauratie, Liempde",
      stars: 5,
      text: "Brandlift heeft voor mijn bedrijf R. van Esch Gevelrestauratie uit Liempde (Noord-Brabant) een nieuwe website en huisstijl gemaakt. Tevens is mijn Google bedrijfsprofiel helemaal aangepast, zodat alles optimaal samenwerkt.\nHet contact met Luca was meteen vanaf de eerste kennismaking prettig, omdat hij goed luistert wat voor mij belangrijk is en wat ik wil bereiken met de nieuwe website.\nOok nadat de website klaar is, wordt er goed naar de feedback geluisterd zodat je 100% tevreden bent.\nKortom...een topbedrijf!",
    },
    {
      /* 4 dec 2026, klant Wurms Uitvaartzorg. Letterlijk, met zijn
         eigen alinea's. */
      name: "Marcel Wurms",
      role: "Wurms Uitvaartzorg, Den Haag",
      stars: 5,
      text: "Luca van Brandlift heeft voor ons familiebedrijf in Den Haag een nieuwe website gemaakt en alle teksten geschreven. We wilden een website waarop families meteen voelen wie we zijn en hoe we hen begeleiden bij een afscheid. Dat heeft hij mooi vertaald naar een warme, rustige site die echt bij ons past.\n\nDe samenwerking was heel prettig: Luca luisterde goed, dacht mee en gaf ons de ruimte om aan te geven wat we belangrijk vonden. Vooral de teksten voelen eigen, alsof we zelf aan het woord zijn. We zijn blij met het resultaat en raden Luca en Brandlift van harte aan. Bedankt, Luca!",
    },
    {
      /* 27 nov 2026. Letterlijk. */
      name: "Ruben Calabrese",
      role: "",
      stars: 5,
      text: "Via Brandlift een nieuwe website laten maken en het resultaat heeft echt mijn verwachtingen overtroffen. Ben zelf totaal niet thuis in dit soort dingen, maar ze hebben eigenlijk alles uit handen genomen en kwamen met ideeën waar ik zelf nooit op was gekomen. Je merkt aan alles dat ze weten wat ze doen en oog hebben voor de kleinste details. Ook het contact was gewoon heel prettig en persoonlijk. Ontzettend blij met het eindresultaat en zou ze zonder twijfel aanraden aan andere ondernemers!",
    },
    {
      name: "Charlotte Schuller",
      role: "Local Guide",
      stars: 5,
      text: "Heel blij met Brandlift! Ze hebben een prachtige website voor ons gebouwd die echt meer leads oplevert. Proces was heel soepel en communicatie was top.",
    },
    {
      name: "Joackim Bovyn",
      role: "",
      stars: 5,
      text: "Brandlift heeft voor ons zowel de website als de volledige rebranding verzorgd. We zijn erg tevreden met het eindresultaat. De nieuwe uitstraling past perfect bij ons bedrijf en de website ziet er professioneel, modern en overzichtelijk uit. De communicatie verliep prettig en er werd goed meegedacht over onze wensen. Zeker een aanrader voor bedrijven die hun merk en online uitstraling naar een hoger niveau willen tillen!",
    },
    {
      name: "Muznah Abrar",
      role: "",
      stars: 5,
      text: "Na jaren nauwelijks iets aan onze website te hebben gedaan, hebben we Brandlift gevraagd om alles opnieuw op te zetten. Het verschil is enorm. De website straalt veel meer vertrouwen uit en klanten geven regelmatig aan dat ze ons online hebben gevonden. Luca denkt goed mee, legt alles helder uit en komt zelf met slimme ideeën. Fijne samenwerking van begin tot eind",
    },
    {
      name: "iFinq Finn",
      role: "",
      stars: 5,
      text: "Heel blij met Brandlift! Ze hebben onze nieuwe website en huisstijl opgezet en we zijn super tevreden. Als bedrijf in Den Haag was het fijn om met een lokaal team te werken dat snapt wat er speelt in de regio. De site laadt snel, ziet er professioneel uit en we krijgen nu regelmatig aanvragen via Google. Duidelijke communicatie, snelle levertijd en ze denken echt mee met je business. Aanrader voor iedereen die op zoek is naar een webdesign bureau in Den Haag.",
    },
    {
      name: "Steven de Oude",
      role: "",
      stars: 5,
      text: "Wij hebben Brandlift ingeschakeld voor het vernieuwen van onze website en zijn erg tevreden met het resultaat. Vanaf het eerste contact werd er goed meegedacht over hoe we onze renovatieprojecten professioneel konden presenteren en meer aanvragen uit de regio Rotterdam konden genereren.\n\nDe communicatie verliep snel en duidelijk, afspraken werden nagekomen en aanpassingen werden netjes verwerkt. De nieuwe website ziet er modern uit, werkt goed op mobiel en past veel beter bij de kwaliteit van ons werk.\n\nWe merken dat potentiële klanten nu sneller vertrouwen in ons bedrijf hebben. Zeker een aanrader voor ondernemers die hun online uitstraling serieus willen verbeteren.",
    },
    {
      name: "Lo Bo",
      role: "Local Guide",
      stars: 5,
      text: "We waren al een tijdje toe aan een nieuwe website en zijn via via bij Brandlift terechtgekomen. Vanaf het begin verliep het contact prettig en werd er goed geluisterd naar wat voor ons als dakdekkersbedrijf belangrijk is!!\n\nDe website is duidelijk, professioneel en vooral makkelijk voor klanten om snel contact op te nemen. Ook onze projecten komen nu veel beter naar voren dan op onze oude site. Het is erg mooi geworden..\n\nFijne samenwerking, korte lijntjes en gewoon goed werk. We zijn erg blij met het resultaat.",
    },
    {
      name: "Jonathan Krispijn",
      role: "",
      stars: 5,
      text: "Ongekend goed. Super blij met de service.",
    },
    {
      name: "Alessandro Stinis",
      role: "",
      stars: 5,
      text: "Brandlift heeft voor ons een professionele website gemaakt die veel beter laat zien wie we zijn en wat we doen. Luca dacht goed mee over de structuur, uitstraling en teksten, waardoor de website niet alleen mooi is geworden, maar ook duidelijk en overtuigend voor klanten. De communicatie was prettig en alles werd netjes uitgelegd. Zeker een aanrader voor bedrijven die serieus online willen groeien.",
    },
    {
      name: "Marina Kuipers",
      role: "Local Guide",
      stars: 5,
      text: "Wat wij sterk vonden aan Brandlift is dat ze niet zomaar een website bouwen, maar echt meedenken over de strategie erachter. Luca keek naar hoe klanten onze diensten beoordelen, welke informatie belangrijk is en hoe de website vertrouwen moet opbouwen. Daardoor voelt de website veel doelgerichter dan wat we hiervoor hadden. Professioneel, duidelijk en prettig samenwerken.",
    },
    {
      name: "Josie Jackson",
      role: "",
      stars: 5,
      text: "Wij hebben Brandlift ingeschakeld voor SEO en zijn erg tevreden over de aanpak. Luca keek niet alleen naar zoekwoorden, maar ook naar de volledige structuur van de website, lokale vindbaarheid en hoe klanten online naar ons zoeken. Alles werd helder uitgelegd en praktisch aangepakt. Fijn om met iemand te werken die echt begrijpt hoe je beter zichtbaar wordt in Google.",
    },
  ],
} as const;

/* De Google-score als tekst ("4,7"), voor chips en lopende tekst. Komt
   altijd uit `reviews`, zodat er nergens een ander cijfer staat dan op
   Google. Aantal vijfsterrenreviews erbij voor "16 van de 17". */
export const reviewScore = reviews.rating.toFixed(1).replace(".", ",");
export const reviewsVijfSterren = reviews.items.filter((r) => r.stars === 5).length;

/* ── Service-hub: website laten maken (pillar) ── */
export const websiteHub = {
  eyebrow: "Website laten maken",
  h1: "Website laten maken die vertrouwen wekt en aanvragen oplevert",
  intro:
    "Een goedkope website is zo gemaakt. Een website die klanten oplevert vraagt om strategie, vindbaarheid en conversie. Wij bouwen websites als groeifundament, voor Nederlandse bedrijven die serieus online willen groeien.",
  updated: "2026-07-10",
  sections: [
    {
      h2: "Waarom een standaard website vaak niet genoeg is",
      body: "Veel websites zien er prima uit, maar missen structuur, vertrouwen en vindbaarheid. Bezoekers snappen niet meteen wat je doet, komen niet binnen via Google, en vinden geen duidelijke route naar contact. Het resultaat: een dure digitale brochure die te weinig aanvragen oplevert.",
    },
    {
      h2: "Wat je krijgt bij een website van Brandlift",
      body: "Geen los ontwerp, maar een compleet groeifundament. Elke pagina is gebouwd op een doel en afgestemd op hoe jouw klant zoekt, twijfelt en beslist.",
      points: [
        "Strategie en positionering: eerst het doel, dan het ontwerp",
        "Webdesign dat past bij de kwaliteit van je werk",
        "Copy en een heldere paginastructuur",
        "Lokale SEO-basis vanaf de fundering",
        "Conversiegerichte pagina's en CTA's",
        "Snelle, veilige en schaalbare techniek",
        "Meetbaar gemaakt, zodat je ziet wat werkt",
      ],
    },
    {
      h2: "Maatwerk website voor jouw bedrijf",
      body: "Maatwerk gaat bij ons niet alleen over code, maar over structuur, boodschap en de route die je bezoeker aflegt. Een zakelijke website op maat die klopt bij jouw markt, doelgroep en gewenste positie, in plaats van een sjabloon met jouw logo erop.",
    },
    {
      h2: "Lokale SEO vanaf de basis",
      body: "Beter gevonden worden begint bij je eigen website. We bouwen een sterke lokale basis met dienst- en locatiepagina's, interne links, schema en een scherp Google Bedrijfsprofiel, zodat de juiste klanten je vinden op het moment dat ze zoeken.",
      link: { label: "Meer over lokale SEO", href: "/diensten/lokale-seo" },
    },
    {
      h2: "Ontworpen voor meer aanvragen",
      body: "Vertrouwen, duidelijkheid en een logische route naar contact. Met bewijs, heldere diensten en conversiegerichte pagina's zetten we bezoekers om in aanvragen, niet alleen in bezoekers die weer wegklikken.",
    },
  ],
  faqs: [
    {
      q: "Wat kost een website laten maken?",
      a: "Dat hangt af van je doel, omvang en de mate van maatwerk. In een gratis groeigesprek geven we een eerlijke indicatie, zonder verplichtingen.",
      link: { label: "Lees wat een website kost", href: "/kennisbank/wat-kost-een-website-laten-maken" },
    },
    {
      q: "Hoe lang duurt het om een website te laten maken?",
      a: "Een gemiddeld traject loopt van enkele weken tot een paar maanden, afhankelijk van omvang en content. In het groeigesprek koppelen we een realistische planning aan jouw project.",
    },
    {
      q: "Is SEO inbegrepen bij een nieuwe website?",
      a: "Ja. Elke website bouwen we met een sterke lokale SEO-basis: structuur, dienst- en locatiepagina's, techniek en schema. Zo is je site vanaf livegang gebouwd om gevonden te worden.",
    },
    {
      q: "Maken jullie ook maatwerk websites?",
      a: "Ja. We werken niet met kant-en-klare sjablonen, maar bouwen je website op maat rond jouw strategie, doelgroep en boodschap.",
    },
    {
      q: "Kan Brandlift mijn bestaande website vernieuwen?",
      a: "Zeker. We kijken naar wat er staat, wat werkt en wat beter kan, en bouwen daarop verder of opnieuw, afhankelijk van wat het meeste oplevert.",
    },
  ],
} as const;

/* ── Case: Hovenier Eykelenboom (echte cijfers) ── */
export const caseEykelenboom = {
  slug: "hovenier-eykelenboom",
  client: "Hovenier Eykelenboom",
  sector: "Hoveniers / groenvoorziening",
  location: "Den Haag",
  url: "hoveniereykelenboom.nl",
  updated: "2026-07-10",
  metaTitle: "Case: Hovenier Eykelenboom - 2 naar 24 aanvragen",
  metaDescription:
    "Hoe Hovenier Eykelenboom uit Den Haag van 2 naar 24 aanvragen per maand ging met een complete website en lokale SEO-structuur per dienst en werkgebied.",
  h1: "Hovenier Eykelenboom: van 2 naar 24 aanvragen per maand",
  intro:
    "Vakwerk dat lokaal te weinig werd gevonden, opnieuw opgebouwd tot een website die per dienst en werkgebied vindbaar is, en het vakmanschap eindelijk laat zien.",
  image: "/images/macbook-only-bigger.jpg",
  imageAlt: "De website die Brandlift bouwde voor Hovenier Eykelenboom, getoond op een laptop",
  stat: { from: "2", to: "24", unit: "aanvragen p/m", label: "sinds livegang" },
  blocks: [
    {
      label: "De uitdaging",
      title: "Sterk vakwerk, zwakke online vindbaarheid",
      body: "Hovenier Eykelenboom levert al jaren hoogwaardig hoveniers- en groenwerk in Den Haag en omgeving. Online kwam dat niet terug: de oude website werd lokaal nauwelijks gevonden, liet het vakmanschap onvoldoende zien en leverde te weinig aanvragen op. Klanten die zochten naar een hovenier in hun wijk, kwamen bij de concurrent uit.",
    },
    {
      label: "De aanpak",
      title: "Complete website met een lokale SEO-structuur per dienst en werkgebied",
      body: "We bouwden de website opnieuw op als groeifundament. Een heldere structuur met aparte pagina's per dienst en per werkgebied, een scherpe merkuitstraling die past bij de kwaliteit van het werk, en een lokale SEO-basis met locatiesignalen, interne links en schema. Zo werd de site gebouwd om precies die Haagse klanten te bereiken die op zoek zijn naar een hovenier in hun buurt.",
    },
    {
      label: "Het resultaat",
      title: "Van 2 naar 24 aanvragen per maand",
      body: "Sinds livegang stroomt het aantal aanvragen structureel binnen: van 2 naar 24 per maand. De website wordt lokaal beter gevonden, oogt professioneler en zet bezoekers om in concrete aanvragen, precies het groeifundament dat het vakwerk verdient.",
    },
  ],
} as const;

/* ── Homepage-herbouw (homepage-audit-2026-12) ─────────────────────────
   Teksten van de nieuwe en samengevoegde secties. Alles komt uit bestaande
   bronnen; waar een regel nieuw is, staat dat erbij. */

/* BEWIJS · de Haagse case, de score en de reviews in één blok.
   - kop: titel van het caseblok op de vervallen stadspagina
     (ARCHITECTUUR besluit 1, tabel "Wat verhuist").
   - tekst: caseEykelenboom.intro. Het cijfer komt uit caseEykelenboom.stat.
   - anker: nieuw, staat in docs/ankerregister.md (H1).
   - uitgelicht: fragmenten worden NIET overgetypt. `van` en `tot` zijn het
     begin en het eind van het stuk; components/sections/Bewijs.tsx knipt
     het letterlijk uit de review en weigert te bouwen als het er niet in
     staat. Geen resultaatzinnen als fragment (Luca 11 dec). */
export const bewijs = {
  eyebrow: "Bewijs uit Den Haag",
  kop: ["Gebouwd voor een hovenier in Den Haag."],
  eenheid: "aanvragen per maand",
  link: { anker: "hoe deze Haagse hovenier groeide", voor: "Lees ", href: "/cases/hovenier-eykelenboom" },
  reviewsKop: "Klanten aan het woord. Woord voor woord van Google.",
  volledig: "Sebastiaan Eykelenboom",
  uitgelicht: [
    {
      naam: "Rudy van Esch",
      van: "Het contact met Luca was meteen",
      tot: "zodat je 100% tevreden bent.",
    },
    {
      naam: "Marcel Wurms",
      van: "De samenwerking was heel prettig:",
      tot: "alsof we zelf aan het woord zijn.",
    },
  ],
  meer: "Toon meer reviews",
  minder: "Toon minder",
} as const;

/* LUCA · de drie punten die een angst wegnemen (uit Waarom en het
   prijsblok), in de ik-vorm omdat deze sectie Luca zelf is (review 11 dec,
   MOET 1: kop en zin moesten dezelfde stem hebben). Inhoud gelijk aan
   waarom.benefits[3], prijsDenHaag.garantie en waarom.benefits[5]. */
export const founderZekerheden = [
  { titel: "Je spreekt mij direct", tekst: "Je werkt direct met mij, de persoon achter de strategie. Kort lijntje, echt meedenken." },
  { titel: "Ik werk door tot je tevreden bent", tekst: "Zonder extra kosten, tot de site staat zoals jij hem wilt." },
  { titel: "Ik ken vakbedrijven", tekst: "Ik weet wat jouw klant zoekt en wat hem over de streep trekt." },
] as const;

/* CONTACT · de ene plek waar de groei-analyse helemaal wordt uitgelegd.
   Stappen: lib/sjablonen/aanbod.ts (AANBOD_GROEI_ANALYSE.punten). */
export const contactHome = {
  spreekt: "Je spreekt mij",
  spreektTekst: "Je spreekt geen accountmanager maar de bouwer zelf.",
  stappenKop: "Zo werkt de groei-analyse",
} as const;

/* ── 12 FAQ homepage ──
   De zes bestaande vragen plus de vier Haagse vragen van de vervallen
   stadspagina; dubbele (kosten, alleen Den Haag) zijn samengevoegd.
   Het FAQPage-schema in app/page.tsx leest ditzelfde lijstje, dus zichtbare
   tekst en schema zijn woordelijk gelijk. */
const vanaf = new Intl.NumberFormat("nl-NL").format(SPECTRUM.min); // "1.500", uit lib/calculator.ts

export const faqs = [
  {
    // bron: lib/site.ts voorWie
    q: "Voor wie werkt Brandlift?",
    a: "Voor Nederlandse vakbedrijven en servicebedrijven die al goed werk leveren maar online nog niet sterk overkomen, en voor visuele en premium bedrijven die professioneel en betrouwbaar willen overkomen.",
  },
  {
    // bron: bestaande vraag (homepage-blueprint-v1)
    q: "Maakt Brandlift alleen websites, of ook branding en SEO?",
    a: "De kracht zit juist in de combinatie: website, branding, lokale SEO en conversie in één aanpak. Dat is De Brandlift Methode.",
  },
  {
    // bron: lib/calculator.ts (SPECTRUM.min); company-facts (lokale SEO en teksten inbegrepen, hosting los, garantie)
    q: "Wat kost een website laten maken in Den Haag?",
    a: `Een website bij ons begint vanaf ${vanaf} euro. De uiteindelijke prijs hangt af van je doel en de mate van maatwerk: van een sterke, compacte site tot een uitgebreide site met veel dienst- en locatiepagina's. In elke website zitten strategie, teksten, een lokale SEO-basis en een ontwerp dat vertrouwen wekt. Hosting en onderhoud lopen apart via een maandbedrag. En we werken door totdat je tevreden bent.`,
  },
  {
    // bron: bestaande vraag + vervallen stadspagina; company-facts (heel Nederland)
    q: "Werken jullie alleen voor bedrijven in Den Haag?",
    a: "Nee. We zitten in Den Haag, maar we bouwen voor bedrijven door heel Nederland, en uiteraard in de hele regio: van Delft en Rijswijk tot Zoetermeer en het Westland. De meeste samenwerking verloopt online, dus afstand speelt zelden een rol.",
  },
  {
    // bron: company-facts (meestal 3 tot 4 weken)
    q: "Hoe lang duurt het om een website te laten maken?",
    a: "Een website staat er meestal binnen 3 tot 4 weken, afhankelijk van de omvang en hoe snel content en feedback rond zijn. Vooraf koppelen we een concrete planning aan jouw project, zodat je weet waar je aan toe bent.",
  },
  {
    // bron: company-facts (Nederlands en Engels, vertalers voor andere talen)
    q: "Werken jullie ook voor Engelstalige of internationale bedrijven in Den Haag?",
    a: "Ja. We werken in het Nederlands en het Engels, en voor andere talen schakelen we professionele vertalers in. Dat is handig in een internationale stad als Den Haag: je website kan meertalig, met dezelfde lokale SEO-basis per taal.",
  },
  {
    // bron: case Hovenier Eykelenboom; het cijfer komt uit caseEykelenboom.stat en wordt hier niet overgetypt
    q: "Hebben jullie ervaring met Haagse bedrijven?",
    a: `Zeker. We bouwden onder meer de nieuwe website voor ${caseEykelenboom.client} in ${caseEykelenboom.location}, met een lokale SEO-structuur per dienst en werkgebied. Het resultaat: van ${caseEykelenboom.stat.from} naar ${caseEykelenboom.stat.to} aanvragen per maand sinds livegang.`,
    link: { label: "Bekijk de case", href: "/cases/hovenier-eykelenboom" },
  },
  {
    // bron: bestaande vraag (homepage-blueprint-v1)
    q: "Wat maakt een Brandlift-website anders?",
    a: "We kijken verder dan mooi design. Elke pagina is gebouwd op strategie, vindbaarheid en conversie, zodat je website meer aanvragen ondersteunt in plaats van alleen goed oogt.",
  },
  {
    // bron: lib/sjablonen/aanbod.ts AANBOD_GROEI_ANALYSE (punten, ondertitel, tweede). Geen levertermijn (F1 open).
    q: "Hoe start een traject?",
    a: "Met een gratis groei-analyse. We bekijken je website, je Google-profiel en wie er in je regio boven je staat. Je hoort waar aanvragen blijven liggen en wat wij eraan zouden doen, en we lopen het samen met je door in een gesprek van een half uur. Gratis en vrijblijvend. Wil je liever eerst even praten, dan plan je een groeigesprek.",
  },
] as const;
