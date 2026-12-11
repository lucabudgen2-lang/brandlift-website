import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { voorWie } from "@/lib/site";

/* BL-04 · VOOR WIE · een smalle band op de homepage.

   Was een drieluik met foto's van 1.100 pixels hoog; "vakbedrijven" staat
   al in de hero, het probleem en de diensten, dus hier volstaan drie
   regels met elk een link (homepage-audit-2026-12). Zonder nummers en
   zonder streepje in de kop. De link naar /voor-wie/vakbedrijven is de
   hublink uit seo-ronde-2 (besluit 6, ankerregister nr. 6) en blijft
   letterlijk staan. Teksten uit lib/site.ts (voorWie). */

/* "Hoveniers", "Schilders" wordt "Hoveniers, schilders": alleen de
   hoofdletter van een gewoon woord gaat eraf, een afkorting als B2B
   blijft staan. Een samentrekking als "renovatie- en bouwbedrijven" blijft
   op één regel: anders breekt de browser na het streepje en lijkt het een
   afgebroken woord. */
function Opsomming({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((w, i) => {
        const woord = i > 0 && /^[A-Z][a-zà-ÿ]/.test(w) ? w[0].toLowerCase() + w.slice(1) : w;
        return (
          <span key={w}>
            {i > 0 && ", "}
            {woord.includes("- ") ? <span className="whitespace-nowrap">{woord}</span> : woord}
          </span>
        );
      })}
      .
    </>
  );
}

export function VoorWie() {
  return (
    <section id="voor-wie" className="on-light relative border-t border-ink/10 py-14 md:py-20">
      <Container className="grid gap-x-16 gap-y-9 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <div>
          <Reveal>
            <Eyebrow>{voorWie.eyebrow}</Eyebrow>
          </Reveal>
          <Kop
            regels={["Voor bedrijven die al goed werk leveren,", "en online willen groeien."]}
            as="h2"
            maat="h2klein"
            className="mt-5 text-ink"
            tweedeRegel="text-blue"
          />
        </div>

        <ul className="border-b border-ink/15">
          {voorWie.panels.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.05}>
              <div id={p.id} className="grid scroll-mt-32 gap-x-10 gap-y-3 border-t border-ink/15 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
                <div>
                  <h3 className="font-display text-xl font-extrabold leading-snug tracking-tight text-ink">{p.label}</h3>
                  <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-g700"><Opsomming items={p.items} /></p>
                </div>
                <Link
                  href={p.href}
                  className="group inline-flex w-fit items-center gap-1.5 text-[0.95rem] font-semibold text-blue underline decoration-blue/30 underline-offset-4 transition-colors hover:decoration-blue"
                >
                  {p.linkLabel}
                  <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
