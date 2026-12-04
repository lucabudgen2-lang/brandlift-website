import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { landingspaginaLatenMaken as data } from "@/lib/diensten/landingspagina-laten-maken";

/* /diensten/landingspagina-laten-maken · dienstpagina (SEO-ronde 2, web-tak). Tekst en bronnen: lib/diensten/landingspagina-laten-maken.ts. */
export const metadata = dienstMetadata(data);

export default function Page() {
  return <DienstPagina data={data} />;
}
