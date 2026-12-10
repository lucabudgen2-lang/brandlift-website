import { buildPageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProjectenShowcase } from "@/components/sections/ProjectenShowcase";
import { Problem } from "@/components/sections/Problem";
import { VoorWie } from "@/components/sections/VoorWie";
import { LiftSchacht } from "@/components/sections/LiftSchacht";
import { CategorieHubs } from "@/components/sections/CategorieHubs";
import { PrijsDenHaag } from "@/components/sections/PrijsDenHaag";
import { Waarom } from "@/components/sections/Waarom";
import { Methode } from "@/components/sections/Methode";
import { Cases } from "@/components/sections/Cases";
import { CtaBand } from "@/components/sections/CtaBand";
import { Founder } from "@/components/sections/Founder";
import { LocalDenHaag } from "@/components/sections/LocalDenHaag";
import { BenefitMarquee } from "@/components/sections/BenefitMarquee";
import { Reviews } from "@/components/sections/Reviews";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { faqs, webdesignHub } from "@/lib/site";

/* Let op: het title-template ("%s | Brandlift") uit app/layout.tsx geldt
   alleen voor ONDERLIGGENDE segmenten, niet voor de pagina van het segment
   waarin het staat. De homepage moet het achtervoegsel dus zelf meenemen.
   buildPageMetadata plakt hem niet nog een keer aan (endsWith-check). */
export const metadata = buildPageMetadata({
  title: "Webdesign Den Haag: website laten maken | Brandlift",
  description:
    "Webdesign in Den Haag voor vakbedrijven. Laat een website maken met teksten, branding en lokale SEO erin. Vraag een gratis groei-analyse aan.",
  path: "/",
});

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/* Homepage · sinds SEO ronde 2 ook hub van de hoofdcategorie Webdesign en
   eigenaar van Den Haag (seo-ronde-2/ARCHITECTUUR.md besluit 1). De
   volgorde volgt paginas.json: de liftschacht met de vijf webdesign-diensten
   en de drie andere categorieën staan direct na het probleem. */
export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
      <Hero />
      <TrustStrip />
      {/* het werk zelf, direct onder "wij laten het zien" (showcase/CONCEPT.md) */}
      <ProjectenShowcase />
      <Problem />
      <BenefitMarquee />
      <LiftSchacht
        id="diensten"
        eyebrow={webdesignHub.eyebrow}
        kop={webdesignHub.kop}
        intro={webdesignHub.intro}
        niveau="h3"
        verdiepingen={webdesignHub.verdiepingen}
      />
      <CategorieHubs />
      <VoorWie />
      <Waarom />
      <Reviews
        id="reviews"
        tone="dark"
        heading={["Klanten aan het woord.", "Woord voor woord van Google."]}
        intro="Van bedrijven die hetzelfde zochten als jij: een website die opvalt, gevonden wordt en klanten oplevert."
      />
      <Methode />
      <Cases />
      <CtaBand />
      <PrijsDenHaag />
      <Founder />
      <LocalDenHaag />
      <Faq />
      <FinalCta />
    </main>
  );
}
