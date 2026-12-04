import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { websiteteksten as data } from "@/lib/diensten/websiteteksten";

/* /diensten/websiteteksten · dienstpagina (SEO-ronde 2, web-tak). Tekst en bronnen: lib/diensten/websiteteksten.ts. */
export const metadata = dienstMetadata(data);

export default function Page() {
  return <DienstPagina data={data} />;
}
