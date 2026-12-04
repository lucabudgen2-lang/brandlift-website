import { DienstPagina, dienstMetadata } from "@/components/templates/DienstPagina";
import { websiteVernieuwen as data } from "@/lib/diensten/website-vernieuwen";

/* /diensten/website-vernieuwen · dienstpagina (SEO-ronde 2, web-tak). Tekst en bronnen: lib/diensten/website-vernieuwen.ts. */
export const metadata = dienstMetadata(data);

export default function Page() {
  return <DienstPagina data={data} />;
}
