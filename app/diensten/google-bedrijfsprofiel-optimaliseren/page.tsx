import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { googleBedrijfsprofielOptimaliseren } from "@/lib/diensten/google-bedrijfsprofiel-optimaliseren";

/* Dienstpagina (SEO ronde 2). Alle inhoud en bronnen: lib/diensten/google-bedrijfsprofiel-optimaliseren.ts */
export const metadata = dienstMetadata(googleBedrijfsprofielOptimaliseren);

export default function Page() {
  return <DienstPagina data={googleBedrijfsprofielOptimaliseren} />;
}
