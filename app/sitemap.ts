import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/metadata";
import { liveArtikelen } from "@/content/kennisbank";
import { rudy } from "@/lib/cases/vanesch";

/* Alle indexeerbare routes.

   lastModified stond hier op `new Date()`, dus élke URL beweerde bij elke
   deploy dat hij die dag gewijzigd was. Dat maakt het signaal waardeloos:
   als alles altijd nieuw is, is niets nieuw. Nu staat er per pagina de datum
   die ook in de byline op de pagina zelf staat, zodat sitemap en zichtbare
   inhoud hetzelfde zeggen.

   Bij het bijwerken van een pagina: pas de UPDATED-constante op die pagina
   aan én de datum hieronder.

   NIET in deze lijst, en dat hoort zo: /sjabloon-preview/* (de demopagina's
   van de sjablonen DienstPagina en BranchePagina; noindex en in robots.ts
   uitgesloten). Een echte dienst- of branchepagina zet je hier wel bij. */

/* SEO-ronde 2 (3 dec 2026): de stadspagina Den Haag is eruit (301 naar /),
   de nieuwe dienst- en branchepagina's en /groei-analyse erin, en de datum
   van de gewijzigde pagina's bijgewerkt (seo-ronde-2 REDIRECTS-EN-NAV §3).
   Merkstrategie en positionering en aannemers en bouwbedrijven staan er
   niet in: die worden in deze ronde niet gebouwd. Een adres komt hier pas
   bij als de pagina live gaat. */
const DATES: Record<string, string> = {
  "/": "2026-12-03",
  "/diensten": "2026-12-03",
  "/diensten/website-laten-maken": "2026-12-03",
  "/diensten/website-vernieuwen": "2026-12-03",
  "/diensten/landingspagina-laten-maken": "2026-12-03",
  "/diensten/websiteteksten": "2026-12-03",
  "/diensten/website-onderhoud": "2026-12-03",
  "/diensten/lokale-seo": "2026-12-03",
  "/diensten/google-bedrijfsprofiel-optimaliseren": "2026-12-03",
  "/diensten/technische-seo": "2026-12-03",
  "/diensten/seo-uitbesteden": "2026-12-03",
  "/diensten/branding": "2026-12-03",
  "/diensten/logo-laten-maken": "2026-12-03",
  "/diensten/huisstijl-laten-maken": "2026-12-03",
  "/diensten/conversie-optimalisatie": "2026-12-03",
  "/groei-analyse": "2026-12-03",
  "/website-kosten-calculator": "2026-07-16",
  "/website-laten-maken-rotterdam": "2026-07-13",
  "/website-laten-maken-eindhoven": "2026-07-13",
  "/website-laten-maken-utrecht": "2026-07-13",
  "/website-laten-maken-amsterdam": "2026-07-13",
  "/website-laten-maken-delft": "2026-07-13",
  "/seo-den-haag": "2026-12-03",
  "/cases": "2026-12-05",
  "/cases/wurms-uitvaartzorg": "2026-12-05",
  "/cases/hovenier-eykelenboom": "2026-07-10",
  "/cases/giorgi-and-the-gents": "2026-09-29",
  "/cases/van-esch-gevelrestauratie": "2026-12-07",
  "/voorbeelden": "2026-07-13",
  "/voor-wie": "2026-07-17",
  "/voor-wie/vakbedrijven": "2026-12-03",
  "/voor-wie/hoveniers": "2026-12-03",
  "/voor-wie/schilders": "2026-12-03",
  "/voor-wie/gevel-en-restauratie": "2026-12-03",
  "/voor-wie/premium": "2026-07-17",
  "/werkwijze": "2026-07-30",
  "/over-brandlift": "2026-07-13",
  "/contact": "2026-12-03",
  "/kennisbank": "2026-08-04",
  "/kennisbank/wat-is-lokale-seo": "2026-07-13",
  "/privacybeleid": "2026-12-03",
  "/algemene-voorwaarden": "2026-07-10",
};

export default function sitemap(): MetadataRoute.Sitemap {
  /* absoluteUrl() is dezelfde functie die de canonical bouwt, zodat de
     sitemap-URL en de canonical van een pagina letterlijk gelijk zijn.
     Dat ging eerder mis op de homepage: canonical zonder slash,
     sitemap met slash - voor Google twee URL's. */
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
  ): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: new Date(DATES[path] ?? "2026-07-13"),
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1.0, "weekly"),
    // dienstenhub + pijlers
    entry("/diensten", 0.8),
    entry("/diensten/website-laten-maken", 0.9),
    entry("/diensten/website-vernieuwen", 0.8),
    entry("/diensten/landingspagina-laten-maken", 0.8),
    entry("/diensten/websiteteksten", 0.8),
    entry("/diensten/website-onderhoud", 0.8),
    entry("/diensten/lokale-seo", 0.8),
    entry("/diensten/google-bedrijfsprofiel-optimaliseren", 0.8),
    entry("/diensten/technische-seo", 0.7),
    entry("/diensten/seo-uitbesteden", 0.7),
    entry("/diensten/branding", 0.8),
    entry("/diensten/logo-laten-maken", 0.8),
    entry("/diensten/huisstijl-laten-maken", 0.8),
    entry("/diensten/conversie-optimalisatie", 0.8),
    entry("/groei-analyse", 0.9),
    entry("/website-kosten-calculator", 0.7),
    // lokaal commercieel - steden (Den Haag: 301 naar /, staat er niet meer in)
    entry("/website-laten-maken-rotterdam", 0.9),
    entry("/website-laten-maken-eindhoven", 0.8),
    entry("/website-laten-maken-utrecht", 0.8),
    entry("/website-laten-maken-amsterdam", 0.8),
    entry("/website-laten-maken-delft", 0.7),
    entry("/seo-den-haag", 0.8),
    // bewijs + doelgroep
    entry("/cases", 0.7),
    entry("/cases/hovenier-eykelenboom", 0.7),
    entry("/cases/giorgi-and-the-gents", 0.7),
    {
      ...entry("/cases/van-esch-gevelrestauratie", 0.7),
      /* videositemap: alleen als de video echt op de pagina staat */
      ...(rudy.video
        ? {
            videos: [
              {
                title: rudy.video.titel,
                description: rudy.video.beschrijving,
                thumbnail_loc: absoluteUrl(rudy.video.poster),
                player_loc: `https://www.youtube-nocookie.com/embed/${rudy.video.youtubeId}`,
                duration: rudy.video.seconden,
                publication_date: rudy.video.uploadDate,
              },
            ],
          }
        : {}),
    },
    entry("/cases/wurms-uitvaartzorg", 0.7),
    entry("/voorbeelden", 0.7),
    entry("/voor-wie", 0.7),
    entry("/voor-wie/vakbedrijven", 0.8),
    entry("/voor-wie/hoveniers", 0.8),
    entry("/voor-wie/schilders", 0.7),
    entry("/voor-wie/gevel-en-restauratie", 0.7),
    entry("/voor-wie/premium", 0.8),
    // vertrouwen + methode
    entry("/werkwijze", 0.7),
    entry("/over-brandlift", 0.7),
    entry("/contact", 0.8),
    // kennisbank
    entry("/kennisbank", 0.6),
    entry("/kennisbank/wat-is-lokale-seo", 0.7),
    // kennisbank, nieuw formaat (content/kennisbank): datum = "bijgewerkt" uit het artikel
    ...liveArtikelen.map((x) => ({
      url: absoluteUrl(`/kennisbank/${x.slug}`),
      lastModified: new Date(x.bijgewerkt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // juridisch
  ];
}
