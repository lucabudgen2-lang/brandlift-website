import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProjectenGalerij } from "@/components/sections/ProjectenGalerij";
import { Problem } from "@/components/sections/Problem";

/* VOORPROEF van de galerijversie van de projectensectie, in de context
   van de homepage (hero, logoband, galerij, probleem). Niet geïndexeerd
   (noindex, nofollow), niet in de sitemap, in robots.ts uitgesloten en
   nergens gelinkt. De homepage zelf gebruikt ProjectenShowcase. */
export const metadata: Metadata = {
  title: "Voorproef: projectengalerij",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <ProjectenGalerij />
      <Problem />
    </main>
  );
}
