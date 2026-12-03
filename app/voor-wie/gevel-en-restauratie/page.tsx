import { BranchePagina, brancheMetadata } from "@/components/templates/BranchePagina";
import { gevelEnRestauratie } from "@/lib/branches/gevel-en-restauratie";

/* Branchepagina /voor-wie/gevel-en-restauratie (SEO-ronde 2). Alle tekst en de bronnen
   staan in lib/branches/gevel-en-restauratie.ts. */
export const metadata = brancheMetadata(gevelEnRestauratie);

export default function Page() {
  return <BranchePagina data={gevelEnRestauratie} />;
}
