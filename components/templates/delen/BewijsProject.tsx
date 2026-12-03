import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { BewijsData } from "@/lib/sjablonen/types";
import { Kop } from "./Kop";
import { EykelenboomCijfer } from "./Aanbod";
import { heel } from "./heel";

/* BEWIJS · het eigen project dat bij de pagina past.
   Compositie: de tekst smal links, het echte scherm groot rechts en tot
   aan de paginarand doorlopend; daaronder een blad met feiten over wat er
   is opgeleverd, en het woord van de klant in een leesbare letter (nooit
   in displaykapitalen: het is een lang citaat). */
export function BewijsProject({ bewijs }: { bewijs: BewijsData }) {
  const { beeld } = bewijs;
  return (
    <section className="on-light relative overflow-hidden py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          <Reveal>
            <Eyebrow>{heel(bewijs.eyebrow)}</Eyebrow>
            <Kop regels={bewijs.kop} className="mt-5 text-ink" tweedeRegel="text-g600" />
            <p className="mt-6 text-lg leading-relaxed text-g700">{heel(bewijs.tekst)}</p>
            {bewijs.toonEykelenboom && <EykelenboomCijfer tone="light" className="mt-5" />}
            {bewijs.link && (
              <Link href={bewijs.link.href} className="group mt-7 flex w-fit items-center gap-2 text-sm font-semibold text-blue hover:underline">
                {heel(bewijs.link.label)}
                <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            )}
          </Reveal>

          {/* het venster loopt op groot scherm voorbij de kolom, tot de paginarand */}
          <Reveal delay={0.1}>
            <figure className="group lg:-mr-[max(1.75rem,calc((100vw-1140px)/2+1.75rem))]">
              <div className="overflow-hidden chamf chamf-lg border border-ink/10 bg-paper shadow-[0_40px_90px_-40px_rgba(1,48,253,0.45)] lg:rounded-r-none lg:border-r-0">
                <div className="flex items-center gap-2 border-b border-ink/[0.07] bg-ink/[0.025] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="ml-2 max-w-[18rem] flex-1 truncate chamf-sm bg-ink/[0.045] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.04em] text-g700">
                    {heel(bewijs.domein)}
                  </span>
                </div>
                <div className="relative overflow-hidden bg-s0" style={{ aspectRatio: `${beeld.breedte} / ${beeld.hoogte}` }}>
                  <Image
                    src={beeld.src}
                    alt={beeld.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 60vw"
                    className="object-cover object-top transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.025]"
                  />
                </div>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* blad met feiten + het woord van de klant */}
        <div className={`mt-14 grid gap-x-14 gap-y-10 border-t border-ink/15 pt-10 md:mt-20 ${bewijs.citaat ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
          <Reveal>
            {/* Met citaat: de feiten als regels onder elkaar (elk aantal past).
                Zonder citaat: naast elkaar, precies zoveel kolommen als feiten,
                zodat er nooit één feit alleen op een nieuwe regel staat. */}
            <dl
              className={bewijs.citaat ? "border-t border-ink/10" : "grid gap-x-8 gap-y-8 sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"}
              style={{ ["--n" as string]: bewijs.feiten.length }}
            >
              {bewijs.feiten.map((f) =>
                bewijs.citaat ? (
                  <div key={f.label} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-x-5 md:grid-cols-[9.5rem_1fr] border-b border-ink/10 py-4">
                    <dt className="font-display text-3xl font-extrabold leading-none tracking-tight text-ink md:text-4xl">{heel(f.waarde)}</dt>
                    <dd className="text-base leading-snug text-g700">{heel(f.label)}</dd>
                  </div>
                ) : (
                  <div key={f.label} className="border-l-2 border-blue pl-4">
                    <dt className="font-display text-4xl font-extrabold leading-none tracking-tight text-ink md:text-5xl">{heel(f.waarde)}</dt>
                    <dd className="mt-2.5 max-w-[14rem] text-sm leading-snug text-g700">{heel(f.label)}</dd>
                  </div>
                ),
              )}
            </dl>
          </Reveal>

          {bewijs.citaat && (
            <Reveal delay={0.08}>
              <figure className="relative lg:pl-2">
                <span aria-hidden className="block font-display text-6xl font-extrabold leading-[0.6] text-blue">
                  “
                </span>
                <blockquote className="mt-3 text-lg leading-relaxed text-g800 md:text-xl md:leading-relaxed">{heel(bewijs.citaat.tekst)}</blockquote>
                <figcaption className="mt-5 text-sm text-g700">
                  <span className="font-semibold text-ink">{heel(bewijs.citaat.naam)}</span>
                  <span className="mx-2 text-g500" aria-hidden>
                    /
                  </span>
                  {heel(bewijs.citaat.rol)}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
