import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { site, denHaag } from "@/lib/site";

/* BL-11 · DEN HAAG · "het kaartblad" (ronde 2, 17 dec 2026).

   De homepage is eigenaar van Den Haag (SEO ronde 2). De sectie is gezet
   als een kaartblad: bovenaan de titel, dan de kaart over de volle breedte
   van het scherm, en eronder de legenda in drie kolommen (stadsdelen,
   wijken, regio) met in de marge de SEO-alinea en de vijf stadspagina's.

   De kaart is de Maps-embed van het eigen profiel. Vaste regel van Luca:
   die blijft en is altijd zichtbaar, dus geen klik-gevel en geen eigen
   kaart ervoor in de plaats. Hij staat uitgezoomd op de hele stad, zodat
   de speld tussen de stadsdelen en de regioplaatsen ligt die eronder staan.

   Wat Google zelf in de embed zet, blijft vrij: de profielkaart
   linksboven, de laagkeuze linksonder, het logo middenonder en de
   bediening en voorwaarden rechtsonder (gemeten op 1440 x 520, 17 dec).
   Onze adresplaat hangt daarom rechtsboven. Het filter haalt alleen wat
   kleur weg; de kaart blijft licht en leesbaar.

   Scrollen: de embed vraagt zelf om Ctrl of twee vingers voordat hij de
   kaart verschuift, dus wiel en veeg gaan gewoon door de pagina (getest
   met wiel op 1440 en met één vinger op 390). Op een telefoon staat de
   kaart bovendien binnen de marge en is hij lager dan het scherm, zodat
   er altijd een strook naast en boven of onder de kaart overblijft. */

const KAART_SRC =
  "https://www.google.com/maps?q=Brandlift,%20Guirlande%20118,%202496%20WT%20Den%20Haag&z=12&hl=nl&output=embed";

/* Zonder script: de reveal-beginstand ongedaan. */
const ZONDER_SCRIPT = `#lokaal [style]{opacity:1!important;transform:none!important}`;

/* Namen als register: de schuine blauwe streep uit de hero als scheiding. */
function Namen({ namen }: { namen: readonly string[] }) {
  return (
    <>
      {namen.map((n, j) => (
        <span key={n} className="inline-flex items-center gap-2.5 whitespace-nowrap">
          {n}
          {j < namen.length - 1 && (
            <span aria-hidden className="inline-block h-[0.95em] w-[2px] skew-x-[-24deg] bg-blue" />
          )}
        </span>
      ))}
    </>
  );
}

/* De adresplaat: naam, adres en telefoon, gelijk aan het Google-profiel. */
function Adresplaat({ className = "" }: { className?: string }) {
  return (
    <address className={`not-italic ${className}`}>
      <span aria-hidden className="block h-[3px] w-10 bg-blue" />
      <span className="mt-3.5 block font-display text-xl font-extrabold leading-none tracking-tight text-paper">
        {site.name}
      </span>
      <span className="mt-2 block text-[0.95rem] leading-snug text-g200">
        {site.street}, {site.postalCode} {site.city}
      </span>
      <PhoneLink
        className="mt-1.5 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-blue-text hover:underline"
        iconSize={15}
      />
    </address>
  );
}

export function LocalDenHaag() {
  const [stadsdelen, wijken, regio] = denHaag.gebieden;

  return (
    <section id="lokaal" className="relative overflow-hidden bg-s0 pb-20 pt-20 md:pb-28 md:pt-28">
      <noscript>
        <style>{ZONDER_SCRIPT}</style>
      </noscript>
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />

      {/* ── de titel van het blad ── */}
      <Container className="relative grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <Reveal>
            <Eyebrow>{denHaag.eyebrow}</Eyebrow>
          </Reveal>
          <LineReveal
            as="h2"
            className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.3rem] xl:text-[2.75rem]"
            lines={[
              { text: "Gebouwd vanuit Den Haag.", className: "[text-wrap:balance]" },
              { text: "Gemaakt voor groei in", className: "text-g300" },
              { text: "heel Nederland.", className: "text-g300" },
            ]}
          />
        </div>
        <Reveal delay={0.12}>
          <p className="max-w-xl text-[1.05rem] leading-relaxed text-g300 lg:pb-1.5">{denHaag.body}</p>
        </Reveal>
      </Container>

      {/* ── de kaart: vanaf md over de volle breedte, op een telefoon binnen de marge ── */}
      <div className="relative mt-12 px-6 md:mt-16 md:px-0">
        <div className="relative overflow-hidden rounded-[13px] border border-[var(--color-line-strong)] bg-s1 md:rounded-none md:border-x-0">
          <iframe
            title={`${site.name} op Google Maps - ${site.street}, ${site.city}`}
            src={KAART_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[340px] w-full border-0 [filter:grayscale(0.5)_contrast(1.04)] md:h-[clamp(420px,40vw,620px)]"
          />

          {/* de adresplaat hangt rechtsboven op de lijn van de container */}
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden md:block">
            <Container className="flex justify-end">
              <Adresplaat className="pointer-events-auto mt-6 w-[19rem] chamf-sm bg-s0 px-6 pb-2.5 pt-0 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]" />
            </Container>
          </div>
        </div>

        {/* op een telefoon staat het adres onder de kaart */}
        <Adresplaat className="mt-5 md:hidden" />
      </div>

      {/* ── de legenda ── */}
      <Container className="relative mt-12 md:mt-16">
        <dl className="grid gap-x-12 gap-y-9 lg:grid-cols-[1fr_1.25fr_0.8fr]">
          {[stadsdelen, wijken, regio].map((g, i) => (
            <Reveal key={g.label} delay={0.05 + i * 0.06}>
              <div className="relative border-t border-[var(--color-line-strong)] pt-5">
                <span aria-hidden className="absolute -top-px left-0 h-[3px] w-10 bg-blue" />
                <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-g500">
                  {g.label}
                </dt>
                <dd
                  className={`mt-4 flex flex-wrap gap-x-2.5 gap-y-2 leading-snug ${
                    i === 0 ? "font-display text-[1.15rem] font-bold text-paper" : "text-[0.97rem] text-g200"
                  }`}
                >
                  <Namen namen={g.namen} />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        {/* ── de marge: wie alleen gevonden wil worden, en de vijf andere steden ── */}
        <div className="mt-12 grid gap-x-16 gap-y-9 border-t border-[var(--color-line)] pt-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <Reveal>
            <p className="max-w-xl text-base leading-relaxed text-g400">
              {denHaag.seo.voor}
              <Link
                href={denHaag.seo.link.href}
                className="font-semibold text-blue-text underline decoration-blue-text/40 underline-offset-4 transition-colors hover:decoration-blue-text"
              >
                {denHaag.seo.link.anker}
              </Link>
              {denHaag.seo.na}
            </p>
          </Reveal>

          {/* De vijf andere stadspagina's (bevroren). Den Haag zelf staat er
              niet meer tussen: dat is deze pagina. */}
          <Reveal delay={0.08}>
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-g500">
              Website laten maken in
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-x-6">
              {denHaag.steden.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="group inline-flex min-h-11 items-center gap-1.5 font-display text-[1.15rem] font-bold tracking-tight text-paper"
                  >
                    <span className="border-b-2 border-blue/50 pb-0.5 transition-colors duration-150 group-hover:border-blue-text">
                      {s.city}
                    </span>
                    <span aria-hidden className="text-blue-text transition-transform duration-150 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
