import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { websiteOnderhoud as data } from "@/lib/diensten/website-onderhoud";

/* /diensten/website-onderhoud · dienstpagina (SEO-ronde 2, web-tak). Tekst en bronnen: lib/diensten/website-onderhoud.ts. */
export const metadata = dienstMetadata(data);

export default function Page() {
  return <DienstPagina data={data} />;
}
