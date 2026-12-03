import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { logoLatenMaken } from "@/lib/diensten/logo-laten-maken";

/* Dienstpagina (SEO ronde 2). Alle inhoud en bronnen: lib/diensten/logo-laten-maken.ts */
export const metadata = dienstMetadata(logoLatenMaken);

export default function Page() {
  return <DienstPagina data={logoLatenMaken} />;
}
