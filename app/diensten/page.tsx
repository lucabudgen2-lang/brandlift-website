import { buildPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { DienstenBord, type BordGroep } from "@/components/sections/DienstenBord";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqBlock } from "@/components/page/blocks";
import { BenefitMarquee } from "@/components/sections/BenefitMarquee";
import { Reviews } from "@/components/sections/Reviews";
import { CasesCarousel } from "@/components/sections/CasesCarousel";
import { FinalCta } from "@/components/sections/FinalCta";
import { collectionSchema, faqSchema } from "@/lib/schema";

const PATH = "/diensten";

export const metadata = buildPageMetadata({
  title: "Diensten: website, lokale SEO en branding",
  description:
    "Alle diensten van Brandlift op een rij: website laten maken, lokale SEO, branding en conversie. Met per onderdeel wat je krijgt en wat het kost.",
  path: PATH,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Diensten", path: PATH },
];

/* ── SEO ronde 2: alle diensten in vier groepen ──
   Gelijk aan het megamenu (seo-ronde-2/REDIRECTS-EN-NAV.md §2.1): labels en
   regels komen letterlijk uit die tabel. Merkstrategie heeft geen eigen
   pagina en staat hier dus niet als regel. Deze pagina routeert alleen; de
   diepte staat op de pagina's zelf. */
const groepen: BordGroep[] = [
  {
    id: "website",
    naam: "Website",
    regel: "Een nieuwe site, of een bestaande die meer moet opleveren.",
    diensten: [
      { label: "Website laten maken", href: "/diensten/website-laten-maken", regel: "Strategische websites die aanvragen opleveren" },
      { label: "Website vernieuwen", href: "/diensten/website-vernieuwen", regel: "Opnieuw bouwen met behoud van je Google-plek" },
      { label: "Landingspagina", href: "/diensten/landingspagina-laten-maken", regel: "Eén pagina voor één dienst of campagne" },
      { label: "Websiteteksten", href: "/diensten/websiteteksten", regel: "Teksten die uitleggen waarom jij" },
      { label: "Onderhoud en hosting", href: "/diensten/website-onderhoud", regel: "Snel, veilig en up-to-date" },
    ],
  },
  {
    id: "vindbaarheid",
    naam: "Vindbaarheid",
    regel: "Gevonden worden op de klus die je wilt, in de regio waar je werkt.",
    diensten: [
      { label: "Lokale SEO", href: "/diensten/lokale-seo", regel: "Beter gevonden worden in je regio" },
      { label: "SEO Den Haag", href: "/seo-den-haag", regel: "Voor Haagse bedrijven met een bestaande site" },
      { label: "Google Bedrijfsprofiel", href: "/diensten/google-bedrijfsprofiel-optimaliseren", regel: "Zichtbaar in het kaartblok" },
      { label: "Technische SEO", href: "/diensten/technische-seo", regel: "Snelheid, schema en indexatie" },
      { label: "SEO uitbesteden", href: "/diensten/seo-uitbesteden", regel: "Doorlopend werk per maand" },
    ],
  },
  {
    id: "merk",
    naam: "Merk",
    regel: "Een uitstraling die past bij de kwaliteit van je werk.",
    diensten: [
      { label: "Branding", href: "/diensten/branding", regel: "Een uitstraling die vertrouwen wekt" },
      { label: "Logo laten maken", href: "/diensten/logo-laten-maken", regel: "Een logo dat je vak uitdraagt" },
      { label: "Huisstijl en merkgids", href: "/diensten/huisstijl-laten-maken", regel: "Kleuren, letters en beeldtaal vastgelegd" },
    ],
  },
  {
    id: "groei",
    naam: "Groei",
    regel: "Meer aanvragen uit de bezoekers die je al hebt.",
    diensten: [
      { label: "Conversie-optimalisatie", href: "/diensten/conversie-optimalisatie", regel: "Meer halen uit je bezoekers" },
      { label: "Gratis groei-analyse", href: "/groei-analyse", regel: "Zie waar je aanvragen laat liggen" },
      { label: "Website kosten berekenen", href: "/website-kosten-calculator", regel: "Bereken direct een prijsindicatie" },
    ],
  },
];

const combinatie = [
  {
    k: "Verkeer zonder vertrouwen",
    v: "levert bezoekers op die wegklikken. Je wordt gevonden, maar je overtuigt niet.",
  },
  {
    k: "Vertrouwen zonder verkeer",
    v: "is een sterke site die niemand ziet. Het werk is er, de zichtbaarheid niet.",
  },
  {
    k: "Allebei, zonder conversieroute",
    v: "betekent dat zelfs de overtuigde bezoeker niet belt, omdat de volgende stap ontbreekt.",
  },
];

const faqs = [
  {
    // bron: hoofdaanbod groei-analyse (BOUWBRIEF regel 6)
    q: "Waar begin ik?",
    a: "Met de gratis groei-analyse. We bekijken je website en je Google-profiel, zoeken de grootste lekken en bespreken die met je in een gesprek van 30 minuten.",
  },
  {
    q: "Kan ik ook maar één dienst afnemen?",
    a: "Ja. De meeste trajecten zijn een complete website inclusief lokale SEO-basis, maar losse branding of alleen doorlopende SEO kan ook. In de gratis groei-analyse bekijken we je website en je Google-profiel, en hoor je eerlijk wat in jouw geval zinvol is. Ook wanneer je met minder toe kunt.",
  },
  {
    q: "Wat kost het?",
    a: "Een website begint bij €1.500 exclusief btw. Wat jouw traject kost hangt af van het type site, het aantal diensten en werkgebieden en of er maatwerk bij komt. Je krijgt altijd een vaste prijs voordat we beginnen, dus geen nacalculatie achteraf.",
    link: { label: "Bereken een prijsindicatie", href: "/website-kosten-calculator" },
  },
  {
    q: "Zit lokale SEO standaard bij een website?",
    a: "De basis wel: een structuur per dienst en werkgebied, schema, techniek en het inrichten van je Google Bedrijfsprofiel. Wil je daarna doorlopend aan je vindbaarheid werken, dan is dat een aparte keuze die je maakt als het in jouw markt zinvol is.",
  },
  {
    q: "Hoe lang duurt een traject?",
    a: "Meestal drie tot vier weken van het eerste gesprek tot livegang. De doorlooptijd hangt vooral af van hoe snel we beeldmateriaal en feedback van je terugkrijgen. Het bouwen zelf is zelden de vertragende factor.",
    link: { label: "Bekijk de werkwijze stap voor stap", href: "/werkwijze" },
  },
  {
    q: "Werken jullie alleen in Den Haag?",
    a: "Nee. We zitten in Den Haag en werken door heel Nederland, onder meer in Rotterdam, Delft, Utrecht, Amsterdam en Eindhoven. Een deel van het werk is internationaal gericht. De samenwerking verloopt grotendeels online.",
  },
];

export default function Page() {
  const schema = collectionSchema({
    name: "Diensten van Brandlift",
    description: metadata.description as string,
    path: PATH,
    crumbs,
    items: groepen.flatMap((g) => g.diensten.map((d) => ({ name: d.label, path: d.href, description: d.regel }))),
  });
  const faq = faqSchema(faqs, PATH);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative overflow-hidden bg-s0 pt-10 pb-20 md:pb-24">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="animate-glow pointer-events-none absolute -top-40 right-[-12%] h-[520px] w-[520px] rounded-full bg-blue/20 blur-[150px]" />
        <Container className="relative">
          <Breadcrumbs crumbs={crumbs} />
          <div className="mt-8 max-w-3xl">
            <Reveal>
              <Eyebrow>Diensten</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-display text-[2.1rem] font-extrabold leading-[1.04] tracking-tight text-paper sm:text-5xl lg:text-[3.2rem]">
                Alles wat je website nodig heeft om te presteren
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-g200">
                Vier groepen: een website die klopt, vindbaarheid in je regio, een merk dat
                vertrouwen wekt en een route die bezoekers omzet in aanvragen. Los af te nemen -
                maar ze versterken elkaar, en daar zit het verschil.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {["Vanaf €1.500", "Live in 3 tot 4 weken", "Geen wachtlijst", "Eén vast aanspreekpunt"].map((chip) => (
                  <li
                    key={chip}
                    className="inline-flex items-center gap-2 chamf-sm border border-[var(--color-line-strong)] bg-s1/70 px-3.5 py-2 text-sm font-medium text-g100 backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 chamf-sm bg-blue" />
                    {chip}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href="/groei-analyse" variant="primary" className="group">
                  Vraag je gratis groei-analyse aan
                </Button>
                <Link
                  href="/website-kosten-calculator"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-text hover:underline"
                >
                  Bereken eerst een prijsindicatie
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <BenefitMarquee />

      {/* ═══════════ ETAGEBORD · alle diensten in vier groepen (SEO ronde 2) ═══════════ */}
      <DienstenBord
        eyebrow="Wat we doen"
        kop={["Vier groepen.", "Eén groeifundament."]}
        intro="Hieronder staat alles wat we doen, verdeeld over vier groepen. Elke regel brengt je naar de pagina van die dienst."
        groepen={groepen}
      />

      {/* ═══════════ WAAROM DE COMBINATIE ═══════════ */}
      <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -left-40 top-16 h-[520px] w-[520px] rounded-full bg-blue/12 blur-[150px]" />
        <Container className="relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Waarom samen</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
              lines={[{ text: "Los werkt het half." }, { text: "Samen werkt het.", className: "text-blue-text" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-g300">
                Je kunt elk onderdeel apart afnemen en soms is dat precies genoeg. Maar het rendement
                zit in de combinatie, omdat elk onderdeel een lek dichtzet dat de andere niet kunnen
                dichten.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 space-y-3.5">
                {combinatie.map((c) => (
                  <div key={c.k} className="flex items-start gap-3.5">
                    <span className="mt-2 h-1 w-4 shrink-0 bg-blue" />
                    <p className="text-[0.95rem] leading-relaxed text-g500">
                      <span className="font-semibold text-g100">{c.k}</span> {c.v}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="mt-7 text-sm leading-relaxed text-g500">
                Hoe die onderdelen in de praktijk door een traject lopen, lees je bij{" "}
                <Link href="/werkwijze" className="font-semibold text-blue-text hover:underline">
                  onze werkwijze
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden chamf chamf-lg bg-blue p-8 shadow-[0_36px_80px_-32px_rgba(1,48,253,0.7)]">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/15 blur-[60px]" />
              <p className="relative text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/70">
                Voor wie het bedoeld is
              </p>
              <p className="relative mt-4 font-display text-2xl font-extrabold leading-snug tracking-tight text-white md:text-[1.7rem]">
                Bedrijven die al goed werk leveren.
              </p>
              <p className="relative mt-3 text-base leading-relaxed text-white/85">
                Wij lossen geen kwaliteitsprobleem op. We zorgen dat de kwaliteit die er al is ook
                online te zien is: bij vakbedrijven, premium merken en alles daartussenin.
              </p>
              <div className="relative mt-7 flex flex-wrap gap-2.5">
                {[
                  { l: "Voor vakbedrijven", h: "/voor-wie/vakbedrijven" },
                  { l: "Voor premium merken", h: "/voor-wie/premium" },
                ].map((b) => (
                  <Link
                    key={b.h}
                    href={b.h}
                    className="group inline-flex items-center gap-2 chamf-sm bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-white/90"
                  >
                    {b.l}
                    <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ BEWIJS · REVIEWS · FAQ · SLOT ═══════════ */}
      <CasesCarousel tone="light" eyebrow="Bewijs" heading={["Zo ziet dat eruit", "in de praktijk."]} />

      <Reviews tone="dark" heading={["Wat klanten zeggen", "over de samenwerking."]} startAt={2} />

      <FaqBlock faqs={faqs} tone="light" heading="Kort en eerlijk beantwoord." />

      <FinalCta />
    </main>
  );
}
