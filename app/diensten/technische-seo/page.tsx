import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { technischeSeo } from "@/lib/diensten/technische-seo";

/* Dienstpagina (SEO ronde 2). Alle inhoud en bronnen: lib/diensten/technische-seo.ts */
export const metadata = dienstMetadata(technischeSeo);

export default function Page() {
  return <DienstPagina data={technischeSeo} />;
}
