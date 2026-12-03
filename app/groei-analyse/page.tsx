import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { groeiAnalyse } from "@/lib/diensten/groei-analyse";

/* /groei-analyse: het hoofdaanbod van de site (SEO-ronde 2, ARCHITECTUUR
   besluit 7). Alle tekst en de bronnen staan in lib/diensten/groei-analyse.ts.
   Staat in app/sitemap.ts. */
export const metadata = dienstMetadata(groeiAnalyse);

export default function Page() {
  return <DienstPagina data={groeiAnalyse} />;
}
