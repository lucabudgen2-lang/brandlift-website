import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { seoUitbesteden } from "@/lib/diensten/seo-uitbesteden";

/* Dienstpagina (SEO ronde 2). Alle inhoud en bronnen: lib/diensten/seo-uitbesteden.ts */
export const metadata = dienstMetadata(seoUitbesteden);

export default function Page() {
  return <DienstPagina data={seoUitbesteden} />;
}
