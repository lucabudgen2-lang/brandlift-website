import { buildPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Byline, FaqBlock } from "@/components/page/blocks";
import { Reviews } from "@/components/sections/Reviews";
import { LiftSchacht, type Verdieping } from "@/components/sections/LiftSchacht";
import { VestigingBand } from "@/components/sections/VestigingBand";
import { CasesCarousel } from "@/components/sections/CasesCarousel";
import { FinalCta } from "@/components/sections/FinalCta";
import { BenefitMarquee } from "@/components/sections/BenefitMarquee";
import { MerkSysteem } from "@/components/sections/MerkSysteem";
import { caseEykelenboom, reviews, reviewScore } from "@/lib/site";
import { serviceSchema } from "@/lib/schema";
import { GidsenOverOnderwerp } from "@/components/kennisbank/GidsenOverOnderwerp";

const PATH = "/diensten/branding";
const UPDATED = "2026-07-17";

export const metadata = buildPageMetadata({
  title: "Branding Den Haag: logo, huisstijl en merkgids",
  description:
    "Branding in Den Haag: logo, huisstijl, beeldtaal en merkgids, doorvertaald naar je website. Voor bedrijven die er net zo goed uit willen zien als hun werk.",
  path: PATH,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Diensten", path: "/diensten" },
  { name: "Branding", path: PATH },
];

const heroChips = ["Direct met de bouwer", "Merkgids inbegrepen", `${reviewScore} op Google`, "Geen wachtlijst"];

/* ── waarom sterke bedrijven online klein lijken ── */
const problemen = [
  {
    nr: "01",
    title: "Je logo is ooit snel gemaakt",
    body: "Een logo dat er op een busje anders uitziet dan op je offerte, of dat niet leesbaar is op een telefoon. Het werkt niet tegen je, maar het werkt ook nergens voor je.",
    gevolg: "Niemand onthoudt je",
  },
  {
    nr: "02",
    title: "Elk document ziet er anders uit",
    body: "Een andere kleur op de website dan op de factuur, drie verschillende lettertypes en foto's in wisselende stijl. Los is het niet erg - samen oogt het rommelig.",
    gevolg: "Je oogt kleiner dan je bent",
  },
  {
    nr: "03",
    title: "Je uitstraling past niet bij je prijs",
    body: "Je levert het betere werk en rekent daar terecht meer voor. Maar online zie je er hetzelfde uit als de goedkoopste aanbieder in je regio.",
    gevolg: "Je moet je prijs verdedigen",
  },
  {
    nr: "04",
    title: "Het merk stopt bij het logo",
    body: "Er is ooit een logo opgeleverd, maar niemand legde vast hoe je het gebruikt. Elke nieuwe uiting is weer opnieuw beginnen.",
    gevolg: "Elke uiting kost weer tijd",
  },
];

/* ── SEO ronde 2: hub van de GBP-categorieën Grafisch ontwerp en Reclamebureau ──
   Eén H2 per dienst. Logo en huisstijl hebben een eigen pagina (link omlaag,
   ankers letterlijk uit seo-ronde-2/paginas.json). Beeldtaal en
   fotografie-advies blijft een kop op deze pagina. Merkstrategie blijft kort
   en zonder link: die dienst hangt onder een andere categorie. */
const hubIntro =
  // bron: de zes onderdelen die hier eerder als "Wat je krijgt" stonden
  "Je krijgt alles wat nodig is om overal hetzelfde over te komen, en om er zelf mee verder te kunnen. Branding bestaat bij ons uit vier onderdelen. Het logo en de huisstijl hebben een eigen pagina: daar brengt de lift je een verdieping lager.";
const verdiepingen: Verdieping[] = [
  {
    id: "merkstrategie",
    bordje: "Strategie",
    titel: "Merkstrategie en positionering",
    // bron: gbp/inhoud.json "Merkstrategie en positionering" (was deliverables[0])
    voor: "We bepalen eerst waarom een klant voor jou kiest en hoe je dat consequent uitdraagt. Dat is de basis waar elke ontwerpkeuze uit volgt.",
  },
  {
    id: "logo",
    bordje: "Logo",
    titel: "Logo laten maken",
    // bron: `problemen` nr 01; gbp/inhoud.json "Logo laten maken"; FAQ "Krijg ik de bestanden en ben ik eigenaar"
    voor: "Een logo dat ooit snel is gemaakt, ziet er op een bus anders uit dan op je offerte en is op een telefoon vaak niet te lezen. Daarom maken wij een logo dat je vak uitdraagt en overal werkt: op je bedrijfswagen, je drukwerk en een klein telefoonscherm. Je krijgt alle bestanden, en je blijft eigenaar van je merk. Je kunt bij ons een ",
    link: { anker: "logo en beeldmerk laten ontwerpen", href: "/diensten/logo-laten-maken" },
    na: ".",
  },
  {
    id: "huisstijl",
    bordje: "Huisstijl",
    titel: "Huisstijl en merkgids",
    // bron: gbp/inhoud.json "Huisstijl en merkgids"; FAQ "Doen jullie ook alleen een logo?" en "Wat zit er precies in een merkgids?"
    voor: "Een logo alleen lost het echte probleem niet op: dat je merk overal net iets anders oogt. Daarom leggen we een vast palet en vaste letters vast, gekozen op leesbaarheid en op de markt waarin je werkt. In de merkgids staat hoe je dat gebruikt, zodat je merk consistent blijft als je later met een drukker of een andere partij werkt. Bekijk wat er in een ",
    link: { anker: "complete huisstijl met merkgids", href: "/diensten/huisstijl-laten-maken" },
    na: " zit.",
  },
  {
    id: "beeldtaal",
    bordje: "Beeldtaal",
    titel: "Beeldtaal en fotografie-advies",
    // bron: gbp/inhoud.json "Beeldtaal en fotografie-advies" (was deliverables[4]); `problemen` nr 02 (foto's in wisselende stijl)
    voor: "Foto's in wisselende stijl laten een bedrijf rommelig ogen, ook als elke foto los prima is. Bij beeldtaal maken we daarom afspraken over hoe je foto's eruitzien, zodat ze bij elkaar en bij je merk passen. We hebben zelf een achtergrond in fotografie. Je krijgt dus ook fotografie-advies: we denken mee over wat je laat zien en hoe.",
  },
];

const faqs = [
  {
    q: "Wat kost een huisstijl laten maken?",
    a: "Branding doen we meestal als onderdeel van een websiteproject, dat begint vanaf 1.500 euro. Wat de branding daarin kost hangt af van hoe ver je wilt gaan: alleen een logo en kleurpalet, of een compleet merk met merkgids en beeldtaal. Een los huisstijltraject zonder website kan ook. In een gratis groeigesprek geven we een eerlijke indicatie voor jouw situatie.",
    link: { label: "Lees wat een website kost", href: "/kennisbank/wat-kost-een-website-laten-maken" },
  },
  {
    q: "Hoe lang duurt een brandingtraject?",
    a: "Als de branding onderdeel is van je website, loopt het mee in dezelfde doorlooptijd - meestal 3 tot 4 weken. Een los merktraject is korter. In het groeigesprek koppelen we een concrete planning aan jouw project.",
  },
  {
    q: "Krijg ik de bestanden en ben ik eigenaar van mijn logo?",
    a: "Ja. Je krijgt alle bestanden in de formaten die je nodig hebt - voor druk, voor web en voor je bedrijfswagen - en je bent en blijft eigenaar van je merk. Je zit nergens aan vast en kunt er altijd zelf mee verder.",
  },
  {
    q: "Kunnen jullie mijn bestaande logo behouden?",
    a: "Zeker. Soms is een logo prima en ontbreekt alleen de rest: kleuren, letters, beeldtaal en afspraken over gebruik. Dan bouwen we daaromheen. Werkt het logo je tegen, dan zeggen we dat eerlijk - maar we vervangen nooit iets alleen om iets te vervangen.",
  },
  {
    q: "Wat zit er precies in een merkgids?",
    a: "Een merkgids legt vast hoe je merk werkt: het logo en hoe je het wel en niet gebruikt, je kleurcodes, je lettertypes met hun toepassing, en richtlijnen voor beeldtaal. Daardoor blijft je merk consistent, ook als je later met een drukker of een andere partij werkt.",
  },
  {
    q: "Doen jullie ook alleen een logo?",
    a: "Dat kan, maar we raden het zelden aan. Een logo zonder kleurpalet, typografie en toepassing lost het echte probleem niet op: dat je merk overal net iets anders oogt. Voor hetzelfde traject leveren we liever een merk dat compleet klopt.",
  },
  {
    q: "Kan ik branding afnemen zonder website?",
    a: "Ja. We werken vooral aan merken die daarna in een website landen - daar komt het sterkste resultaat uit - maar een los huisstijltraject is mogelijk. Vertel in het groeigesprek wat je van plan bent, dan zeggen we eerlijk wat in jouw geval het meeste oplevert.",
  },
];

function Check({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export default function Page() {
  const schema = serviceSchema({
    name: "Branding",
    description: metadata.description as string,
    path: PATH,
    /* Haagse laag (seo-ronde-2/ARCHITECTUUR.md besluit 8) */
    areaServed: "Den Haag",
    faqs,
    crumbs,
  });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative overflow-hidden bg-s0 pt-10 pb-20 md:pb-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="animate-glow pointer-events-none absolute -top-40 right-[-12%] h-[520px] w-[520px] rounded-full bg-blue/20 blur-[150px]" />
        <Container className="relative">
          <Breadcrumbs crumbs={crumbs} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <Reveal>
                <Eyebrow>Diensten · Branding</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-5 font-display text-[2.1rem] font-extrabold leading-[1.04] tracking-tight text-paper sm:text-5xl lg:text-[3.2rem]">
                  Branding en grafisch ontwerp in Den Haag
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-g200">
                  Branding die je bedrijf herkenbaar en geloofwaardig maakt. Online lijken goede bedrijven
                  vaak kleiner dan ze zijn. Wij vertalen de kwaliteit van je werk naar een merk dat klopt:
                  logo, kleur, typografie en merkgids - en zetten dat door in een website die klanten
                  oplevert.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {heroChips.map((chip) => (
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
                    href="/cases/hovenier-eykelenboom"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-text hover:underline"
                  >
                    Bekijk een merk dat we bouwden
                    <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={0.34}>
                <div className="mt-6">
                  <Byline updated={UPDATED} />
                </div>
              </Reveal>
            </div>

            {/* de echte merkgids als hero-visual */}
            <Reveal delay={0.12}>
              <div className="relative mx-auto w-full max-w-[520px]">
                <div className="animate-glow pointer-events-none absolute -inset-6 -z-10 rounded-full bg-blue/15 blur-[80px]" />
                <div className="relative overflow-hidden chamf chamf-lg border border-[var(--color-line-strong)] shadow-[0_44px_100px_-45px_rgba(0,0,0,0.8)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/brandbook-only.jpg"
                      alt="De merkgids die Brandlift ontwierp voor Hovenier Eykelenboom, in diepgroen en goud"
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 46vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-blue-deep/15 mix-blend-multiply" />
                  </div>
                  <span className="absolute left-4 top-4 chamf-sm bg-s0/70 px-3 py-1.5 text-xs font-medium italic text-g100 backdrop-blur-sm">
                    Uit ons echte werk
                  </span>
                  <div className="absolute inset-x-4 bottom-4">
                    <span className="block font-display text-sm font-extrabold tracking-tight text-paper">
                      Hovenier Eykelenboom
                    </span>
                    <span className="block text-xs text-g300">Merkgids en volledige rebranding</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════ TRUST STRIP ═══════════ */}
      <BenefitMarquee />

      {/* ═══════════ DEFINITIE (AEO) ═══════════ */}
      <section className="on-light relative py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.85fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>In het kort</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.6rem]"
              lines={[{ text: "Wat is branding" }, { text: "en wat levert het op?", className: "text-g600" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-g600">
                Branding is het geheel van keuzes dat bepaalt hoe je bedrijf overkomt: je positionering
                en je visuele identiteit - logo, kleuren, typografie en beeldtaal. Goed gedaan zorgt die
                merkidentiteit ervoor dat je herkenbaar bent, betrouwbaar oogt en niet op prijs hoeft te
                concurreren.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-g600">
                Voor ons is branding geen kunst maar een vertrouwenslaag. Het is het verschil tussen een
                bezoeker die twijfelt en een bezoeker die contact opneemt - en daarom staat het bij ons
                nooit los van de website waarin het moet landen.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="chamf chamf-lg border border-ink/10 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)] md:p-8">
              <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-blue">
                Van uitstraling naar aanvragen
              </p>
              <div className="mt-5 space-y-4">
                {[
                  { k: "Herkenbaar", v: "Klanten weten meteen dat jij het bent - op elk kanaal" },
                  { k: "Geloofwaardig", v: "Je oogt zoals je werkt: verzorgd en vakkundig" },
                  { k: "Overtuigend", v: "Twijfel verdwijnt, de stap naar contact wordt kleiner" },
                ].map((row, i) => (
                  <div key={row.k} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center chamf-sm bg-blue/10 font-display text-[0.7rem] font-extrabold text-blue">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-[0.95rem] font-bold text-ink">{row.k}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-g600">{row.v}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ PROBLEEM ═══════════ */}
      <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-blue/12 blur-[150px]" />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <Reveal>
                <Eyebrow>Waar het misgaat</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.9rem]"
                lines={[
                  { text: "Je werk is top." },
                  { text: "Online oogt het middelmatig.", className: "text-blue-text" },
                ]}
              />
            </div>
            <Reveal delay={0.12}>
              <p className="max-w-md text-lg leading-relaxed text-g300 lg:justify-self-end">
                Bijna nooit ligt het aan het vakmanschap. Het zijn deze vier dingen die ervoor zorgen dat
                een sterk bedrijf online kleiner lijkt dan het is.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {problemen.map((p, i) => (
              <Reveal key={p.nr} delay={(i % 2) * 0.07}>
                <div className="group relative flex h-full flex-col overflow-hidden chamf chamf-lg border border-white/10 bg-s1/50 p-7 backdrop-blur-md transition-all duration-200 hover:border-blue/50 hover:bg-s1/70 md:p-8">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 top-2 font-display text-[5.5rem] font-extrabold leading-none text-white/[0.04] transition-colors duration-300 group-hover:text-white/[0.07]"
                  >
                    {p.nr}
                  </span>
                  <h3 className="relative font-display text-xl font-extrabold leading-tight tracking-tight text-paper">
                    {p.title}
                  </h3>
                  <p className="relative mt-2.5 text-[0.95rem] leading-relaxed text-g500">{p.body}</p>
                  <div className="relative mt-5 flex items-center gap-2.5 border-t border-white/10 pt-4">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-amber-300/90">Gevolg</span>
                    <span className="text-sm font-medium text-g300">{p.gevolg}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <p className="text-lg font-semibold italic text-g200">Herkenbaar? Dan valt er veel te winnen.</p>
              <Button href="/groei-analyse" variant="primary" className="group">
                Vraag je gratis groei-analyse aan
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ SIGNATURE: het merksysteem ═══════════ */}
      <MerkSysteem />

      {/* ═══════════ HUB · de diensten van deze categorie (SEO ronde 2) ═══════════
          Vervangt de zes kaarten "Wat je krijgt": zelfde inhoud, nu per dienst
          een eigen H2 met een link omlaag naar logo en huisstijl. */}
      <LiftSchacht id="diensten" toon="licht" eyebrow="Wat je krijgt" intro={hubIntro} niveau="h2" verdiepingen={verdiepingen} />

      {/* ═══════════ BEWIJS · Eykelenboom ═══════════ */}
      <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-blue/15 blur-[150px]" />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
            <div>
              <Reveal>
                <Eyebrow>Bewijs uit de praktijk</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
                lines={[
                  { text: "Van naamloos vakwerk" },
                  { text: "naar een merk dat staat.", className: "text-blue-text" },
                ]}
              />
              <Reveal delay={0.14}>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-g300">
                  Voor Hovenier Eykelenboom in Den Haag maakten we een volledige rebranding: een eikel met
                  een boom erin als beeldmerk, een palet van diepgroen en goud, een vaste typografie en
                  een merkgids waarin alles is vastgelegd. Daarna zetten we dat merk door in de complete
                  website.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-7 inline-flex items-baseline gap-2.5 chamf chamf-lg bg-blue px-6 py-4 font-display font-extrabold text-white shadow-[0_24px_60px_-24px_rgba(1,48,253,0.8)]">
                  <span className="text-2xl">{caseEykelenboom.stat.from}</span>
                  <span className="text-white/60">→</span>
                  <span className="text-4xl">{caseEykelenboom.stat.to}</span>
                  <span className="text-sm font-semibold text-white/85">{caseEykelenboom.stat.unit}</span>
                </div>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-g500">
                  Resultaat van het complete traject - rebranding, website en lokale SEO samen.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <Link
                  href="/cases/hovenier-eykelenboom"
                  className="group mt-7 flex w-fit items-center gap-2 text-sm font-semibold text-blue-text hover:underline"
                >
                  Bekijk de volledige case
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                </Link>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="grid gap-4">
                <div className="group relative overflow-hidden chamf chamf-lg border border-[var(--color-line-strong)] shadow-[0_44px_100px_-45px_rgba(0,0,0,0.8)]">
                  <div className="relative aspect-[16/11]">
                    <Image
                      src="/images/brandbook-only.jpg"
                      alt="Merkgids van Hovenier Eykelenboom met het eikel-beeldmerk in diepgroen en goud"
                      fill
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      className="object-cover object-center transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="absolute bottom-3 left-3 chamf-sm bg-s0/70 px-2.5 py-1 font-semibold text-[0.58rem] uppercase tracking-[0.08em] text-g100 backdrop-blur-sm">
                    De merkgids
                  </span>
                </div>
                <div className="group overflow-hidden chamf chamf-lg border border-[var(--color-line-strong)] bg-s1 shadow-[0_34px_70px_-32px_rgba(0,0,0,0.7)]">
                  <div className="flex items-center gap-2 border-b border-[var(--color-line)] bg-s2/60 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-2 flex-1 truncate chamf-sm bg-white/[0.04] px-3 py-1 font-semibold text-[0.62rem] tracking-[0.08em] text-g500">
                      {caseEykelenboom.url}
                    </span>
                  </div>
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={caseEykelenboom.image}
                      alt="Het merk van Hovenier Eykelenboom doorvertaald naar de website"
                      fill
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      className="object-cover object-center transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-blue-deep/15 mix-blend-multiply" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════ MEER WERK · REVIEWS ═══════════ */}
      <CasesCarousel tone="light" heading={["Meer werk voor bedrijven", "die serieus genomen willen worden."]} />

      <Reviews tone="dark" />

      {/* ═══════════ VAN MERK NAAR WEBSITE ═══════════
          SEO ronde 2: de vier kaarten met links opzij (naar andere takken) zijn
          vervallen. Er staat nu één link omhoog naar de ouder, de homepage. */}
      <section className="on-light relative py-20 md:py-24">
        <Container>
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <Reveal>
                <Eyebrow>Van merk naar website</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
                lines={[
                  { text: "Een merk betaalt zich pas terug" },
                  { text: "als het ergens landt.", className: "text-g600" },
                ]}
              />
            </div>
            <Reveal delay={0.12}>
              <p className="max-w-xl text-lg leading-relaxed text-g600 lg:mt-12">
                Een merkgids in een la verandert niets. Het verschil ontstaat als je merk consequent
                terugkomt op de plek waar klanten je beoordelen: je website. Omdat wij die zelf
                ontwerpen en bouwen, gaat er niets verloren tussen ontwerp en oplevering, en zorgen we
                dat het merk ook meehelpt om gevonden te worden. Zo krijg je een{" "}
                <Link href="/" className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
                  website in je nieuwe huisstijl
                </Link>
                , van dezelfde mensen die het merk hebben gemaakt.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════ VESTIGING (SEO ronde 2) ═══════════ */}
      <VestigingBand eyebrow="Vestiging en werkgebied" kop="Branding vanuit Den Haag.">
        {/* bron: lib/site.ts aboutFaqs "Waar zit Brandlift?" */}
        Ons kantoor staat in Den Haag. Daar ontwerpen we logo's, huisstijlen en merkgidsen voor bedrijven in de
        stad en de regio, en voor de rest van Nederland. De meeste samenwerking verloopt online, dus afstand
        speelt zelden een rol.
      </VestigingBand>

      {/* ═══════════ INVESTERING ═══════════ */}
      <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
        <Container className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
          <div>
            <Reveal>
              <Eyebrow>Investering</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
              lines={[{ text: "Wat kost een huisstijl" }, { text: "laten maken?", className: "text-g300" }]}
            />
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-g300">
                Meestal doen we branding als onderdeel van een websiteproject - dat begint{" "}
                <span className="font-semibold text-paper">vanaf €1.500</span>. Wat de branding daarin
                kost hangt af van hoe ver je wilt gaan: alleen een logo en kleurpalet, of een compleet
                merk met merkgids en beeldtaal. Een los huisstijltraject kan ook. Je krijgt altijd een
                eerlijke indicatie voordat we beginnen.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/website-kosten-calculator"
                  className="group inline-flex items-center justify-center gap-2.5 chamf-sm border border-[var(--color-line-strong)] bg-s1 px-6 py-3.5 text-sm font-semibold text-g100 transition-colors duration-150 hover:border-blue hover:bg-blue hover:text-white"
                >
                  Bereken je website-indicatie
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                </Link>
                <Link
                  href="/werkwijze"
                  className="group inline-flex items-center justify-center gap-2 chamf-sm border border-[var(--color-line-strong)] px-6 py-3.5 text-sm font-semibold text-g100 transition-colors duration-150 hover:border-blue hover:text-blue-text"
                >
                  Bekijk onze werkwijze
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* garantie monument */}
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden chamf chamf-lg bg-blue p-8 shadow-[0_36px_80px_-32px_rgba(1,48,253,0.7)]">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/15 blur-[60px]" />
              <span className="relative grid h-12 w-12 place-items-center chamf-sm bg-white text-blue">
                <Check size={22} />
              </span>
              <p className="relative mt-6 font-display text-2xl font-extrabold leading-snug tracking-tight text-white md:text-[1.7rem]">
                We werken door totdat je tevreden bent.
              </p>
              <p className="relative mt-3 text-base leading-relaxed text-white/85">
                Een merk moet kloppen - voor jou, en voor je klanten. Zit het er nog niet in, dan werken
                we door zonder extra kosten tot het wel klopt.
              </p>
              <Link
                href="/groei-analyse"
                className="group relative mt-7 inline-flex items-center gap-2.5 chamf-sm bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-white/90"
              >
                Vraag je gratis groei-analyse aan
                <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ FAQ · SLOT ═══════════ */}
      <FaqBlock faqs={faqs} tone="light" />
      <GidsenOverOnderwerp tags={["Branding"]} />

      <FinalCta />
    </main>
  );
}
