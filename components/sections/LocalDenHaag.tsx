import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { site, denHaag } from "@/lib/site";

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

/* BL-11 · DEN HAAG - de homepage is eigenaar van Den Haag (SEO ronde 2).
   Links het werkgebied als register (stadsdelen, wijken, regio), rechts de
   Maps-embed van het eigen profiel. De embed is altijd zichtbaar (geen
   klik-gevel) en staat uitgezoomd op de hele stad, zodat de speld tussen de
   stadsdelen ligt die ernaast staan. */
export function LocalDenHaag() {
  return (
    <section id="lokaal" className="relative overflow-hidden bg-s0 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />

      <Container className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <Reveal>
            <Eyebrow>{denHaag.eyebrow}</Eyebrow>
          </Reveal>
          <LineReveal
            as="h2"
            className="mt-5 text-3xl leading-[1.06] sm:text-4xl lg:text-[2.7rem]"
            lines={[
              { text: "Gebouwd vanuit Den Haag." },
              { text: "Gemaakt voor groei in", className: "text-g300" },
              { text: "heel Nederland.", className: "text-g300" },
            ]}
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-g300">{denHaag.body}</p>
          </Reveal>

          {/* Stadsdelen, wijken en regio: verhuisd van de vervallen stadspagina.
              Een lijst namen is geen rij knoppen: gezet als register, met de
              schuine blauwe streep uit de hero als scheiding. */}
          <dl className="mt-9 border-t border-[var(--color-line-strong)]">
            {denHaag.gebieden.map((g, i) => (
              <Reveal key={g.label} delay={0.05 + i * 0.05}>
                <div className="grid gap-x-8 gap-y-2 border-b border-[var(--color-line)] py-5 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                  <dt className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-g500 sm:pt-1">{g.label}</dt>
                  <dd className={`flex flex-wrap gap-x-2.5 gap-y-1.5 leading-snug ${i === 0 ? "font-display text-lg font-bold text-paper" : "text-[0.95rem] text-g200"}`}>
                    {g.namen.map((n, j) => (
                      <span key={n} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                        {n}
                        {j < g.namen.length - 1 && (
                          <span aria-hidden className="inline-block h-[0.95em] w-[2px] skew-x-[-24deg] bg-blue" />
                        )}
                      </span>
                    ))}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-g400">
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
          <Reveal delay={0.26}>
            <div className="mt-8 border-t border-[var(--color-line)] pt-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-g600">
                Website laten maken in
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {denHaag.steden.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="group inline-flex items-center gap-2 chamf-sm border border-[var(--color-line-strong)] bg-s1/70 px-3.5 py-2 text-sm font-medium text-g100 transition-colors hover:border-blue/50 hover:text-paper"
                  >
                    <span className="h-1.5 w-1.5 chamf-sm bg-blue" />
                    {s.city}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Google-profiel kaart */}
        <Reveal delay={0.1} className="lg:sticky lg:top-32">
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="animate-glow pointer-events-none absolute -inset-4 -z-10 rounded-[32px] bg-blue/20 blur-[70px]" />
            <div className="relative overflow-hidden chamf chamf-lg border border-[var(--color-line-strong)] bg-s1 shadow-[0_44px_100px_-45px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-square">
                <iframe
                  title={`${site.name} op Google Maps - ${site.street}, ${site.city}`}
                  src="https://www.google.com/maps?q=Brandlift,%20Guirlande%20118,%202496%20WT%20Den%20Haag&z=12&hl=nl&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                />
              </div>
              {/* address bar */}
              <div className="flex items-center gap-3 border-t border-[var(--color-line)] bg-s0 px-5 py-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center chamf-sm bg-blue/15 text-blue-text">
                  <PinIcon />
                </span>
                <div className="leading-tight">
                  <span className="block text-sm font-semibold text-paper">{site.name}</span>
                  <span className="block text-xs text-g500">
                    {site.street}, {site.postalCode} {site.city}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
