import { BranchePagina, brancheMetadata } from "@/components/templates/BranchePagina";
import { hoveniers } from "@/lib/branches/hoveniers";

/* Branchepagina /voor-wie/hoveniers (SEO-ronde 2). Alle tekst en de bronnen
   staan in lib/branches/hoveniers.ts. */
export const metadata = brancheMetadata(hoveniers);

export default function Page() {
  return <BranchePagina data={hoveniers} />;
}
