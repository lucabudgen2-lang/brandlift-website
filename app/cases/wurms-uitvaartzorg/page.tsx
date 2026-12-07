import { buildPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Byline, CtaBlock } from "@/components/page/blocks";
import { Button } from "@/components/ui/Button";
import { CasesCarousel } from "@/components/sections/CasesCarousel";
import { caseSchema } from "@/lib/schema";
import {
  caseWurms as c, IMG, kort, opleveringen, fases, oudeSite, analysePunten, onboardingStats,
  onboardingKoppelingen, onderzoekStats, woordenWel, woordenNiet, profielStats, merkKleuren,
  eigenElementen, lighthouse, pijlers, samenwerkingStats,
} from "@/lib/cases/wurms";
import { BrowserFrame, PhoneFrame } from "@/components/cases/giorgi/Frames";
import { FaseRail } from "@/components/cases/giorgi/FaseRail";
import { ScrollBrowser } from "@/components/cases/giorgi/ScrollBrowser";
import { LighthouseRingen } from "@/components/cases/giorgi/LighthouseRingen";
import { VergelijkSlider } from "@/components/cases/giorgi/VergelijkSlider";
import { ProfielSpiegel } from "@/components/cases/wurms/ProfielSpiegel";
import { KustRaster } from "@/components/cases/wurms/KustRaster";
import { NachtTijdlijn } from "@/components/cases/wurms/NachtTijdlijn";
import { LogoBlijftHeel } from "@/components/cases/wurms/LogoBlijftHeel";
import { DagEnNachtKlok } from "@/components/cases/wurms/DagEnNachtKlok";
import { MarcelAanHetWoord } from "@/components/cases/wurms/MarcelAanHetWoord";

/* Kop van elke fase: stapnummer + titel uit lib/cases/wurms.ts, zodat
   de rail, het overzicht en de secties dezelfde namen gebruiken. */
const fase = (id: string) => fases.find((f) => f.id === id)!;

const PATH = `/cases/${c.slug}`;

export const metadata = buildPageMetadata({
  title: c.metaTitle,
  description: c.metaDescription,
  path: PATH,
  type: "article",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Cases", path: "/cases" },
  { name: c.kortNaam, path: PATH },
];

/* Kleine bouwstenen die op deze pagina vaak terugkomen. */
function StatGrid({ items, tone }: { items: readonly { n: string; label: string }[]; tone: "dark" | "light" }) {
  const dark = tone === "dark";
  const cols = items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden chamf chamf-lg border ${cols} ${
        dark ? "border-[var(--color-line-strong)] bg-[var(--color-line)]" : "border-ink/10 bg-ink/10"
      }`}
    >
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.05} className={`h-full ${items.length % 2 && i === items.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}>
          <div className={`h-full px-5 py-7 text-center md:py-9 ${dark ? "bg-s1" : "bg-white"}`}>
            <span className={`block font-display text-4xl font-extrabold md:text-5xl ${dark ? "text-paper" : "text-ink"}`}>{s.n}</span>
            <span className={`mx-auto mt-2 block max-w-[18ch] text-[0.8rem] leading-tight ${dark ? "text-g400" : "text-g600"}`}>{s.label}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Page() {
  const schema = caseSchema({
    headline: c.h1,
    description: c.metaDescription,
    path: PATH,
    image: `${IMG}/site-home.jpg`,
    datePublished: c.updated,
    crumbs,
    clientName: c.client,
  });

  return (
    <main>
      <FaseRail fases={fases} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative overflow-hidden bg-s0 pt-10 pb-20 md:pb-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="animate-glow pointer-events-none absolute -top-40 right-[-12%] h-[560px] w-[560px] rounded-full bg-blue/20 blur-[150px]" />
        <Container className="relative">
          <Breadcrumbs crumbs={crumbs} />
          <div className="mt-8 grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
            <div>
              <Reveal>
                <Eyebrow>Case · Uitvaartzorg · Den Haag</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-[3rem]">
                  {c.h1}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-g300">
                  Natalie en Marcel Wurms verzorgen uitvaarten vanuit Ypenburg, voor heel Den Haag. Wie hen belt, heeft
                  vaak net iemand verloren, en dan telt één ding: dat er iemand opneemt. Online waren ze buiten hun
                  eigen wijk bijna niet te vinden. Dit is het hele traject: van de analyse vóór het akkoord tot de
                  livegang, met het onderzoek en de keuzes erachter.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {["Uitvaartzorg en stervensbegeleiding", "38 pagina's", "In hun bestaande merk", "Google-profiel ingericht"].map((chip) => (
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
              <Reveal delay={0.26}>
                <div className="mt-7">
                  <Byline updated={c.updated} />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="relative mx-auto w-full max-w-[640px] pb-10 pl-6 sm:pl-10">
                <div className="animate-glow pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-blue/15 blur-[90px]" />
                <BrowserFrame url={c.url} src={`${IMG}/site-home.jpg`} alt="De homepage van Wurms Uitvaartzorg op desktop" priority sizes="(max-width: 1024px) 90vw, 600px" />
                <div className="absolute -bottom-2 left-0 w-[30%] min-w-[120px] max-w-[190px]">
                  <PhoneFrame src={`${IMG}/site-home-mobiel.jpg`} alt="De homepage van Wurms Uitvaartzorg op een telefoon" />
                </div>
                <div className="absolute -bottom-4 right-2 chamf-sm bg-blue px-5 py-3 shadow-[0_16px_40px_-12px_rgba(1,48,253,0.8)] sm:right-6">
                  <span className="block whitespace-nowrap text-[0.55rem] font-semibold uppercase tracking-[0.08em] text-white/75">
                    Van akkoord tot livegang
                  </span>
                  <span className="mt-0.5 flex items-baseline gap-2 font-display font-extrabold text-white">
                    <span className="text-3xl">9</span>
                    <span className="text-[0.8rem] font-semibold text-white/85">weken</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════ WIE ZIJN NATALIE EN MARCEL + IN HET KORT ═══════════ */}
      <section className="on-light relative py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.85fr] lg:items-start lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>Wie zijn Natalie en Marcel Wurms</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.6rem]"
                lines={[{ text: "Een uitvaartondernemer" }, { text: "die altijd opneemt.", className: "text-g600" }]}
              />
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-g600">
                  Natalie en Marcel verzorgen samen uitvaarten, vanuit Ypenburg aan de rand van Den Haag, voor de hele
                  stad en de gemeenten eromheen. Natalie begeleidt daarnaast mensen in hun laatste fase:
                  stervensbegeleiding doet zij. Marcel werkt sinds mei 2025 mee. Hun slogan zegt waar het om draait:
                  in liefdevolle handen.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-g600">
                  Families vonden hen vooral via mond-tot-mond, vaak na een uitvaart die ze zelf hadden verzorgd. Via
                  de site kwam weinig binnen. Dat moest anders, maar zonder dat de site ging schreeuwen. In dit vak hoort
                  een site rust te geven.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="chamf chamf-lg border border-ink/10 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)] md:p-8 lg:sticky lg:top-28">
                <div className="flex items-center gap-4 border-b border-ink/[0.06] pb-5">
                  <span className="relative grid h-14 w-20 shrink-0 place-items-center overflow-hidden chamf chamf-sm bg-[#FDFAF8]">
                    <Image src={`${IMG}/logo-kleur.png`} alt="Het logo van Wurms Uitvaartzorg" width={72} height={48} className="h-auto w-[72px]" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-extrabold text-ink">{c.contact}</span>
                    <span className="block text-sm text-g600">Uitvaartondernemer, Den Haag</span>
                  </span>
                </div>
                <p className="mt-5 font-display text-xs font-bold uppercase tracking-[0.1em] text-blue">In het kort</p>
                <div className="mt-4 space-y-3.5">
                  {kort.map((r) => (
                    <div key={r.k} className="flex items-baseline justify-between gap-4 border-b border-ink/[0.06] pb-3 last:border-0 last:pb-0">
                      <span className="shrink-0 text-[0.72rem] font-bold uppercase tracking-[0.06em] text-g600">{r.k}</span>
                      <span className="text-right text-[0.9rem] font-semibold leading-snug text-ink">{r.v}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-g600">Opgeleverd</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {opleveringen.map((o) => (
                    <span key={o} className="chamf-sm border border-blue/25 bg-blue/[0.06] px-2.5 py-1 text-[0.75rem] font-medium text-g800">
                      {o}
                    </span>
                  ))}
                </div>
                <a
                  href={`https://${c.url}`}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline"
                >
                  Bekijk {c.url}
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* de eerste vijf seconden */}
          <div className="mt-20 grid gap-10 border-t border-ink/[0.07] pt-14 md:mt-24 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow>Uit het formulier · De eerste vijf seconden</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                  &ldquo;Dat wij voor ze klaar staan 24/7.&rdquo;
                </h3>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-g600">
                  Dat schreven Natalie en Marcel toen we vroegen wat een familie in de eerste vijf seconden op hun site
                  moest weten. &apos;s Nachts neemt Natalie op. Die ene zin werd de rode draad: een klok met de tijd van
                  nu, en onderaan elke pagina een stille nacht met de maan van vannacht. Dezelfde klok loopt ook op deze
                  pagina, voor Den Haag, op dit moment.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.14}>
              <div className="flex justify-center lg:justify-end">
                <DagEnNachtKlok className="lg:origin-right lg:scale-125" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════ DE UITDAGING ═══════════ */}
      <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -left-40 top-16 h-[520px] w-[520px] rounded-full bg-blue/12 blur-[150px]" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>De uitdaging</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
                lines={[{ text: "Bovenaan in hun eigen wijk." }, { text: "Onzichtbaar daarbuiten.", className: "text-blue-text" }]}
              />
              <Reveal delay={0.14}>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-g300">
                  Op de oude site kon een familie hen bellen, maar wie iets wilde lezen over een crematie of over
                  stervensbegeleiding, vond niets om op te landen. En wat er niet staat, kan Google ook niet tonen. De
                  cijfers hiernaast laten zien wat dat betekende.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-g300">
                  In Google Maps stonden ze bovenaan in Ypenburg. Maar vanuit het centrum van Den Haag kwamen ze niet
                  in de top 40. Voor een familie een paar wijken verderop waren ze er niet, terwijl ze in de hele stad
                  uitvaarten verzorgen.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-px overflow-hidden chamf chamf-lg border border-[var(--color-line-strong)] bg-[var(--color-line)]">
              {oudeSite.map((s, i) => (
                <Reveal key={s.t} delay={i * 0.06} className="h-full">
                  <div className="h-full bg-s1 p-6 md:p-7">
                    <span className="block font-display text-5xl font-extrabold text-paper">{s.n}</span>
                    <span className="mt-2 block text-[0.88rem] leading-snug text-g400">{s.t}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14">
              <VergelijkSlider
                ratio="aspect-[16/10]"
                links={{ src: `${IMG}/oud-home.jpg`, alt: "De oude homepage van Wurms Uitvaartzorg, september 2026" }}
                rechts={{ src: `${IMG}/site-home.jpg`, alt: "De nieuwe homepage van Wurms Uitvaartzorg, live sinds 4 december 2026" }}
                labelLinks="Oude site · september"
                labelRechts="Nieuwe site · december"
              />
              <p className="mt-4 text-center text-sm text-g500">Sleep de schuif om de oude en de nieuwe homepage te vergelijken.</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ HET TRAJECT IN ACHT STAPPEN ═══════════ */}
      <section className="on-light relative py-20 md:py-28">
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Het traject</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
              lines={[{ text: "Acht stappen," }, { text: "van analyse tot livegang.", className: "text-g600" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-g600">
                Zo ziet een traject bij Brandlift eruit, hier met alles wat we voor Natalie en Marcel maakten. Klik op
                een stap om er direct naartoe te gaan.
              </p>
            </Reveal>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden chamf chamf-lg border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {fases.map((f, i) => (
              <li key={f.id} className="bg-white">
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <a href={`#${f.id}`} className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-blue/[0.04] md:p-7">
                    <span className="font-display text-xs font-bold text-blue">Stap {f.nr}</span>
                    <span className="mt-3 font-display text-lg font-extrabold leading-tight tracking-tight text-ink">{f.titel}</span>
                    <span className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-g600">{f.lijn}</span>
                    <span className="mt-4 text-sm font-semibold text-blue opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Naar deze stap ↓
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══════════ STAP 01 · ANALYSE ═══════════ */}
      <section id="analyse" className="relative scroll-mt-28 overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>Stap {fase("analyse").nr} · {fase("analyse").titel}</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
                lines={[{ text: "Eerst laten zien," }, { text: "dan pas vragen.", className: "text-blue-text" }]}
              />
              <Reveal delay={0.12}>
                <p className="mt-6 text-lg leading-relaxed text-g300">
                  Marcel mailde ons zelf. Nog voordat er iets getekend was, maakten we een analyse van hun online
                  aanwezigheid en een concept voor de homepage, met de rust die ze wilden uitstralen. Die liepen we
                  samen door in een gesprek van ruim anderhalf uur. Aan het eind belde Natalie in.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 text-lg leading-relaxed text-g300">
                  Zo&apos;n analyse maken we voor elk bedrijf dat een gesprek met ons plant. Je ziet waar je staat,
                  voordat je ergens aan vastzit.
                </p>
              </Reveal>
            </div>
            <div className="space-y-3">
              {analysePunten.map((p, i) => (
                <Reveal key={p} delay={0.08 + i * 0.07}>
                  <div className="flex gap-4 chamf chamf-lg border border-[var(--color-line-strong)] bg-s1/70 p-5 md:p-6">
                    <span className="grid h-9 w-9 shrink-0 place-items-center chamf-sm bg-blue font-display text-sm font-extrabold text-white">
                      {i + 1}
                    </span>
                    <p className="self-center text-[1rem] leading-relaxed text-g200">{p}</p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.36}>
                <div className="pt-3">
                  <Button href="/contact" variant="primary">
                    Plan je eigen analysegesprek
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════ STAP 02 · ONBOARDING ═══════════ */}
      <section id="onboarding" className="on-light relative scroll-mt-28 py-20 md:py-28">
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Stap {fase("onboarding").nr} · {fase("onboarding").titel}</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
              lines={[{ text: "Eén formulier," }, { text: "samen ingevuld.", className: "text-g600" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-g600">
                Na het akkoord kregen Natalie en Marcel één formulier in zestien delen: hun verhaal, hun diensten,
                hun werkwijze, en wat er wel en niet op de site mocht. Acht blokken stonden al ingevuld met wat we uit
                de gesprekken wisten. Bij die blokken hoefden ze alleen te bevestigen of aan te vullen, en dat deden ze samen.
              </p>
            </Reveal>
          </div>

          <div className="mt-12">
            <StatGrid items={onboardingStats} tone="light" />
          </div>

          <div className="mt-14">
            <Reveal>
              <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-blue">Van antwoord naar website</p>
            </Reveal>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {onboardingKoppelingen.map((k, i) => (
                <Reveal key={k.vraag} delay={(i % 2) * 0.06} className={`h-full ${i === onboardingKoppelingen.length - 1 && onboardingKoppelingen.length % 2 ? "md:col-span-2" : ""}`}>
                  <div className="flex h-full flex-col chamf chamf-lg border border-ink/10 bg-white p-6 shadow-[0_20px_50px_-34px_rgba(0,0,0,0.3)] md:p-7">
                    <span className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-g600">Uit het formulier · {k.vraag}</span>
                    <p className="mt-2 font-display text-lg font-extrabold leading-snug tracking-tight text-ink">{k.antwoord}</p>
                    <div className="mt-5 flex flex-1 items-end gap-3 border-t border-ink/[0.07] pt-4">
                      <span className="grid h-6 w-6 shrink-0 place-items-center chamf-sm bg-blue text-[0.7rem] font-bold text-white" aria-hidden>
                        →
                      </span>
                      <p className="text-[0.92rem] leading-snug text-g700">
                        <span className="font-semibold text-ink">Op de site: </span>
                        {k.landt}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════ STAP 03 · ONDERZOEK ═══════════ */}
      <section id="onderzoek" className="relative scroll-mt-28 overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full bg-blue/15 blur-[150px]" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Stap {fase("onderzoek").nr} · {fase("onderzoek").titel}</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
              lines={[{ text: "Bovenaan op één punt." }, { text: "Nergens op de rest.", className: "text-blue-text" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-g300">
                Voordat er één pagina bestond, hebben we Google Maps doorgemeten op een raster van 11 bij 11 punten rond
                Ypenburg. Vijftien punten lagen in zee en vielen af. Vanaf de 106 die overbleven, zochten we op elke
                term die voor Wurms telt, zoals een familie daar zou zoeken. Daarnaast de zoekvolumes van bijna 1.500
                termen, de vragen die families in Google stellen, en de bedrijven in de kaartresultaten.
              </p>
            </Reveal>
          </div>

          <div className="mt-12">
            <StatGrid items={onderzoekStats} tone="dark" />
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10">
              <KustRaster />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-6 chamf chamf-lg border border-[var(--color-line-strong)] bg-s1/50 p-6 md:grid-cols-[auto_1fr] md:items-center md:gap-8 md:p-8">
              <span className="font-display text-xs font-bold uppercase tracking-[0.1em] text-blue-text">De diagnose</span>
              <p className="text-[1.02rem] leading-relaxed text-g200">
                Google kende hun adres, maar wist niet wat ze deden. Vanaf hun eigen adres stonden ze in het kaartje op
                tien van de elf zoektermen in de top 3, maar hun website stond bij geen enkele in de top 10. Wat helpt,
                is diepte: een eigen pagina per dienst, dezelfde diensten in het
                Google-profiel, en categorieën die passen bij wat ze doen. Lees meer over{" "}
                <Link href="/diensten/lokale-seo" className="font-semibold text-blue-text hover:underline">
                  onze aanpak voor lokale vindbaarheid
                </Link>{" "}
                en over{" "}
                <Link href="/diensten/google-bedrijfsprofiel-optimaliseren" className="font-semibold text-blue-text hover:underline">
                  een bedrijfsprofiel goed inrichten
                </Link>
                .
              </p>
            </div>
          </Reveal>

          {/* het woordenboek */}
          <div className="mt-20 border-t border-[var(--color-line)] pt-14">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow>Uit het onderzoek · Het woordenboek</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-paper sm:text-3xl">
                  De woorden die families typen, en de woorden die we bewust lieten liggen.
                </h3>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-g300">
                  Op &ldquo;uitvaartverzekering&rdquo; wordt ruim twaalfduizend keer per maand gezocht. Een bureau dat
                  alleen naar volume kijkt, had Wurms daarop gezet. Maar wie zo zoekt, wil een polis, en die verkopen
                  ze niet. Wat ze wel wilden: uitleggen dat je met elke verzekering vrij bent in je keuze van
                  uitvaartverzorger. Dat kreeg een eigen pagina.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {[
                { kop: "Wel: zoals families het zeggen", items: woordenWel, wel: true },
                { kop: "Bewust niet: veel volume, verkeerde vraag", items: woordenNiet, wel: false },
              ].map((kol, k) => (
                <Reveal key={kol.kop} delay={k * 0.08} className="h-full">
                  <div className="h-full chamf chamf-lg border border-[var(--color-line-strong)] bg-s1/70 p-6 md:p-7">
                    <p className={`font-display text-sm font-extrabold ${kol.wel ? "text-blue-text" : "text-g400"}`}>{kol.kop}</p>
                    <ul className="mt-5 divide-y divide-[var(--color-line)]">
                      {kol.items.map((w) => (
                        <li key={w.woord} className="flex items-start justify-between gap-5 py-3.5 first:pt-0 last:pb-0">
                          <span>
                            <span className={`block font-semibold ${kol.wel ? "text-paper" : "text-g300 line-through decoration-g600"}`}>{w.woord}</span>
                            <span className="mt-0.5 block text-[0.85rem] leading-snug text-g500">{w.noot}</span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block font-display text-lg font-extrabold tabular-nums text-paper">{w.volume.toLocaleString("nl-NL")}</span>
                            <span className="block text-[0.62rem] uppercase tracking-[0.08em] text-g600">per maand</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════ STAP 04 · GOOGLE-PROFIEL ═══════════ */}
      <section id="profiel" className="on-light relative scroll-mt-28 py-20 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>Stap {fase("profiel").nr} · {fase("profiel").titel}</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
                lines={[{ text: "Het profiel en de site" }, { text: "vertellen hetzelfde.", className: "text-g600" }]}
              />
              <Reveal delay={0.12}>
                <p className="mt-6 text-lg leading-relaxed text-g600">
                  Google Maps kijkt naar de categorieën en diensten in het bedrijfsprofiel, en zoekt op de website naar
                  bevestiging. Het profiel van Wurms had één categorie en geen enkele dienst. Nu zijn het drie
                  categorieën, elk met een eigen pagina, en 28 diensten die elk een zin van de site als beschrijving
                  hebben.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.18}>
              <p className="text-lg leading-relaxed text-g600">
                De categorie Uitvaartcentrum kreeg een pagina over opbaren, zonder te beweren dat ze een eigen gebouw
                hebben. Een crematorium zijn ze niet, dus die categorie bleef bewust weg. Het profiel kreeg ook een
                nieuwe omschrijving, foto&apos;s, producten en een groter werkgebied.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="mt-12">
              <ProfielSpiegel />
            </div>
          </Reveal>
          <div className="mt-12">
            <StatGrid items={profielStats} tone="light" />
          </div>
        </Container>
      </section>

      {/* ═══════════ STAP 05 · HET MERK ═══════════ */}
      <section id="merk" className="relative scroll-mt-28 overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -left-40 top-24 h-[520px] w-[520px] rounded-full bg-blue/12 blur-[150px]" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Stap {fase("merk").nr} · {fase("merk").titel}</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
              lines={[{ text: "Het merk bestond al." }, { text: "Wij bouwden erop verder.", className: "text-blue-text" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-g300">
                Natalie en Marcel hadden al een logo en een brandbook, gemaakt door een ander bureau. Daar zetten we geen
                nieuw merkboek overheen. We keken wel goed naar wat er al was: het logo is één doorgaande lijn, &ldquo;Wurms&rdquo; in handschrift, en de
                laatste haal van de s wordt een vlinder.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12">
              <LogoBlijftHeel />
            </div>
          </Reveal>

          <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
            <div>
              <Reveal>
                <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-paper sm:text-3xl">
                  Kleuren uit hun brandbook. De nacht uit het concept.
                </h3>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-g300">
                  Drie kleuren uit het brandbook zijn de accenten. De grond kwam uit het concept dat we vóór het
                  akkoord maakten: crème voor de dag, nachtbruin voor de nacht.
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {merkKleuren.map((k, i) => (
                <Reveal key={k.hex} delay={i * 0.05} className="h-full">
                  <div className="h-full overflow-hidden chamf chamf-lg border border-[var(--color-line-strong)] bg-s1">
                    <div className="flex h-24 items-end p-3" style={{ background: k.hex }}>
                      <span className={`font-mono text-[0.72rem] font-semibold ${k.licht ? "text-[#3E2F28]" : "text-white"}`}>{k.hex}</span>
                    </div>
                    <div className="p-3.5">
                      <p className="text-sm font-semibold text-paper">{k.naam}</p>
                      <p className="mt-0.5 text-[0.75rem] leading-snug text-g500">{k.herkomst}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <p className="mt-12 max-w-2xl text-[1rem] leading-relaxed text-g400">
              Een merkboek hoorde dit keer niet bij de opdracht, want het merk stond al. Ons werk was het laten werken
              op een website. Lees ook wanneer we{" "}
              <Link href="/diensten/branding" className="font-semibold text-blue-text hover:underline">
                een merk opnieuw vastleggen
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ STAP 06 · ONTWERP ═══════════ */}
      <section id="ontwerp" className="on-light relative scroll-mt-28 py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow>Stap {fase("ontwerp").nr} · {fase("ontwerp").titel}</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.3rem]"
                lines={[{ text: "Rust als regel." }, { text: "Bellen staat voorop.", className: "text-g600" }]}
              />
              <Reveal delay={0.12}>
                <p className="mt-6 text-lg leading-relaxed text-g600">
                  Wie een uitvaartondernemer zoekt, heeft vaak net iemand verloren. Dus opent er niets vanzelf: de
                  pop-up en het reviewvenster openen pas als je erop klikt. Bellen staat boven het formulier, op elke
                  pagina, met erbij: dag en nacht. De kleuren zijn zacht en er is veel lucht.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 text-lg leading-relaxed text-g600">
                  Een portfolio kan in dit vak niet: geen gezichten van families, geen foto&apos;s van een afscheid. Er
                  waren vier eigen foto&apos;s van Natalie en Marcel, en waar geen eigen beeld was, kozen we rustige
                  sfeerbeelden zonder mensen. Het werk zelf laat de site zien in de inhoud: getekende kaarten, een
                  programmablad, een checklist.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <p className="mt-6 text-sm text-g600">Beweeg over het scherm of scrol erin om door de homepage te gaan.</p>
              </Reveal>
            </div>

            <div className="grid grid-cols-[1fr_0.42fr] items-start gap-4 sm:gap-6">
              <Reveal delay={0.08}>
                <ScrollBrowser src={`${IMG}/site-home-lang.jpg`} alt="De volledige homepage van Wurms Uitvaartzorg op desktop" url={c.url} breed={1100} hoog={10946} venster="aspect-[10/13]" />
              </Reveal>
              <Reveal delay={0.14}>
                <ScrollBrowser src={`${IMG}/site-home-lang-mobiel.jpg`} alt="De homepage van Wurms Uitvaartzorg op een telefoon" url={c.url} breed={412} hoog={16000} venster="aspect-[9/19.5]" mobiel />
              </Reveal>
            </div>
          </div>

          <div className="mt-20">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow>Gemaakt op hun vak</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                  Zes onderdelen die alleen bij hen passen.
                </h3>
              </Reveal>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {eigenElementen.map((e, i) => (
                <Reveal key={e.kop} delay={(i % 2) * 0.08} className="h-full">
                  <figure className="group h-full overflow-hidden chamf chamf-lg border border-ink/10 bg-white shadow-[0_30px_70px_-45px_rgba(0,0,0,0.45)]">
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/[0.07]">
                      <Image src={e.src} alt={e.alt} fill sizes="(max-width: 768px) 92vw, 560px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                    </div>
                    <figcaption className="p-6 md:p-7">
                      <span className="font-display text-xs font-bold text-blue">0{i + 1}</span>
                      <p className="mt-2 font-display text-lg font-extrabold leading-tight tracking-tight text-ink">{e.kop}</p>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-g600">{e.tekst}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════ STAP 07 · TEKSTEN EN BOUW ═══════════ */}
      <section id="bouw" className="relative scroll-mt-28 overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <div className="animate-glow pointer-events-none absolute -right-40 top-16 h-[520px] w-[520px] rounded-full bg-blue/15 blur-[150px]" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>Stap {fase("bouw").nr} · {fase("bouw").titel}</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
                lines={[{ text: "Achtendertig pagina's," }, { text: "elk met één taak.", className: "text-blue-text" }]}
              />
              <Reveal delay={0.12}>
                <p className="mt-6 text-lg leading-relaxed text-g300">
                  Elke dienst kreeg een eigen pagina: van crematie en begraven tot repatriëring, rouwvervoer en
                  stervensbegeleiding. De teksten leggen uit wat een familie in die dagen wil weten, in de woorden die ze
                  zelf gebruiken. Natalie en Marcel lazen mee; schrijven deden wij.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 text-lg leading-relaxed text-g300">
                  De teksten gingen door zeven onafhankelijke controlerondes. In elke ronde stopten we er bewust vijf
                  fouten in om te testen of de controle ze vond, en alle 35 werden gevonden.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <LighthouseRingen lighthouse={lighthouse} />
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {pijlers.map((p, i) => (
              <Reveal key={p.kop} delay={i * 0.07} className="h-full">
                <div className="h-full chamf chamf-lg border border-[var(--color-line-strong)] bg-s1/70 p-6 md:p-7">
                  <h3 className="font-display text-lg font-extrabold leading-tight tracking-tight text-paper">{p.kop}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {p.punten.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[0.93rem] leading-relaxed text-g300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 chamf-sm bg-blue-text" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-10 text-[1rem] leading-relaxed text-g400">
              Benieuwd hoe zo&apos;n traject voor jou zou lopen? Lees{" "}
              <Link href="/diensten/website-laten-maken" className="font-semibold text-blue-text hover:underline">
                hoe een websitetraject verloopt
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ STAP 08 · SAMENWERKING EN LIVEGANG ═══════════ */}
      <section id="livegang" className="on-light relative scroll-mt-28 py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>Stap {fase("livegang").nr} · {fase("livegang").titel}</Eyebrow>
              </Reveal>
              <LineReveal
                as="h2"
                className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.6rem]"
                lines={[{ text: "Zij hielden de regie," }, { text: "wij deden het werk.", className: "text-g600" }]}
              />
              <Reveal delay={0.12}>
                <p className="mt-6 text-lg leading-relaxed text-g600">
                  In de uitvaartzorg gaat de telefoon altijd voor. Dus werkten we zo dat Natalie en Marcel alleen nodig
                  waren waar het echt om hen ging: vertellen, kijken en zeggen wat er niet klopte. Drie gesprekken, en
                  een besloten testversie met een knop waarmee ze op elke plek van elke pagina een opmerking konden
                  zetten. Natalie liep alle 38 pagina&apos;s door en vinkte ze een voor een af.
                </p>
              </Reveal>
            </div>
            <div>
              <Reveal delay={0.12}>
                <p className="text-lg leading-relaxed text-g600">
                  Op 4 december liepen we de site samen nog één keer door, en gaf Marcel akkoord. Dezelfde dag ging hij
                  live. Hun e-mail bleef waar hij was en bleef gewoon werken.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <a
                  href={`https://${c.url}`}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline"
                >
                  Bekijk de live site
                  <span aria-hidden>↗</span>
                </a>
              </Reveal>
            </div>
          </div>
          <div className="mt-12">
            <StatGrid items={samenwerkingStats} tone="light" />
          </div>
        </Container>
      </section>

      <MarcelAanHetWoord />

      {/* de tijdlijn, van nacht naar ochtend */}
      <section className="relative overflow-hidden bg-s0 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Het hele traject, van nacht naar ochtend</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
              lines={[{ text: "Van eerste telefoontje" }, { text: "tot livegang.", className: "text-blue-text" }]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-g300">
                Zeventien momenten op de lijn waarop hun vlinder vliegt. De roze fonkelingen zijn de momenten waarop
                Natalie of Marcel zelf aan zet was. Tik op een moment.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="mt-12">
              <NachtTijdlijn />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════ HERKEN JE DIT ═══════════ */}
      <section className="on-light relative py-20 md:py-28">
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Herken je dit?</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
              lines={[{ text: "Bekend in je eigen buurt." }, { text: "Maar daarbuiten?", className: "text-g600" }]}
            />
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                kop: "Je wordt gevonden waar je zit, niet waar je werkt",
                tekst: "Wurms stond bovenaan in Ypenburg en nergens in de rest van Den Haag. Dat zien we vaak: het profiel staat, maar de site vertelt Google niet wat je doet en waar.",
              },
              {
                kop: "Je vak vraagt om rust",
                tekst: "Niet elke branche wil pop-ups en knipperende knoppen. Een goede site past bij hoe de mensen zich voelen die jou zoeken.",
              },
              {
                kop: "Je hebt al een merk dat je mooi vindt",
                tekst: "Dat hoef je niet weg te gooien. Wij laten je logo en je kleuren werken op een site.",
              },
            ].map((k, i) => (
              <Reveal key={k.kop} delay={i * 0.07} className="h-full">
                <div className="h-full chamf chamf-lg border border-ink/10 bg-white p-6 shadow-[0_20px_50px_-34px_rgba(0,0,0,0.3)] md:p-7">
                  <span className="font-display text-xs font-bold text-blue">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-extrabold leading-tight tracking-tight text-ink">{k.kop}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-g600">{k.tekst}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Button href="/groei-analyse" variant="primary">
                Vraag je gratis groei-analyse aan
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <CasesCarousel tone="light" eyebrow="Meer cases" heading={["Meer werk uit", "de praktijk."]} />

      <CtaBlock
        h2="Ook zo'n traject voor jouw bedrijf?"
        body="Vraag een gratis groei-analyse aan. Je krijgt dezelfde soort analyse als Natalie en Marcel: waar je nu staat in Google, en wat er beter kan."
      />
    </main>
  );
}
