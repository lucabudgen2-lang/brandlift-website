import { buildPageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { ProjectenRij } from "@/components/sections/ProjectenRij";
import { Bewijs } from "@/components/sections/Bewijs";
import { Problem } from "@/components/sections/Problem";
import { LiftSchacht } from "@/components/sections/LiftSchacht";
import { CategorieHubs } from "@/components/sections/CategorieHubs";
import { VoorWie } from "@/components/sections/VoorWie";
import { FounderHome } from "@/components/sections/FounderHome";
import { MethodeCompact } from "@/components/sections/MethodeCompact";
import { PrijsDenHaag } from "@/components/sections/PrijsDenHaag";
import { LocalDenHaag } from "@/components/sections/LocalDenHaag";
import { Faq } from "@/components/sections/Faq";
import { ContactHome } from "@/components/sections/ContactHome";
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
   eigenaar van Den Haag (seo-ronde-2/ARCHITECTUUR.md besluit 1).

   Volgorde sinds de herbouw van 11 dec 2026 (homepage-audit-2026-12, vault
   klanten/brandlift-website): de vragen van een prospect, in de volgorde
   waarin hij ze stelt. Licht en donker wisselen; nooit meer dan twee van
   dezelfde achter elkaar.

     1  Hero            donker   ben ik hier goed?
     2  Projectenrij    licht    kunnen ze het?
     3  Bewijs          donker   werkt het echt?
     4  Probleem        licht    snappen ze mij?
     5  Wat we doen     licht, dan donker   wat krijg ik? (SEO-hub)
     6  Voor wie        licht    is dit voor mij?
     7  Luca            licht    wie zijn ze?
     8  Methode         donker   hoe gaat het?
     9  Wat kost het    licht    wat kost het?
     10 Den Haag        donker   zitten ze dichtbij? (SEO)
     11 FAQ             licht    laatste twijfels (schema)
     12 Contact         donker   actie

   SEO-contract dat hier niet mag schuiven: title en H1; de liftschacht
   (één H2, vijf H3's) met direct daaronder de drie categorie-H2's, zonder
   overkoepelende kop erboven; prijsblok, Bomenbuurt-alinea (in Founder),
   Den Haag-blok en de Haagse FAQ met het schema hieronder.

   Van de homepage af (besluit 3): BenefitMarquee, Waarom, de lange
   Reviews-sectie (nu Bewijs) en CtaBand. De componenten bestaan nog; andere
   pagina's gebruiken ze. */
export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
      <Hero />
      <ProjectenRij />
      <Bewijs />
      <Problem />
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
      <FounderHome />
      <MethodeCompact />
      <PrijsDenHaag />
      <LocalDenHaag />
      <Faq />
      <ContactHome />
    </main>
  );
}
