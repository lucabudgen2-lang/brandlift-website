import type { Metadata } from "next";
import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { Uitlegtekening } from "@/components/templates/delen/Uitlegtekening";
import { voorbeeldDienst, voorbeeldTekeningPagina, voorbeeldTekeningVoorNa } from "@/lib/diensten/_voorbeeld";
import { PreviewLabel } from "../PreviewLabel";

/* PREVIEW van het sjabloon DienstPagina, met voorbeeldtekst.
   Niet geïndexeerd (noindex, nofollow), niet in de sitemap, in robots.ts
   uitgesloten en nergens gelinkt. Onder de pagina staan de twee andere
   soorten uitlegtekening, om ze naast elkaar te beoordelen. */
export const metadata: Metadata = {
  ...dienstMetadata(voorbeeldDienst, { noindex: true }),
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <DienstPagina data={voorbeeldDienst} />
      <aside aria-label="Varianten van de uitlegtekening" className="border-t-4 border-blue">
        <Uitlegtekening data={voorbeeldTekeningPagina} />
        <Uitlegtekening data={voorbeeldTekeningVoorNa} />
      </aside>
      <PreviewLabel sjabloon="DienstPagina" />
    </>
  );
}
