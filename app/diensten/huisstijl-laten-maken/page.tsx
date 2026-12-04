import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { huisstijlLatenMaken } from "@/lib/diensten/huisstijl-laten-maken";

/* Dienstpagina (SEO ronde 2). Alle inhoud en bronnen: lib/diensten/huisstijl-laten-maken.ts */
export const metadata = dienstMetadata(huisstijlLatenMaken);

export default function Page() {
  return <DienstPagina data={huisstijlLatenMaken} />;
}
