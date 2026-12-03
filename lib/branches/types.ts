/* ============================================================
   BrancheData · alles wat één branchepagina nodig heeft
   (hoveniers, bouw en renovatie, schilders, gevel en restauratie).
   Sjabloon: components/templates/BranchePagina.tsx
   Voorbeeld: lib/branches/_voorbeeld.ts

   Vaste route: hero met formulier, zo zoekt jouw klant (de
   signatuursectie), wat een goede site moet hebben, de eigen case,
   prijsindicatie, werkwijze, reviews, minstens drie vragen, slot.
   ============================================================ */

import type {
  AanbodData, Beeld, BewijsData, FaqData, HeroData, Kop, Kruimel, MetaData, MinDrie, MinTwee,
  PrijsData, ReviewsData, SlotData, VerwantData, VestigingData, WerkwijzeData,
} from "@/lib/sjablonen/types";

/* ── De signatuursectie: zo zoekt jouw klant ──
   Een getekende zoekpagina. Elke zoekopdracht hoort bij één zone: het
   kaartblok (daar antwoordt het Google-profiel) of de gewone resultaten
   (daar antwoordt een pagina op de site). De tekening toont geen echte
   bedrijven, geen scores en geen posities van concurrenten. */
export type Zone = "kaartblok" | "pagina";

export type ZoekgedragData = {
  eyebrow: string;
  kop: Kop;
  intro: string;
  /** Kopje boven de lijst met zoekopdrachten. */
  lijstKop: string;
  /** Twee tot vier zoekopdrachten uit het onderzoek voor deze branche. */
  zoekopdrachten: MinTwee<{ term: string; antwoord: Zone; uitleg: string }>;
  /** De drie aantekeningen naast de tekening. */
  zones: {
    kaartblok: { label: string; uitleg: string };
    /** De strook onder het kaartblok: wie niet bij de eerste drie staat. */
    rest: { label: string; uitleg: string };
    pagina: { label: string; uitleg: string };
  };
  bijschrift?: string;
};

/* ── Wat een goede site voor deze branche moet hebben ── */
export type EisenData = {
  eyebrow: string;
  kop: Kop;
  intro?: string;
  /** Echte site uit eigen werk waarop je de punten terugziet. */
  beeld: Beeld & { domein: string; bijschrift: string };
  punten: MinDrie<{ titel: string; tekst: string }>;
};

export type BrancheData = {
  /** Pad vanaf de root, bv. "/voor-wie/hoveniers". */
  pad: string;
  /** Naam in het kruimelpad en in het Service-schema. */
  naam: string;
  meta: MetaData;
  bijgewerkt: string;
  /** Standaard: Home / Voor wie / naam. */
  kruimels?: readonly Kruimel[];
  hero: HeroData;
  zoekgedrag: ZoekgedragData;
  eisen: EisenData;
  bewijs: BewijsData;
  prijs: PrijsData;
  werkwijze: WerkwijzeData;
  reviews: ReviewsData;
  faq: FaqData;
  verwant?: VerwantData;
  aanbod: AanbodData;
  slot: SlotData;
  /** Optioneel: eigen kop en tekst voor de band Vestiging en werkgebied. */
  vestiging?: VestigingData;
};

export type { Kop, MinDrie };
