import Image from "next/image";
import Link from "next/link";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { heel } from "@/components/templates/delen/heel";
import { EykelenboomCijfer } from "@/components/templates/delen/Aanbod";
import { AnalyseStappen } from "@/components/forms/AnalyseStappen";
import { AANBOD_GROEI_ANALYSE } from "@/lib/sjablonen/aanbod";
import { site, finalCta, cta, reviews, contactHome } from "@/lib/site";

/* BL-13 · CONTACT OP DE HOMEPAGE · de ene plek waar de groei-analyse
   helemaal wordt uitgelegd: wat we bekijken, drie stappen, een half uur
   (homepage-audit-2026-12). Rechts het stappenformulier, links de uitleg
   en wie je spreekt: Luca's gezicht, de score op Google en het nummer.

   Andere pagina's houden components/sections/FinalCta.tsx met het
   bestaande formulier; dit is alleen de homepage. Teksten: finalCta en
   contactHome in lib/site.ts, AANBOD_GROEI_ANALYSE in lib/sjablonen. De
   score en het aantal reviews komen uit lib/google-stand.json (via
   reviews), het nummer uit site. NAP-blok blijft: de homepage is de
   landingspagina van het Google-profiel. */

const FORMULIER = { naam: AANBOD_GROEI_ANALYSE.naam, ...AANBOD_GROEI_ANALYSE.formulier };

function Sterren() {
  return (
    <span className="flex gap-0.5 text-[#FBBC05]" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.2l1.2-6.6L2.5 9l6.6-.9L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export function ContactHome() {
  const score = reviews.rating.toFixed(1).replace(".", ",");
  const dagen = site.hours.days.replace(" - ", " t/m ");

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-s0 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />

      <Container className="relative">
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          {/* ── de uitleg ── */}
          <div>
            <Reveal>
              <Eyebrow>{finalCta.eyebrow}</Eyebrow>
            </Reveal>
            <Kop
              regels={["Klaar om je website serieuzer voor je bedrijf", "te laten werken?"]}
              as="h2"
              className="mt-5 text-paper"
              tweedeRegel="text-blue-text"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-g300">{heel(finalCta.body)}</p>
            </Reveal>

            {/* drie stappen aan één lijn, zonder cijfers */}
            <Reveal delay={0.14}>
              <p className="mt-9 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-g400">
                {contactHome.stappenKop}
              </p>
              <ol className="relative mt-4 max-w-xl">
                <span aria-hidden className="absolute bottom-4 left-[5px] top-4 w-px bg-[var(--color-line-strong)]" />
                {finalCta.steps.map((s) => (
                  <li key={s} className="relative border-b border-[var(--color-line)] py-3.5 pl-9 text-[1.05rem] font-medium leading-snug text-g100">
                    <span aria-hidden className="absolute left-0 top-[1.2rem] h-[11px] w-[11px] bg-blue" />
                    {heel(s)}
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* wie je spreekt */}
            <Reveal delay={0.18}>
              <div className="mt-9 flex max-w-xl items-start gap-5 chamf chamf-lg border border-[var(--color-line-strong)] bg-s1 p-5 sm:p-6">
                <span className="block h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden chamf-sm border border-blue/50 sm:h-20 sm:w-20">
                  <Image
                    src="/images/portrait-luca-chip.jpg"
                    alt={`${site.founder}, oprichter van Brandlift`}
                    width={160}
                    height={160}
                    className="h-full w-full object-cover"
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-paper">{contactHome.spreekt}</p>
                  <p className="mt-0.5 text-sm font-semibold text-g300">{site.founder}, oprichter</p>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-g300">{contactHome.spreektTekst}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--color-line)] pt-4">
                    <span className="flex items-center gap-2 text-sm">
                      <span className="font-display text-lg font-extrabold leading-none text-paper">{score}</span>
                      <Sterren />
                      <span className="text-g300">
                        {reviews.count} reviews op {reviews.source}
                      </span>
                    </span>
                    <PhoneLink className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-blue-text hover:underline" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── het stappenformulier: geen Reveal, zodat het (en de noscript-regel)
              ook zonder JavaScript zichtbaar is (review 11 dec) ── */}
          <div>
            <AnalyseStappen aanbod={FORMULIER} idPrefix="final-" />
            <div className="mt-5 flex flex-col gap-2.5">
              {/* geen microcopy hier: het formulier zegt al "Gratis en vrijblijvend"
                  en de intro links "Geen salespitch" (review 11 dec) */}
              <EykelenboomCijfer />
              <Link
                href={cta.secondaryContact.href}
                className="group mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-g100 underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
              >
                {cta.secondaryContact.label}
                <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── NAP: gelijk aan het Google-profiel ── */}
        <address className="mt-14 grid gap-x-10 gap-y-6 border-t border-[var(--color-line-strong)] pt-8 not-italic sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-g500">Adres</p>
              <p className="mt-2 text-sm leading-relaxed text-g100">
                {site.name}
                <br />
                {site.street}
                <br />
                {site.postalCode} {site.city}
              </p>
            </div>
            <div>
              <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-g500">Bereikbaar</p>
              <p className="mt-2 text-sm leading-relaxed text-g100">
                {dagen}, {site.hours.open} tot {site.hours.close} uur
              </p>
              <PhoneLink className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-blue-text hover:underline" />
            </div>
            <div>
              <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-g500">E-mail</p>
              <a href={`mailto:${site.email}`} className="mt-2 block text-sm font-semibold text-blue-text hover:underline">
                {site.email}
              </a>
              <p className="mt-1 text-sm text-g500">KvK {site.kvk}</p>
            </div>
            <div>
              <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-g500">Volg ons</p>
              <p className="mt-2 flex gap-5">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-g200 transition-colors hover:text-paper">
                  Instagram
                </a>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-g200 transition-colors hover:text-paper">
                  Facebook
                </a>
              </p>
            </div>
          </address>
      </Container>
    </section>
  );
}
