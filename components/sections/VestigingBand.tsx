import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { site } from "@/lib/site";

/* VESTIGING · compacte band op de categoriehubs (SEO ronde 2).

   Eén vestiging, met naam, adres en telefoon letterlijk uit lib/site.ts,
   dus gelijk aan het Google-profiel. Geen kaart: de Maps-embed staat op de
   homepage. De tekst (met hooguit één bodylink) geeft de pagina zelf mee. */
/* Standaardtekst voor de dienst- en branchepagina's. bron: lib/site.ts
   aboutFaqs "Waar zit Brandlift?". Een datafile kan hem vervangen via het
   veld `vestiging` (lib/sjablonen/types.ts VestigingData). */
export const VESTIGING_STANDAARD = {
  kop: "Vanuit Den Haag, voor heel Nederland",
  tekst:
    "Ons kantoor staat in Den Haag, maar we bouwen voor bedrijven door heel Nederland. De meeste samenwerking verloopt online, dus afstand speelt zelden een rol.",
} as const;

export function VestigingBand({ eyebrow, kop, children }: { eyebrow: string; kop: string; children: ReactNode }) {
  return (
    <section className="relative bg-g100 py-16 text-ink md:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow className="!text-blue">{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-[2.2rem]">
              {kop}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-g700">{children}</p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <address className="border-l-2 border-blue pl-6 not-italic">
            <p className="font-display text-xl font-extrabold tracking-tight text-ink">{site.name}</p>
            <p className="mt-2 text-base leading-relaxed text-g700">
              {site.street}
              <br />
              {site.postalCode} {site.city}
            </p>
            <p className="mt-2 text-base font-semibold text-ink">
              <PhoneLink className="inline-flex items-center gap-2 hover:text-blue" />
            </p>
            <p className="mt-2 text-sm text-g600">
              {site.hours.days}, {site.hours.open} tot {site.hours.close}
            </p>
          </address>
        </Reveal>
      </Container>
    </section>
  );
}
