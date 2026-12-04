import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { heel } from "@/components/templates/delen/heel";
import { categorieHubs } from "@/lib/site";

/* DE DRIE ANDERE CATEGORIEËN · homepage, direct onder de liftschacht.

   Eén H2 per GBP-categorie (Core 30 ref 02, signaal 4), elk met 50 tot 100
   woorden en één link naar de categoriehub. Geen kaarten en geen iconen:
   drie regels die als een trap inspringen, in de hoek van 24 graden waarin
   het merk ook zijn lichtbundels zet. Na de verticale schacht hierboven is
   dit de beweging opzij. */
const TRAP = ["", "lg:ml-[7%]", "lg:ml-[14%]"];

export function CategorieHubs() {
  return (
    <section id="categorieen" className="relative overflow-hidden bg-s1 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <Container className="relative">
        <Reveal>
          <Eyebrow>{categorieHubs.eyebrow}</Eyebrow>
        </Reveal>

        <div className="mt-10">
          {categorieHubs.items.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <div className={`relative border-t border-[var(--color-line-strong)] py-10 md:py-12 ${TRAP[i] ?? ""}`}>
                <span aria-hidden className="absolute -top-px left-0 h-[3px] w-14 bg-blue" />
                <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                  <Kop regels={[c.h2]} as="h2" className="text-paper" />
                  <p className="max-w-xl text-[1.05rem] leading-relaxed text-g300">
                    {heel(c.voor)}
                    <Link
                      href={c.link.href}
                      className="font-semibold text-blue-text underline decoration-blue-text/40 underline-offset-4 transition-colors hover:decoration-blue-text"
                    >
                      {c.link.anker}
                    </Link>
                    {c.na}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
