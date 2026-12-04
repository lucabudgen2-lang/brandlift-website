/* ============================================================
   DienstData · alles wat één dienstpagina nodig heeft.
   Sjabloon: components/templates/DienstPagina.tsx
   Voorbeeld: lib/diensten/_voorbeeld.ts

   Vaste route (dienstpagina-kern): hero met formulier, uitleg,
   uitlegtekening (de signatuursectie), eigen project, werkwijze,
   prijs, reviews, minstens drie vragen, verwante diensten, slot.
   ============================================================ */

import type {
  AanbodData, BewijsData, FaqData, HeroData, Kop, Kruimel, MetaData, MinDrie, MinTwee,
  PrijsData, ReviewsData, SlotData, VerwantData, VestigingData, WerkwijzeData,
} from "@/lib/sjablonen/types";

/* ── Uitleg: wat het is en voor wie ── */
export type UitlegData = {
  eyebrow: string;
  kop: Kop;
  /** De eerste zin, groot gezet als inleiding. */
  inleiding: string;
  alineas: readonly string[];
  voorWie: {
    kop: string;
    past: MinTwee<string>;
    /** Eerlijk en klein: wanneer het minder goed past. */
    pastNiet?: { kop: string; punten: readonly string[] };
  };
};

/* ── De signatuursectie: een uitlegtekening die per dienst varieert ──
   Drie soorten. Elk onderdeel dat je opgeeft wordt getekend, in de vaste
   volgorde van de tekening; wat je weglaat, staat er niet. Het label is een
   woord uit je eigen tekst, de uitleg de zin die erbij hoort. */
export type PaginaDeel =
  | "kop" | "formulier" | "reviews" | "diensten" | "project" | "prijs" | "vragen" | "contact";
export type ProfielDeel =
  | "naam" | "categorie" | "reviews" | "knoppen" | "fotos" | "diensten" | "tijden" | "werkgebied" | "berichten";

export type Onderdeel<D extends string> = { deel: D; label: string; uitleg: string };

export type Uitlegtekening =
  /** Doorsnede van een pagina: de blokken van boven naar beneden. */
  | { soort: "pagina"; onderdelen: MinDrie<Onderdeel<PaginaDeel>> }
  /** Anatomie van een Google-bedrijfsprofiel. */
  | { soort: "profiel"; onderdelen: MinDrie<Onderdeel<ProfielDeel>> }
  /** Twee platen als tegenstelling, regel voor regel gepaard. */
  | { soort: "voor-na"; voor: string; na: string; paren: MinDrie<{ voor: string; na: string }> };

export type TekeningData = {
  eyebrow: string;
  kop: Kop;
  intro?: string;
  /** Kleine regel onder de tekening. Alleen wat de tekst ook zegt. */
  bijschrift?: string;
  tekening: Uitlegtekening;
};

export type DienstData = {
  /** Pad vanaf de root, bv. "/diensten/google-bedrijfsprofiel". */
  pad: string;
  /** Naam in het kruimelpad en in het Service-schema. */
  naam: string;
  meta: MetaData;
  /** ISO-datum; staat in de byline, het schema en de sitemap. */
  bijgewerkt: string;
  /** Standaard: Home / Diensten / naam. */
  kruimels?: readonly Kruimel[];
  hero: HeroData;
  uitleg: UitlegData;
  tekening: TekeningData;
  bewijs: BewijsData;
  werkwijze: WerkwijzeData;
  prijs: PrijsData;
  reviews: ReviewsData;
  faq: FaqData;
  verwant: VerwantData;
  aanbod: AanbodData;
  slot: SlotData;
  /** Optioneel: een Offer in het Service-schema. Alleen een echte, openbare
      prijs, bv. { prijs: 0 } voor de gratis groei-analyse. */
  schemaAanbod?: { prijs: number };
  /** Optioneel: één plaats als areaServed in het Service-schema, voor een
      pagina met een plaats in title en H1 (bv. "Den Haag"). Zonder dit veld
      geldt het standaardwerkgebied uit lib/schema.ts. */
  werkgebied?: string;
  /** Optioneel: eigen kop en tekst voor de band Vestiging en werkgebied. */
  vestiging?: VestigingData;
};
