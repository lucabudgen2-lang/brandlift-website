import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { heel } from "@/components/templates/delen/heel";

/* ETAGEBORD · het overzicht op /diensten (SEO ronde 2).

   Het bord dat in de hal naast de lift hangt: per verdieping wat je er
   vindt. Vier groepen, gelijk aan het megamenu (REDIRECTS-EN-NAV §2.1):
   Website, Vindbaarheid, Merk en Groei. Geen kaarten en geen iconen: een
   groepsnaam links, rechts per dienst één regel met naam, stippellijn en
   wat het is. De hele regel is de link. */

export type BordGroep = {
  id: string;
  naam: string;
  regel: string;
  diensten: readonly { label: string; href: string; regel: string }[];
};

export function DienstenBord({
  eyebrow,
  kop,
  intro,
  groepen,
}: {
  eyebrow: string;
  kop: readonly string[];
  intro: string;
  groepen: readonly BordGroep[];
}) {
  return (
    <section id="overzicht" className="on-light relative py-20 md:py-28">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Kop regels={kop} as="h2" className="mt-5 text-ink" tweedeRegel="text-g600" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-g700">{heel(intro)}</p>
          </Reveal>
        </div>

        <div className="mt-12 border-b border-ink/20 md:mt-16">
          {groepen.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.05}>
              <div id={g.id} className="relative grid scroll-mt-32 gap-x-12 gap-y-6 border-t border-ink/20 py-9 md:py-11 lg:grid-cols-[0.36fr_1fr]">
                {/* het blauwe lipje uit het logo markeert de verdieping */}
                <span aria-hidden className="absolute -top-px left-0 h-[3px] w-14 bg-blue" />
                <div>
                  <Kop regels={[g.naam]} as="h3" maat="h2klein" className="text-ink" />
                  <p className="mt-2 max-w-[22rem] text-[0.95rem] leading-relaxed text-g600">{heel(g.regel)}</p>
                </div>
                <ul>
                  {g.diensten.map((d, j) => (
                    <li key={d.href} className={j > 0 ? "border-t border-ink/10" : ""}>
                      <Link href={d.href} className="group flex flex-col gap-x-4 gap-y-0.5 py-3.5 sm:flex-row sm:items-baseline">
                        <span className="font-display text-lg font-extrabold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-blue">
                          {heel(d.label)}
                        </span>
                        <span aria-hidden className="mb-1 hidden min-w-8 flex-1 border-b-2 border-dotted border-ink/20 sm:block" />
                        <span className="text-[0.95rem] leading-snug text-g600 sm:text-right">{heel(d.regel)}</span>
                        <span aria-hidden className="hidden text-blue transition-transform duration-150 group-hover:translate-x-1 sm:inline">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
