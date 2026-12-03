import type { Metadata } from "next";
import { BranchePagina, brancheMetadata } from "@/components/templates/BranchePagina";
import { voorbeeldBranche } from "@/lib/branches/_voorbeeld";
import { PreviewLabel } from "../PreviewLabel";

/* PREVIEW van het sjabloon BranchePagina, met voorbeeldtekst.
   Niet geïndexeerd (noindex, nofollow), niet in de sitemap, in robots.ts
   uitgesloten en nergens gelinkt. */
export const metadata: Metadata = {
  ...brancheMetadata(voorbeeldBranche, { noindex: true }),
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <BranchePagina data={voorbeeldBranche} />
      <PreviewLabel sjabloon="BranchePagina" />
    </>
  );
}
