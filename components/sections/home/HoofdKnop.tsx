import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EykelenboomCijfer } from "@/components/templates/delen/Aanbod";
import { heel } from "@/components/templates/delen/heel";
import { cta } from "@/lib/site";

/* DE HOOFDKNOP VAN DE HOMEPAGE · knop, bewijsregel en één regel die de
   drempel weghaalt, altijd in dezelfde volgorde (seo-ronde-2 besluit 7,
   homepage-audit-2026-12). Het cijfer komt uit EykelenboomCijfer en dus
   uit lib/site.ts; de microcopy uit cta.microcopy. Hier wordt niets
   overgetypt, zodat geen knop op de homepage een eigen belofte krijgt. */
export function HoofdKnop({
  tone = "dark",
  uitlijning = "links",
  tweede = false,
  className = "",
}: {
  tone?: "dark" | "light";
  uitlijning?: "links" | "midden";
  /** Toont ook de tweede optie: "Of plan een groeigesprek van 30 minuten". */
  tweede?: boolean;
  className?: string;
}) {
  const midden = uitlijning === "midden";
  const licht = tone === "light";
  return (
    <div className={`flex flex-col gap-2.5 ${midden ? "items-center text-center" : "items-start"} ${className}`}>
      <Button href={cta.primaryHome.href} variant="primary" className="group [text-shadow:none]">
        {heel(cta.primaryHome.label)}
      </Button>
      {/* links uitgelijnd: nooit breder dan 21rem, zodat de regel altijd na de
          naam breekt en de pijl niet los op een eigen regel belandt */}
      <EykelenboomCijfer tone={tone} className={midden ? "justify-center text-center" : "max-w-[21rem]"} />
      <p className={`text-sm leading-snug ${licht ? "text-g700" : "text-g400"}`}>{cta.microcopy}</p>
      {tweede && (
        <Link
          href={cta.secondaryContact.href}
          className={`group mt-1 inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-[6px] transition-colors ${
            licht
              ? "text-ink decoration-ink/25 hover:decoration-ink"
              : "text-g100 decoration-white/30 hover:decoration-white"
          }`}
        >
          {cta.secondaryContact.label}
          <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
        </Link>
      )}
    </div>
  );
}
