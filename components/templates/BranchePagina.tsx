import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqBlock } from "@/components/page/blocks";
import { VestigingBand } from "@/components/sections/VestigingBand";
import { Reviews } from "@/components/sections/Reviews";
import { BenefitMarquee } from "@/components/sections/BenefitMarquee";
import { ScrollBrowser } from "@/components/cases/giorgi/ScrollBrowser";
import { buildPageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";
import type { BrancheData, EisenData } from "@/lib/branches/types";
import { Kop } from "./delen/Kop";
import { HeroMetFormulier } from "./delen/HeroMetFormulier";
import { ZoZoektJouwKlant } from "./delen/ZoZoektJouwKlant";
import { BewijsProject } from "./delen/BewijsProject";
import { Draaiboek } from "./delen/Draaiboek";
import { Prijsblad } from "./delen/Prijsblad";
import { VerwanteDiensten } from "./delen/VerwanteDiensten";
import { SlotCta } from "./delen/Aanbod";
import { heel } from "./delen/heel";

/* ============================================================
   BRANCHEPAGINA · sjabloon voor de vier branchepagina's van
   SEO-ronde 2 (hoveniers, bouw en renovatie, schilders, gevel en
   restauratie). Tekst per branche uit een BrancheData-bestand
   (lib/branches/types.ts, voorbeeld in lib/branches/_voorbeeld.ts).

   Vaste route, in deze volgorde:
     1 hero met formulier            donker, foto uit de branche
     2 trust-strip                   blauw
     3 zo zoekt jouw klant           licht  ← de signatuursectie
     4 wat een goede site moet hebben donker, echte site ernaast
     5 de eigen case                 licht, venster tot de rand
     6 prijsindicatie als offerteblad grijs papier
     7 werkwijze als draaiboek       donker
     8 reviews                       licht
     9 vragen                        donker
    10 verwante pagina's (optioneel) donker
    11 slot met formulier            blauw

   Gebruik in een route:
     export const metadata = brancheMetadata(data);
     export default function Page() { return <BranchePagina data={data} />; }
   En zet de route in app/sitemap.ts.
   ============================================================ */

export function brancheKruimels(data: BrancheData) {
  return [
    ...(data.kruimels ?? [
      { name: "Home", path: "/" },
      { name: "Voor wie", path: "/voor-wie" },
    ]),
    { name: data.naam, path: data.pad },
  ];
}

export function brancheMetadata(data: BrancheData, opties: { noindex?: boolean } = {}): Metadata {
  return buildPageMetadata({
    title: data.meta.titel,
    description: data.meta.beschrijving,
    path: data.pad,
    noindex: opties.noindex,
  });
}

/* ── 4 · WAT EEN GOEDE SITE MOET HEBBEN ──
   Geen afvinklijst met iconen: links een echte site uit eigen werk, rechts
   de punten als doorlopende regels. De lezer ziet naast de eis hoe die er
   in het echt uitziet. Een lang schermbeeld scrolt in zijn venster. */
function Eisen({ eisen }: { eisen: EisenData }) {
  const { beeld } = eisen;
  const lang = beeld.hoogte / beeld.breedte > 1.6;
  return (
    <section className="relative overflow-hidden bg-s1 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" />
      <Container className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="lg:order-2">
          <Reveal>
            <Eyebrow>{heel(eisen.eyebrow)}</Eyebrow>
            <Kop regels={eisen.kop} className="mt-5 text-paper" tweedeRegel="text-g400" />
            {eisen.intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-g300">{heel(eisen.intro)}</p>}
          </Reveal>

          <ul className="mt-10 border-t border-[var(--color-line-strong)]">
            {eisen.punten.map((p, i) => (
              <Reveal as="li" key={p.titel} delay={Math.min(i, 4) * 0.04}>
                <div className="group grid gap-x-8 gap-y-2 border-b border-[var(--color-line-strong)] py-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-baseline">
                  <h3 className="flex items-baseline gap-3 font-display text-xl font-extrabold leading-tight tracking-tight text-paper">
                    <span aria-hidden className="h-2 w-2 shrink-0 -translate-y-[3px] bg-blue-text transition-transform duration-300 group-hover:scale-150" />
                    {heel(p.titel)}
                  </h3>
                  <p className="text-base leading-relaxed text-g400">{heel(p.tekst)}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="lg:order-1 lg:sticky lg:top-28 lg:self-start">
          <figure>
            {lang ? (
              <ScrollBrowser src={beeld.src} alt={beeld.alt} url={beeld.domein} breed={beeld.breedte} hoog={beeld.hoogte} venster="aspect-[4/5]" />
            ) : (
              <div className="overflow-hidden chamf chamf-lg border border-white/15 bg-s0 shadow-[0_50px_100px_-50px_rgba(1,48,253,0.55)]">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-text" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-2 max-w-[18rem] flex-1 truncate chamf-sm bg-white/[0.06] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.04em] text-g400">
                    {heel(beeld.domein)}
                  </span>
                </div>
                <Image src={beeld.src} alt={beeld.alt} width={beeld.breedte} height={beeld.hoogte} sizes="(max-width: 1024px) 92vw, 46vw" className="block h-auto w-full" />
              </div>
            )}
            <figcaption className="mt-4 text-sm leading-relaxed text-g500">{heel(beeld.bijschrift)}</figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

export function BranchePagina({ data }: { data: BrancheData }) {
  const kruimels = brancheKruimels(data);
  const schema = serviceSchema({
    name: data.naam,
    description: data.meta.beschrijving,
    path: data.pad,
    faqs: data.faq.vragen,
    crumbs: kruimels,
    dateModified: data.bijgewerkt,
  });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <HeroMetFormulier hero={data.hero} aanbod={data.aanbod} kruimels={kruimels} bijgewerkt={data.bijgewerkt} />
      <BenefitMarquee />
      <ZoZoektJouwKlant data={data.zoekgedrag} />
      <Eisen eisen={data.eisen} />
      <BewijsProject bewijs={data.bewijs} />
      <Prijsblad prijs={data.prijs} aanbod={data.aanbod} />
      <Draaiboek werkwijze={data.werkwijze} />
      <Reviews id="reviews" tone="light" heading={[data.reviews.kop[0], data.reviews.kop[1]]} intro={data.reviews.intro} startAt={data.reviews.startBij ?? 0} />
      {/* Vestiging en werkgebied (ARCHITECTUUR besluit 9, sectie 8): NAP gelijk
          aan het Google-profiel, geen kaart. bron: lib/site.ts aboutFaqs "Waar zit Brandlift?" */}
      <VestigingBand eyebrow="Vestiging en werkgebied" kop="Vanuit Den Haag, voor heel Nederland">
        Ons kantoor staat in Den Haag, maar we bouwen voor bedrijven door heel Nederland. De meeste
        samenwerking verloopt online, dus afstand speelt zelden een rol.
      </VestigingBand>
      <FaqBlock faqs={data.faq.vragen} tone="dark" heading={data.faq.kop} />
      {data.verwant && <VerwanteDiensten verwant={data.verwant} />}
      <SlotCta slot={data.slot} aanbod={data.aanbod} />
    </main>
  );
}
