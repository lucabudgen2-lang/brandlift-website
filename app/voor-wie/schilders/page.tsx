import { BranchePagina, brancheMetadata } from "@/components/templates/BranchePagina";
import { schilders } from "@/lib/branches/schilders";

/* Branchepagina /voor-wie/schilders (SEO-ronde 2). Alle tekst en de bronnen
   staan in lib/branches/schilders.ts. */
export const metadata = brancheMetadata(schilders);

export default function Page() {
  return <BranchePagina data={schilders} />;
}
