import type { Artikel } from "@/lib/kennisbank/types";

/* ============================================================
   WordPress of maatwerk (blogpipeline artikel #2, schrijfronde 27 nov 2026;
   herschreven 4 dec 2026 op verzoek van Luca: "Voor die WordPress versus
   maatwerk-pagina is het wel heel belangrijk dat er wordt aangemoedigd om
   maatwerk te doen, want we kunnen gewoon een CMS bouwen." Het artikel is
   daarom geen neutrale vergelijking meer, maar een onderbouwd pleidooi voor
   maatwerk, met de beheeromgeving als antwoord op "dan kan ik zelf niks").

   Bronnen per claim:
   - WordPress begon in 2003 als fork van b2/cafelog, een "personal
     publishing system"; open source, gratis te gebruiken: wordpress.org/about
     (opgehaald 4 dec 2026)
   - cache-plug-ins (W3 Total Cache, WP Super Cache, Cache Enabler) die
     berichten en pagina's als statische bestanden bewaren en zo de server
     ontlasten: developer.wordpress.org, Performance > Cache (4 dec 2026)
   - WordPress draait op PHP en MySQL/MariaDB: wordpress.org/about/requirements
     (alleen in de bronnenlijst; de tekst zegt bewust niet "bij elke
     bezoeker", want dat staat in geen bron)
   - 38,2% van alle websites (57,2% van de sites met een bekend CMS):
     W3Techs, stand 4 dec 2026
   - 11.334 nieuwe kwetsbaarheden in 2025, 91% in plug-ins, 9% in thema's,
     6 in de kern (lage prioriteit); 46% zonder oplossing van de maker bij
     bekendmaking; "approximately half of high impact vulnerabilities get
     exploited within 24 hours": Patchstack, State of WordPress Security in
     2026 (whitepaper, opgehaald 4 dec 2026). Patchstack spreekt over het
     ecosysteem, daarom "rond WordPress"
   - plug-ins altijd bijwerken, ongebruikte plug-ins verwijderen, "old/outdated
     plugins" als ingang: developer.wordpress.org, "Hardening WordPress"
     (opgehaald 4 dec 2026)
   - 45% van de WordPress-sites haalt op mobiel de Core Web Vitals, "among the
     lowest-ranked"; pagebuilders "a major contributor to performance
     variation"; paginagewicht vooral door "themes, plugins, page builders,
     and third-party tools": HTTP Archive, Web Almanac 2025, hoofdstuk CMS
     (opgehaald 4 dec 2026)
   - "aligns with what our core ranking systems seek to reward": Google Search
     Central, Core Web Vitals (opgehaald 4 dec 2026)
   - eigen snelheidsmeting: vault systeem/blog/data/psi-wordpress-2026-12-04.json
     (alle runs per site). Lighthouse 13.6.0 lokaal, mobiel (standaard
     gesimuleerde trage 4G), 3 runs per homepage, mediaan; zes WordPress-sites
     van Nederlandse vakbedrijven (WordPress vastgesteld aan wp-content in de
     HTML), plus twee sites die wij bouwden: giorgiandthegents.nl en
     brandliftagency.nl. De openbare PageSpeed Insights-API weigerde op
     4 dec 2026 opnieuw met 429 (dagquotum), daarom lokaal met dezelfde
     Lighthouse-motor. Gemeten vanaf een verbinding in Indonesië: alle acht
     sites onder dezelfde omstandigheden, dus alleen onderling vergelijken.
     Spreiding: één WordPress-site (aannemer) 79/90/98. Gewicht: KiB uit
     Lighthouse, MB = KiB/1024, afgerond op één decimaal
   - Lighthouse-cijfers Giorgi & The Gents op de casepagina (29 sep 2026,
     mobiel 95, LCP 2,7 s): lib/cases/giorgi.ts; die meting staat apart
   - kant-en-klare HTML, beelden per schermformaat, geen scripts van derden
     zonder toestemming: `pijlers` in lib/cases/giorgi.ts (één site, daarom
     als voorbeeld van Giorgi geschreven, niet als regel voor elke site);
     geen kant-en-klare sjablonen, site op maat, "volledig maatwerk begint
     vanaf 5.000 euro", "Je bent eigenaar van je website, je domein en je
     content": FAQ op app/diensten/website-laten-maken
   - beheeromgeving: "met een custom CMS als je zelf dingen wilt kunnen
     aanpassen" (app/werkwijze, stap bouw) en "Waar dat zinvol is bouwen we
     een CMS zodat je teksten, foto's en projecten zelf kunt bijwerken, en
     bij de oplevering laten we zien hoe dat werkt" (FAQ app/werkwijze);
     Luca 4 dec 2026: "we kunnen gewoon een CMS bouwen"; "grootste argument
     voor WordPress": brief van Luca 4 dec
   - de 19 zoekresultaten, het AI-overzicht (incl. "Een kant-en-klaar thema
     of pagebuilder ... is goedkoper en sneller dan volledig maatwerk") en de
     bedragen in de SERP-tabel: vault
     systeem/blog/data/serp-wordpress-of-maatwerk-2026-11-27.json
     (DataForSEO, Den Haag, desktop, 27 nov 2026). Indeling: bureaus die
     WordPress-sites verkopen = 3, 6, 7, 9, 11, 13, 14, 16 (7 en 11 dezelfde
     pagina, dus zeven bureaus); prijs of levertijd in titel of omschrijving
     bij 6, 7/11, 9, 13, 14 = vijf van de zeven; hosting, vergelijkers,
     handleidingen = 1, 2, 5, 8, 10, 12, 15, 18, waarvan handleidingen of
     blogs om zelf te bouwen = 5, 8, 10, 12; overig = 4 (advertentiesite),
     17 (supportpagina 2016), 19 (offertesite)
   - prijzen van Brandlift: lib/calculator.ts (TYPE_OPTIONS), labels en
     omschrijving letterlijk; 3-4 weken, eigendom na betaling, hergebruik van
     technieken en onderdelen, hosting en onderhoud als losse opzegbare
     dienst, geen beloofde posities: app/algemene-voorwaarden
   - oude WordPress-site van zes pagina's, één pagina voor alle diensten, en
     het traject "rebrand, Google Bedrijfsprofiel, Core 30-structuur en
     website": app/cases/hovenier-eykelenboom (openbaar); 2 -> 24 aanvragen:
     de enige toegestane resultaatclaim (Luca 27 nov)
   - FAQ: 'Mensen vragen ook' uit dezelfde SERP; "wat kost een maatwerk
     website" heeft vertoningen in Search Console (gsc-2026-11-25.json)

   Bewust niet:
   - Van Esch: naam en Lighthouse-cijfers weggelaten (extra terughoudend,
     brief 4 dec); vervangen door Giorgi en de eigen vergelijkende meting
   - geen klantnaam bij de beheeromgeving, geen productnaam van het CMS,
     geen hostingpartij, geen prijs van de beheeromgeving, geen leertijd,
     geen belofte over hoe het beheerscherm eruitziet
   - geen claim dat maatwerk altijd sneller is, en geen toets van de eigen
     meting aan de 2,5 s van Google (gemeten vanuit Indonesië, lab-meting);
     wel het eerlijke minpunt dat onze eigen site even traag laadde als de
     snelste WordPress-site
   - geen oordeel over bureaus of mensen die WordPress gebruiken: de kritiek
     gaat over de bouwwijze (plug-ins, thema's, pagebuilders, updates)
   - geen bewering dat WordPress "gehackt wordt omdat het groot is" of
     andere oorzaken zonder bron
   - een bedrag voor onderhoud, hosting of losse wijzigingen: staat niet op
     de site, dus verwijzing naar de offerte
   - namen van aanbieders uit de SERP en van de gemeten vakbedrijven,
     klantcijfers, een oprichtingsjaar, het framework waarin wij bouwen
   ============================================================ */

export const wordpressOfMaatwerk: Artikel = {
  slug: "wordpress-of-maatwerk",
  titel: "WordPress website laten maken of maatwerk: wat past bij een vakbedrijf?",
  metaTitle: "WordPress website laten maken of maatwerk?",
  metaDescription:
    "WordPress website laten maken of maatwerk? Waarom wij een vakbedrijf maatwerk aanraden: plug-ins, updates en snelheid, en zelf aanpassen zonder WordPress.",
  lead:
    "Zoek je op een WordPress website laten maken, dan vraagt bijna geen enkel resultaat in titel of omschrijving of het wel WordPress moet zijn. Wij vinden die vraag de moeite waard. WordPress is groot geworden als systeem voor iedereen, maar een vakbedrijf heeft iets anders nodig: een snelle site die aanvragen oplevert en die je niet doorlopend hoeft bij te werken.",
  tag: "Proces",
  zoekterm: "wordpress website laten maken",
  gepubliceerd: "2026-12-04",
  bijgewerkt: "2026-12-04",
  concept: false,
  blokken: [
    {
      type: "antwoord",
      tekst:
        "Wil je een **WordPress website laten maken**, vergelijk het dan eerst met **maatwerk**: een site zonder thema, pagebuilder of plug-ins. Dat scheelt je updates en risico's, want 91% van de nieuwe lekken rond WordPress zat in 2025 in plug-ins. Het grootste argument voor WordPress, zelf teksten en foto's aanpassen, kan ook bij maatwerk, omdat wij er een beheeromgeving bij bouwen als je dat wilt.",
    },

    { type: "kop", id: "verschil", tekst: "Wat is het verschil tussen WordPress en maatwerk?" },
    {
      type: "alinea",
      tekst:
        "WordPress is een beheersysteem dat je gratis mag gebruiken. Een bureau kiest er een thema bij, vaak met een pagebuilder, en voegt functies toe met plug-ins: een formulier, een cookiemelding, een SEO-hulp, een plug-in die de site sneller moet maken. Elk van die onderdelen komt van een andere maker, dus elk heeft een eigen updateritme.",
    },
    {
      type: "alinea",
      tekst:
        "Bij maatwerk bouwen we de site zelf op, zonder thema of pagebuilder, en er gaat alleen in wat jouw pagina's gebruiken. Dat geldt bij ons voor elke site, ook voor een [nieuwe website van ons](/diensten/website-laten-maken) vanaf €1.500.",
    },
    {
      type: "alinea",
      tekst:
        "Let op het woord, want het wordt verschillend gebruikt. In onze calculator is \"Maatwerk website\" het type dat volledig op maat is, voor complexe wensen, vanaf €5.000. In dit artikel gaat het om de bouwwijze, en die is bij al onze sites hetzelfde.",
    },
    {
      type: "tabel",
      kop: ["", "WordPress met thema of pagebuilder", "Maatwerk zoals wij het bouwen"],
      rijen: [
        ["Zelf teksten en foto's aanpassen", "Ja, in de beheeromgeving van WordPress", "Ja, als je dat wilt: in een beheeromgeving die we erbij bouwen voor teksten, foto's en projecten"],
        ["Thema, pagebuilder en plug-ins", "Ja, elk van een andere maker", "Nee"],
        ["Onderhoud", "Het hele jaar door updates van WordPress, thema en plug-ins", "Geen plug-ins om bij te werken; de software waarop de site draait, houden wij bij via onderhoud"],
        ["Snelheid", "Afhankelijk van thema, pagebuilder en aantal plug-ins", "Afhankelijk van de bouwer: wat je niet gebruikt, hoeft niet mee te laden"],
        ["Nieuwe functie", "Vaak een extra plug-in", "Wordt erbij gebouwd, alleen voor wat jij nodig hebt"],
      ],
      bron: "WordPress: de eigen documentatie over beveiliging, updates en plug-ins. Maatwerk: hoe wij bouwen, zoals beschreven in onze werkwijze.",
    },

    { type: "kop", id: "verouderd", tekst: "Is WordPress verouderd?" },
    {
      type: "alinea",
      tekst:
        "Wij vinden van wel, en dat zeggen we niet omdat het systeem slecht gemaakt is. WordPress begon in 2003 als systeem om zelf online te publiceren, en het draait nu op 38,2% van alle websites. Maar groot is iets anders dan bij de tijd. Wat de kern niet doet, los je op met een plug-in of een thema, en zelfs voor snelheid noemt de eigen documentatie cache-plug-ins.",
    },
    {
      type: "alinea",
      tekst:
        "Daar zit het probleem: al die makers moeten hun eigen lekken dichten. Het beveiligingsbedrijf Patchstack telde in 2025 **11.334** nieuwe kwetsbaarheden rond WordPress. **91%** zat in plug-ins, 9% in thema's, en in WordPress zelf ging het om zes lichte gevallen. Bij 46% had de maker nog geen oplossing klaar toen het lek openbaar werd.",
    },
    {
      type: "tabel",
      kop: ["Wat Patchstack telde in 2025", "Uitkomst"],
      rijen: [
        ["Nieuwe kwetsbaarheden rond WordPress", "11.334"],
        ["Daarvan in plug-ins", "91%"],
        ["Daarvan in thema's", "9%"],
        ["In WordPress zelf", "6, allemaal met lage prioriteit"],
        ["Nog geen oplossing van de maker bij bekendmaking", "46%"],
        ["Van de zware lekken: deel dat binnen 24 uur wordt misbruikt", "ongeveer de helft"],
      ],
      bron: "Bron: Patchstack, State of WordPress Security in 2026, over het jaar 2025.",
    },
    {
      type: "alinea",
      tekst:
        "Wat betekent dat voor jou? Dat iemand je plug-ins bij moet houden, want WordPress schrijft zelf voor dat je ze altijd bijwerkt en verwijdert wat je niet gebruikt. Oude en verouderde plug-ins noemt de documentatie een bekende ingang voor aanvallen, en dat werk stopt niet, omdat er elk jaar nieuwe lekken bijkomen. Een site zonder plug-ins heeft die bron van lekken niet.",
    },

    { type: "kop", id: "zoekresultaten", tekst: "Wat vind je als je zoekt op \"wordpress website laten maken\"?" },
    {
      type: "alinea",
      tekst:
        "Wie dit intypt, lijkt de keuze voor WordPress al gemaakt te hebben. We vermoeden: omdat het de naam is die je overal hoort. We wilden weten of Google je bij die zoekopdracht nog helpt kiezen, dus legden we de resultaten vast.",
    },
    {
      type: "bewijs",
      label: "Zelf gemeten",
      titel: "19 resultaten, en één aanbod zonder WordPress",
      tekst:
        "Op 27 november 2026 legden we de eerste 19 resultaten vast voor \"wordpress website laten maken\", gezocht vanuit Den Haag. **Acht** resultaten komen van zeven bureaus die WordPress-sites verkopen, want één pagina staat er twee keer in. **Acht** komen van hostingbedrijven, vergelijkers en handleidingen om zelf te bouwen. De andere drie zijn een advertentiesite, een offertesite en een supportpagina uit 2016. Alleen op die advertentiesite biedt iemand een \"eigen CMS, geen WordPress\" aan. Alle andere resultaten gaan ervan uit dat je al gekozen hebt.",
      bron: "Bron: Google-resultaten voor \"wordpress website laten maken\", de eerste 19 resultaten, vanuit Den Haag, 27 november 2026 (via DataForSEO). Aanbieders bewust niet bij naam genoemd.",
    },
    {
      type: "tabel",
      kop: ["Positie in Google", "Wat het resultaat is", "Wat het belooft"],
      rijen: [
        ["2", "Hostingbedrijf, over zelf bouwen", "hosting vanaf $2,99 per maand"],
        ["4", "Advertentiesite", "twee advertenties: een site voor €199 in 48 uur, en een voor €499 met een eigen CMS"],
        ["6", "Bureau", "vanaf €2.500, een webshop vanaf €3.500"],
        ["7 en 11", "Bureau (dezelfde pagina, twee keer)", "vanaf €1.500, snel en met weinig plug-ins"],
        ["9", "Bureau", "€1.799 voor een site tot 10 pagina's"],
        ["12", "Blog over zelf bouwen", "€100 als je het zelf doet"],
        ["13", "Bureau", "in veertien dagen live"],
        ["14", "Bureau", "vanaf €1.499, in 7 dagen live"],
      ],
      bron: "Alle resultaten die in hun titel of omschrijving een bedrag of een levertijd noemen. De andere tien noemen geen van beide.",
    },
    {
      type: "alinea",
      tekst:
        "Twee dingen vallen op. Vijf van de zeven bureaus zetten een prijs of een levertijd in hun titel of omschrijving. En het AI-overzicht van Google, dat boven deze resultaten staat, noemt drie dingen om op te letten: eigendom, zelf kunnen beheren, en of SEO en snelheid zijn meegenomen. Op twee daarvan, snelheid en beheer, verschilt maatwerk het meest van WordPress, dus die lopen we hieronder na.",
    },

    { type: "kop", id: "snelheid", tekst: "Is een maatwerk website sneller dan WordPress?" },
    {
      type: "alinea",
      tekst:
        "Niet vanzelf, maar maatwerk mist wel de laag die WordPress-sites het vaakst vertraagt. De Web Almanac, het jaarrapport van HTTP Archive over hoe websites gebouwd zijn, ziet pagebuilders als een grote oorzaak van verschil in snelheid tussen WordPress-sites. Wat een pagina zwaar maakt, komt volgens hetzelfde rapport vooral van thema's, plug-ins, pagebuilders en scripts van anderen. Op mobiel haalt maar 45% van de WordPress-sites de Core Web Vitals, de grenzen van Google voor laden, reageren en stabiliteit, en daarmee hoort WordPress bij de laagst scorende systemen.",
    },
    {
      type: "alinea",
      tekst:
        "Wij bouwen pagina's zo dat er zo weinig mogelijk hoeft te laden. Bij Giorgi & The Gents staat elke pagina al als HTML klaar, zijn de beelden per schermformaat uitgesneden en laden scripts van anderen pas na toestemming. Of dat ook tegen WordPress opweegt, wilden we niet zomaar beweren. Dus maten we het naast WordPress-sites van vakbedrijven.",
    },
    {
      type: "bewijs",
      label: "Eigen meting",
      titel: "Zes WordPress-sites van vakbedrijven: 66 tot 90. Twee sites van ons: 93 en 100",
      tekst:
        "Op 4 december 2026 maten we met Lighthouse, het meetprogramma dat Google zelf maakt, de homepage van zes WordPress-sites van Nederlandse vakbedrijven op mobiel. Ze scoorden van **66 tot 90**. Twee sites die wij bouwden, scoorden onder dezelfde omstandigheden **93 en 100**. In gewicht liepen de WordPress-sites ver uiteen: drie wogen 3 MB of meer, één woog net zo weinig als de onze. Zes sites is een kleine steekproef, dus lees het als een voorbeeld en niet als wet.",
      bron: "Bron: eigen meting met Lighthouse 13.6, mobiel, op 4 december 2026, drie keer per site, de middelste uitkomst telt. De uitkomsten wisselden per keer: bij twee WordPress-sites liep het meer dan 15 punten uiteen. Zes WordPress-sites van Nederlandse vakbedrijven (een hovenier, drie bouwbedrijven, een dakdekker en een klusbedrijf), gekozen uit gewone zoekresultaten en niet op snelheid, bewust zonder naam. Ter vergelijking twee sites die wij bouwden: Giorgi & The Gents en onze eigen site. Dat zijn geen sites van vakbedrijven.",
    },
    {
      type: "tabel",
      kop: ["Gemeten op 4 december 2026, mobiel", "Score", "Grootste onderdeel in beeld", "Gewicht van de pagina"],
      rijen: [
        ["Giorgi & The Gents (door ons)", "100", "1,1 s", "0,6 MB"],
        ["Onze eigen site", "93", "3,1 s", "0,7 MB"],
        ["WordPress: hovenier", "90", "3,3 s", "3,8 MB"],
        ["WordPress: aannemer", "90", "3,6 s", "0,7 MB"],
        ["WordPress: aannemer, renovatie", "89", "3,5 s", "3,0 MB"],
        ["WordPress: dakdekker", "87", "3,1 s", "1,0 MB"],
        ["WordPress: bouwbedrijf", "69", "5,1 s", "4,0 MB"],
        ["WordPress: klusbedrijf", "66", "7,6 s", "1,2 MB"],
      ],
      bron: "Score = de snelheidsscore van Lighthouse, van 0 tot 100. Grootste onderdeel = Largest Contentful Paint, het moment waarop het grootste onderdeel van de pagina in beeld staat. Gemeten vanaf één verbinding buiten Nederland, voor alle sites gelijk: vergelijk de sites dus onderling, niet met de grens van Google. Op de casepagina van Giorgi & The Gents staat een eerdere meting onder andere omstandigheden.",
    },
    {
      type: "alinea",
      tekst:
        "Een eerlijk minpunt hoort erbij. Ook onze eigen site had 3,1 seconden nodig voor het grootste onderdeel, even lang als de snelste WordPress-site uit de meting. Maatwerk is dus niet vanzelf snel. Het verschil is dat we zo'n vertraging zelf kunnen opsporen en aanpassen, zonder te wachten op de maker van een thema of plug-in.",
    },
    {
      type: "alinea",
      tekst:
        "Waarom telt dit voor een vakbedrijf? Google schrijft zelf dat goede Core Web Vitals, samen met de rest van de paginabeleving, aansluiten bij wat zijn rankingsystemen willen belonen. Een hoge score levert je geen plek bovenaan op, maar een trage site kan je bezoekers kosten die al op weg waren naar je formulier. Hoe zo'n traject er van begin tot eind uitziet, lees je in de [case van Giorgi & The Gents](/cases/giorgi-and-the-gents).",
    },
    {
      type: "letop",
      titel: "Meet het zelf, bij elk bureau",
      tekst:
        "Vraag een bureau naar twee sites die het dit jaar heeft gebouwd. Plak die adressen in [PageSpeed Insights](https://pagespeed.web.dev) en kijk naar de mobiele score. Dat kost je vijf minuten en het zegt meer dan elke belofte op een offerte, ook die van ons.",
    },

    { type: "kop", id: "zelf-aanpassen", tekst: "Kan ik een maatwerk website zelf aanpassen?" },
    {
      type: "alinea",
      tekst:
        "Ja. Dat is het grootste argument voor WordPress: \"daar kan ik tenminste zelf iets veranderen\". Maar dat kan bij maatwerk ook, want wij bouwen er een eigen beheeromgeving bij als je dat wilt. Daarin werk je je teksten, foto's en projecten bij, en bij de oplevering laten we zien hoe dat werkt.",
    },
    {
      type: "alinea",
      tekst:
        "Het verschil met WordPress zit in wat er niet in staat. Thema-instellingen, pagebuilderblokken en plug-inmeldingen vind je er niet, omdat de site die niet heeft. Wil je het liever niet zelf doen, dan passen wij het aan via onderhoud.",
    },

    { type: "kop", id: "kosten", tekst: "Wat kost een WordPress website laten maken, en wat kost maatwerk?" },
    {
      type: "alinea",
      tekst:
        "Zonder thema bouwen klinkt duur. Het AI-overzicht van Google zegt zelfs dat een kant-en-klaar thema of pagebuilder goedkoper is dan volledig maatwerk, en voor ons type volledig maatwerk klopt dat. Maar onze Eenvoudige website en Website voor vakbedrijf zijn ook zonder thema gebouwd, en ze beginnen rond hetzelfde bedrag als de WordPress-bureaus in de zoekresultaten. De tabel zet het naast elkaar.",
    },
    {
      type: "tabel",
      kop: ["", "Bouwprijs", "Bron"],
      rijen: [
        ["WordPress laten maken", "€500 - €6.000", "AI-overzicht van Google bij deze zoekopdracht"],
        ["WordPress bij de bureaus in de zoekresultaten", "vanafprijzen tussen €1.499 en €2.500", "posities 6, 7, 9 en 14"],
        ["Bij ons: Eenvoudige website, zonder thema gebouwd", "€1.500 - €2.500", "onze calculator"],
        ["Bij ons: Website voor vakbedrijf, zonder thema gebouwd", "€2.000 - €3.500", "onze calculator"],
        ["Bij ons: Maatwerk website, volledig op maat voor complexe wensen", "€5.000 - €8.000+", "onze calculator"],
      ],
      bron: "Zoekresultaten vastgelegd op 27 november 2026. Posities 6, 7 en 14 noemen een vanafprijs, positie 9 een pakketprijs voor een site tot 10 pagina's. Onze bedragen zijn indicaties voor de eenmalige bouw, exclusief btw.",
    },
    {
      type: "alinea",
      tekst:
        "Het verschil zit in wat er daarna komt. Bij WordPress horen volgens hetzelfde AI-overzicht doorlopende kosten voor domein, hosting, SSL, back-ups, plug-inlicenties en updates. Bij maatwerk blijven domein, hosting en onderhoud, maar de kosten voor plug-ins vallen weg. Wil je de bouwprijs per type naast elkaar zien, lees dan [wat een website laten maken kost](/kennisbank/wat-kost-een-website-laten-maken).",
    },

    { type: "kop", id: "wanneer-wordpress", tekst: "Wanneer kun je beter bij WordPress blijven?" },
    {
      type: "alinea",
      tekst:
        "Voor een nieuwe site van een vakbedrijf raden we WordPress niet aan. Toch is overstappen niet altijd nodig. Heb je al een WordPress-site die goed draait, aanvragen oplevert en iemand die de updates bijhoudt, dan is bijwerken vaak verstandiger dan opnieuw beginnen. En wil je echt alles zelf bouwen, met plug-ins die je zelf uitkiest, dan is WordPress daarvoor gemaakt.",
    },

    { type: "kop", id: "wanneer-maatwerk", tekst: "Wanneer past maatwerk beter bij een vakbedrijf?" },
    {
      type: "alinea",
      tekst:
        "Zodra je site vooral aanvragen moet opleveren en je er zelf weinig tijd in wilt steken. Veel vakmensen die wij spreken, willen geen website beheren, maar willen dat de telefoon gaat. Daar past een site bij zonder plug-ins die om updates vragen, en waarvan de bouwer zelf aan de snelheid kan sleutelen. Voor dat doel bouwen wij [websites voor vakbedrijven](/voor-wie/vakbedrijven).",
    },
    {
      type: "alinea",
      tekst:
        "Hovenier Eykelenboom had een WordPress-site van zes pagina's, waarvan één alle diensten moest dragen. Ook in WordPress kun je per dienst een pagina maken, maar bij ons begint de opbouw bij jouw diensten en je werkgebied, niet bij een sjabloon. Na het hele traject, met een nieuw merk, een ingericht Google-profiel en een nieuwe site, ging Eykelenboom **van 2 naar 24 aanvragen per maand**. Geen belofte voor elk bedrijf, wel het hele verhaal in de [verhaal achter de groei van Eykelenboom](/cases/hovenier-eykelenboom).",
    },

    { type: "kop", id: "vragen", tekst: "Welke vragen stel je aan een bureau, welk systeem het ook wordt?" },
    {
      type: "alinea",
      tekst:
        "Met deze vijf vragen wordt elke offerte vergelijkbaar, of er nu WordPress op staat of maatwerk. Ze gaan niet over techniek, maar over wat jij na de oplevering in handen hebt.",
    },
    {
      type: "lijst",
      genummerd: true,
      items: [
        "**Van wie is de site na betaling?** Ook het domein, de teksten en de code.",
        "**Wat kan ik zelf aanpassen**, en wat kost het als jullie het doen?",
        "**Hoeveel plug-ins draaien er, en wie houdt ze bij?** Vraag ook wat dat per maand kost.",
        "**Welke twee sites bouwden jullie het afgelopen jaar?**",
        "**Wie schrijft de teksten**, en zit vindbaarheid in de prijs?",
      ],
    },

    { type: "kop", id: "wat-zit-erin", tekst: "Wat zit er bij ons in, en wat niet?" },
    {
      type: "alinea",
      tekst:
        "We leggen onszelf langs dezelfde lat, vraag voor vraag. Eén: na betaling zijn de website, de teksten, de merkmiddelen en je domein van jou. Voor de code geldt een voorbehoud dat in onze voorwaarden staat, want technieken en onderdelen die we niet speciaal voor jou ontwikkelden, mogen we ook voor andere klanten gebruiken.",
    },
    {
      type: "alinea",
      tekst:
        "Twee: wil je zelf teksten, foto's en projecten bijwerken, dan bouwen we de beheeromgeving van hierboven (wat die kost, staat in je offerte), en de rest passen wij aan via onderhoud. Drie: omdat er geen plug-ins zijn, hoeft niemand die bij te houden. Hosting en onderhoud zijn losse diensten, per maand opzegbaar, met het bedrag in je offerte.",
    },
    {
      type: "alinea",
      tekst:
        "Vier: Giorgi & The Gents staat in de meting hierboven, dus die kun je zelf nameten, net als de andere sites in onze cases. Vijf: de teksten schrijven wij, en de basis voor lokale vindbaarheid zit in de bouwprijs. Doorlopend werken aan je posities is apart, en een plek in Google beloven we niet.",
    },
    {
      type: "alinea",
      tekst:
        "Een site staat er meestal binnen 3 tot 4 weken, en die weken staan beschreven in onze [werkwijze van groeigesprek tot livegang](/werkwijze). Wat jouw site kost, rekent de [calculator met onze bouwprijzen](/website-kosten-calculator) in een minuut uit.",
    },
  ],
  faq: [
    {
      q: "Wat kost een maatwerk website?",
      a: "Bij ons is elke site op maat gebouwd, zonder thema of pagebuilder: een Eenvoudige website vanaf €1.500 en een Website voor vakbedrijf van €2.000 tot €3.500. Wat de calculator een Maatwerk website noemt, volledig op maat voor complexe wensen, kost €5.000 tot €8.000 of meer. De teksten zitten in de bouwprijs.",
    },
    {
      q: "Kun je zelf een WordPress website maken?",
      a: "Ja. WordPress is gratis te gebruiken, en vier van de 19 zoekresultaten die wij vastlegden zijn handleidingen of blogs om zelf te bouwen. Reken wel je eigen uren mee, en de vraag wie daarna de plug-ins bijhoudt en of de site ook gevonden wordt.",
    },
    {
      q: "Wie kan mij helpen met WordPress?",
      a: "Draait je WordPress-site goed en zoek je alleen onderhoud, dan is een WordPress-specialist de logische keuze. Twijfel je of de site nog bij je bedrijf past, dan kijken wij in een groeigesprek naar wat er staat. We zeggen dan eerlijk of bijwerken genoeg is of dat een nieuwe site op maat meer oplevert.",
    },
    {
      q: "Is WordPress slecht voor SEO?",
      a: "Niet op zich. De opbouw van je pagina's, je teksten en je Google-bedrijfsprofiel tellen meer dan het systeem waarop de site draait. Snelheid telt ook mee, en daar zit het risico: volgens de Web Almanac 2025 haalt op mobiel maar 45% van de WordPress-sites de Core Web Vitals van Google. Een zware pagebuilder of veel plug-ins kunnen je daar punten kosten.",
    },
  ],
  bronnen: [
    { label: "Patchstack: State of WordPress Security in 2026 (kwetsbaarheden in 2025)", url: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/" },
    { label: "HTTP Archive, Web Almanac 2025: hoofdstuk CMS (Core Web Vitals per systeem, pagebuilders)", url: "https://almanac.httparchive.org/en/2025/cms" },
    { label: "W3Techs: gebruik van WordPress (stand 4 december 2026)", url: "https://w3techs.com/technologies/details/cm-wordpress" },
    { label: "WordPress-documentatie: Hardening WordPress (updates en plug-ins)", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" },
    { label: "WordPress-documentatie: cache en cache-plug-ins", url: "https://developer.wordpress.org/advanced-administration/performance/cache/" },
    { label: "WordPress.org: geschiedenis en open source", url: "https://wordpress.org/about/" },
    { label: "WordPress.org: serververeisten (PHP en database)", url: "https://wordpress.org/about/requirements/" },
    { label: "Google Search Central: Core Web Vitals en de zoekresultaten", url: "https://developers.google.com/search/docs/appearance/core-web-vitals?hl=nl" },
    { label: "Eigen Lighthouse-meting van zes WordPress-sites van vakbedrijven en twee eigen sites, mobiel, 4 december 2026" },
    { label: "Google-zoekresultaten voor \"wordpress website laten maken\", de eerste 19 resultaten en het AI-overzicht, vanuit Den Haag, 27 november 2026 (via DataForSEO)" },
    { label: "Case Giorgi & The Gents", url: "https://brandliftagency.nl/cases/giorgi-and-the-gents" },
    { label: "Werkwijze van Brandlift: bouw en beheeromgeving", url: "https://brandliftagency.nl/werkwijze" },
    { label: "Brandlift-kostencalculator: prijsbanden", url: "https://brandliftagency.nl/website-kosten-calculator" },
    { label: "Algemene voorwaarden van Brandlift: eigendom, termijnen, hosting en garantie", url: "https://brandliftagency.nl/algemene-voorwaarden" },
    { label: "Case Hovenier Eykelenboom", url: "https://brandliftagency.nl/cases/hovenier-eykelenboom" },
  ],
  volgendeStap: {
    label: "Plan een gratis groeigesprek",
    href: "/contact",
    tekst: "Twijfel je tussen je WordPress-site bijwerken en opnieuw bouwen op maat? In 30 minuten kijken we naar wat er nu staat en wat je site moet opleveren. Daarna weet je welke route het meest oplevert.",
  },
  gerelateerd: ["wat-kost-een-website-laten-maken", "/kennisbank/wat-is-lokale-seo"],
};
