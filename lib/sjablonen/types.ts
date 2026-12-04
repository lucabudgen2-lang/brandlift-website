/* ============================================================
   SJABLONEN · gedeelde types voor DienstPagina en BranchePagina
   (SEO-plan ronde 2).

   Regels die voor ELK veld gelden, dus ook voor wie de datafiles
   schrijft:
   - Componenten dragen geen eigen lopende tekst: alles wat de
     bezoeker leest, komt uit deze data.
   - Geen lange streepjes in zichtbare tekst, geen oprichtingsjaar.
   - Geen klantresultaten (aanvragen, leads, verkeer, posities).
     De enige uitzondering is het Eykelenboom-cijfer, en dat typ je
     NIET zelf: zet `toonEykelenboom: true` en het sjabloon haalt het
     uit lib/site.ts (caseEykelenboom.stat).
   - Van Esch: geen prijzen, telefoonnummers, partijen of resultaten.
   - Elke regel in een tekening is een bewering: labels zijn woorden
     die ook in de lopende tekst van de pagina staan.
   ============================================================ */

import type { SiteType } from "@/lib/calculator";

/** Een kop van één of twee regels. De tweede regel krijgt de rustige tint. */
export type Kop = readonly [string] | readonly [string, string];

export type MinEen<T> = readonly [T, ...T[]];
export type MinTwee<T> = readonly [T, T, ...T[]];
export type MinDrie<T> = readonly [T, T, T, ...T[]];

export type Kruimel = { name: string; path: string };
export type Link = { label: string; href: string };
export type Beeld = { src: string; alt: string; breedte: number; hoogte: number };

/* ── CTA-aanbod ───────────────────────────────────────────────
   Hoofdaanbod = gratis groei-analyse, tweede optie = groeigesprek.
   Standaardwaarden: lib/sjablonen/aanbod.ts. */
export type AanbodData = {
  /** Naam van het hoofdaanbod, bv. "Gratis groei-analyse". */
  naam: string;
  /** Knoptekst van het hoofdaanbod (hero en slot). */
  knop: string;
  /** Regel onder de knop. Geen klantresultaten. */
  ondertitel: string;
  /** Wat je krijgt, in hooguit drie korte regels. */
  punten: readonly string[];
  formulier: {
    /** Zin boven het formulier. */
    kop: string;
    /** Tekst op de verzendknop. */
    knop: string;
    /** Regel onder de verzendknop. */
    noot: string;
    bedanktKop: string;
    bedanktTekst: string;
  };
  /** Tweede optie. Bevat de knoptekst het woord "groeigesprek" en wijst
      hij naar /contact, dan opent de bestaande pop-up. */
  tweede: { knop: string; ondertitel: string; href: string };
  /** Toont bij de knop: Hovenier Eykelenboom, van 2 naar 24 aanvragen per
      maand (uit lib/site.ts). Het enige klantresultaat dat bij een knop mag. */
  toonEykelenboom?: boolean;
};

/* ── Hero met formulier ── */
export type HeroData = {
  eyebrow: string;
  /** Eén H1. Lange woorden breken nooit af: de kop wordt kleiner. */
  h1: string;
  intro: string;
  /** Precies drie voordelen, kort. */
  voordelen: readonly [string, string, string];
  /** Eigen foto achter de hero; zonder valt hij terug op de kantoorfoto. */
  beeld?: { src: string; positie?: string };
};

/* ── Eigen project als bewijs ── */
export type BewijsData = {
  eyebrow: string;
  kop: Kop;
  tekst: string;
  klant: string;
  /** Domein in de adresbalk van het venster, bv. "hoveniereykelenboom.nl". */
  domein: string;
  beeld: Beeld;
  /** Drie of vier feiten over wat er is opgeleverd. Geen resultaten. */
  feiten: readonly { waarde: string; label: string }[];
  /** Woordelijk fragment uit een echte review. Geen displayletter: leesbaar gezet. */
  citaat?: { tekst: string; naam: string; rol: string };
  link?: Link;
  /** Alleen bij de Eykelenboom-case. */
  toonEykelenboom?: boolean;
};

/* ── Werkwijze als draaiboek: per stap wat wij doen en wat jij doet ── */
export type WerkwijzeData = {
  eyebrow: string;
  kop: Kop;
  intro?: string;
  kolommen: { wij: string; jij: string };
  stappen: MinDrie<{ titel: string; duur?: string; wij: string; jij: string }>;
  link?: Link;
};

/* ── Prijs als offerteblad ── */
export type PrijsRegel =
  /** Leest label, omschrijving en "vanaf"-prijs uit lib/calculator.ts. */
  | { soort: "calculator"; type: SiteType; toelichting?: string }
  /** Eigen regel; bedrag als tekst, bv. "vanaf €750" of "in overleg". */
  | { soort: "eigen"; label: string; toelichting: string; bedrag: string };

export type PrijsData = {
  eyebrow: string;
  kop: Kop;
  intro: string;
  bladTitel: string;
  regels: readonly PrijsRegel[];
  inbegrepen?: { kop: string; punten: readonly string[] };
  /** Kleine regel onderaan het blad: het is een indicatie. */
  noot: string;
  /** Link naar de calculator of de kostengids. */
  link?: Link;
};

export type Vraag = { q: string; a: string; link?: Link };
export type FaqData = { kop: string; vragen: MinDrie<Vraag> };

export type ReviewsData = { kop: readonly [string, string]; intro?: string; startBij?: number };

export type SlotData = { eyebrow: string; kop: Kop; tekst: string };

export type VerwantData = {
  eyebrow: string;
  kop: string;
  /* Minimaal één: een case die al als bewijs.link op de pagina staat, komt
     hier niet nog eens (één anker per doel per pagina). */
  items: MinEen<{ titel: string; zin: string; href: string }>;
};

export type MetaData = { titel: string; beschrijving: string };

/* Band "Vestiging en werkgebied" (ARCHITECTUUR besluit 9). Zonder dit veld
   toont het sjabloon de standaardtekst (lib/site.ts aboutFaqs "Waar zit
   Brandlift?"). Een pagina die zelf al over werkgebied praat, geeft een
   eigen zin mee, zodat de band niet herhaalt wat erboven staat. */
export type VestigingData = { kop?: string; tekst?: string };
