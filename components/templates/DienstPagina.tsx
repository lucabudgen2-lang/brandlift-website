import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqBlock } from "@/components/page/blocks";
import { VestigingBand } from "@/components/sections/VestigingBand";
import { Reviews } from "@/components/sections/Reviews";
import { BenefitMarquee } from "@/components/sections/BenefitMarquee";
import { buildPageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";
import type { DienstData, UitlegData } from "@/lib/diensten/types";
import { Kop } from "./delen/Kop";
import { HeroMetFormulier } from "./delen/HeroMetFormulier";
import { Uitlegtekening } from "./delen/Uitlegtekening";
import { BewijsProject } from "./delen/BewijsProject";
import { Draaiboek } from "./delen/Draaiboek";
import { Prijsblad } from "./delen/Prijsblad";
import { VerwanteDiensten } from "./delen/VerwanteDiensten";
import { SlotCta } from "./delen/Aanbod";
import { heel } from "./delen/heel";

/* ============================================================
   DIENSTPAGINA · sjabloon voor de dienstpagina's van SEO-ronde 2.
   Eén sjabloon, de tekst per dienst uit een DienstData-bestand
   (lib/diensten/types.ts, voorbeeld in lib/diensten/_voorbeeld.ts).

   Vaste route, in deze volgorde (dienstpagina-kern):
     1 hero met formulier        donker, foto
     2 trust-strip               blauw
     3 uitleg: wat en voor wie   licht, redactioneel
     4 uitlegtekening            donker  ← de signatuursectie
     5 eigen project             licht, venster tot de rand
     6 werkwijze als draaiboek   donker
     7 prijs als offerteblad     grijs papier
     8 reviews                   donker
     9 vragen                    licht
    10 verwante diensten         donker
    11 slot met formulier        blauw
   De gronden wisselen, en geen twee secties delen een compositie.

   Gebruik in een route:
     export const metadata = dienstMetadata(data);
     export default function Page() { return <DienstPagina data={data} />; }
   En zet de route in app/sitemap.ts.
   ============================================================ */

export function dienstKruimels(data: DienstData) {
  return [
    ...(data.kruimels ?? [
      { name: "Home", path: "/" },
      { name: "Diensten", path: "/diensten" },
    ]),
    { name: data.naam, path: data.pad },
  ];
}

export function dienstMetadata(data: DienstData, opties: { noindex?: boolean } = {}): Metadata {
  return buildPageMetadata({
    title: data.meta.titel,
    description: data.meta.beschrijving,
    path: data.pad,
    noindex: opties.noindex,
  });
}

/* ── 3 · UITLEG: wat het is en voor wie ──
   De eerste zin groot als inleiding, daaronder de lopende tekst naast een
   smal blad "past bij / past minder bij". Het nadeel staat er klein en
   rustig bij: eerlijk, maar het schrikt niet af. */
function Uitleg({ uitleg }: { uitleg: UitlegData }) {
  return (
    <section className="on-light relative py-20 md:py-28">
      <Container>
        <Reveal>
          <Eyebrow>{heel(uitleg.eyebrow)}</Eyebrow>
          <Kop regels={uitleg.kop} className="mt-5 max-w-3xl text-ink" tweedeRegel="text-g600" />
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-12 md:mt-14 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <p className="border-l-[3px] border-blue pl-5 text-[1.35rem] font-semibold leading-[1.45] text-ink md:pl-7 md:text-[1.6rem] md:leading-[1.4]">
              {heel(uitleg.inleiding)}
            </p>
            <div className="mt-8 space-y-5 md:pl-7">
              {uitleg.alineas.map((a) => (
                <p key={a.slice(0, 32)} className="max-w-2xl text-lg leading-relaxed text-g700">
                  {a}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="border-t-[3px] border-ink bg-g100 p-6 md:p-8 lg:sticky lg:top-32">
              <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink">{heel(uitleg.voorWie.kop)}</h3>
              <ul className="mt-5 space-y-3.5">
                {uitleg.voorWie.past.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-base font-medium leading-snug text-g800">
                    <span aria-hidden className="mt-[0.45rem] h-2 w-2 shrink-0 bg-blue" />
                    {heel(p)}
                  </li>
                ))}
              </ul>
              {uitleg.voorWie.pastNiet && (
                <div className="mt-7 border-t border-ink/15 pt-5">
                  <p className="text-sm font-semibold text-g700">{heel(uitleg.voorWie.pastNiet.kop)}</p>
                  <ul className="mt-2.5 space-y-2">
                    {uitleg.voorWie.pastNiet.punten.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm leading-snug text-g700">
                        <span aria-hidden className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 border border-g600" />
                        {heel(p)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function DienstPagina({ data }: { data: DienstData }) {
  const kruimels = dienstKruimels(data);
  const schema = serviceSchema({
    name: data.naam,
    description: data.meta.beschrijving,
    path: data.pad,
    faqs: data.faq.vragen,
    crumbs: kruimels,
    dateModified: data.bijgewerkt,
    offer: data.schemaAanbod ? { price: data.schemaAanbod.prijs } : undefined,
  });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <HeroMetFormulier hero={data.hero} aanbod={data.aanbod} kruimels={kruimels} bijgewerkt={data.bijgewerkt} />
      <BenefitMarquee />
      <Uitleg uitleg={data.uitleg} />
      <Uitlegtekening data={data.tekening} />
      <BewijsProject bewijs={data.bewijs} />
      <Draaiboek werkwijze={data.werkwijze} />
      <Prijsblad prijs={data.prijs} aanbod={data.aanbod} />
      <Reviews id="reviews" tone="dark" heading={[data.reviews.kop[0], data.reviews.kop[1]]} intro={data.reviews.intro} startAt={data.reviews.startBij ?? 0} />
      {/* Vestiging en werkgebied (ARCHITECTUUR besluit 9, sectie 8): NAP gelijk
          aan het Google-profiel, geen kaart. bron: lib/site.ts aboutFaqs "Waar zit Brandlift?" */}
      <VestigingBand eyebrow="Vestiging en werkgebied" kop="Vanuit Den Haag, voor heel Nederland">
        Ons kantoor staat in Den Haag, maar we bouwen voor bedrijven door heel Nederland. De meeste
        samenwerking verloopt online, dus afstand speelt zelden een rol.
      </VestigingBand>
      <FaqBlock faqs={data.faq.vragen} tone="light" heading={data.faq.kop} />
      <VerwanteDiensten verwant={data.verwant} />
      <SlotCta slot={data.slot} aanbod={data.aanbod} />
    </main>
  );
}
