import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Telefoon } from "@/components/sections/Toestellen";
import { heel } from "@/components/templates/delen/heel";
import { MOBIEL } from "@/lib/showcase";
import { categorieHubs } from "@/lib/site";

/* DE DRIE ANDERE CATEGORIEËN · "drie bewijsstukken" (ronde 2, 17 dec 2026).

   Homepage, direct onder de liftschacht. Eén H2 per GBP-categorie (Core 30
   ref 02, signaal 4), elk met 50 tot 100 woorden en één link naar de
   categoriehub; geen overkoepelende kop, "Ook onder dit dak" blijft een
   eyebrow. Die inhoud is letterlijk gebleven.

   Nieuw is het beeld. De schacht hierboven is licht, verticaal en alleen
   tekst; dit is donker, staat naast elkaar en begint bij het beeld. Elke
   dienst krijgt een plaat die laat zien wat hij is, en alle drie de platen
   komen van dezelfde klant, Hovenier Eykelenboom: dezelfde hovenier, drie
   keer ander werk. Elk woord op een plaat komt uit de alinea eronder.

     lokale SEO   tekening: een zoekvraag valt uiteen in klus en regio, en
                  elk deel heeft zijn eigen pagina. De twee paden bestaan
                  echt (sitemap van hoveniereykelenboom.nl, 17 dec 2026).
                  Geen posities, geen cijfers, geen reviews.
     branding     één merk op drie dragers: het ontwerp voor bus en
                  drukwerk, en de site.
     conversie    de telefoonopname van de site, met aangewezen waar de
                  belofte, de route naar contact en het bewijs staan.

   De platen zijn tekeningen op een vast raster van 335 bij 300; de svg
   schaalt mee met de plaat, dus lijnen en labels blijven op hun plek. */

const ZONDER_SCRIPT = `#categorieen [style]{opacity:1!important;transform:none!important}`;

const MONO = { fontFamily: "var(--font-mono)" } as const;
const LIJN = "rgba(255,255,255,0.22)";
const EYK = "/images/cases/eykelenboom";

/* Label op een plaat: mono, kapitalen, vaste breedte zodat het in elke
   browser even lang is. */
function Label({ x, y, tekst, anker = "start", kleur = "#c7c9d3" }: { x: number; y: number; tekst: string; anker?: "start" | "middle" | "end"; kleur?: string }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anker}
      textLength={tekst.length * 6.8}
      lengthAdjust="spacingAndGlyphs"
      fontSize="9.8"
      fontWeight="600"
      fill={kleur}
      style={MONO}
    >
      {tekst.toUpperCase()}
    </text>
  );
}

/* ── plaat 1 · lokale SEO: de zoekvraag ontleed ── */

function Pagina({ x, pad }: { x: number; pad: string }) {
  return (
    <g>
      <rect x={x} y="98" width="140" height="106" rx="5" fill="#111219" stroke={LIJN} />
      <path d={`M${x} 119h140`} stroke={LIJN} />
      <rect x={x + 10} y="106" width="5" height="5" fill="#0130fd" />
      <text x={x + 21} y="111.6" fontSize="8.4" fill="#b1b6c5" textLength={pad.length * 5.05} lengthAdjust="spacingAndGlyphs" style={MONO}>
        {pad}
      </text>
      <rect x={x + 12} y="133" width="84" height="8" fill="#fdfdfd" opacity="0.9" />
      <rect x={x + 12} y="149" width="114" height="3" fill="#fdfdfd" opacity="0.26" />
      <rect x={x + 12} y="157" width="104" height="3" fill="#fdfdfd" opacity="0.26" />
      <rect x={x + 12} y="165" width="110" height="3" fill="#fdfdfd" opacity="0.26" />
      <rect x={x + 12} y="180" width="46" height="12" rx="2" fill="#0130fd" />
    </g>
  );
}

function PlaatZoekvraag() {
  /* de zoekvraag staat in mono: elke letter is 8,4 breed, dus de streep
     onder elk woord en de lijn eruit zitten precies onder het woord */
  const L = 8.4;
  const klus = "tuinaanleg";
  const regio = "vogelwijk";
  const x1 = 56;
  const x2 = x1 + (klus.length + 1) * L;
  const m1 = x1 + (klus.length * L) / 2;
  const m2 = x2 + (regio.length * L) / 2;
  return (
    <svg viewBox="0 0 335 300" className="absolute inset-0 h-full w-full" aria-hidden>
      {/* het zoekveld */}
      <rect x="20" y="20" width="295" height="42" rx="6" fill="#111219" stroke={LIJN} />
      <circle cx="37" cy="40" r="5.2" fill="none" stroke="#9aa0b5" strokeWidth="1.5" />
      <path d="M41 44l4 4" stroke="#9aa0b5" strokeWidth="1.5" strokeLinecap="round" />
      <text x={x1} y="45.5" fontSize="14" fill="#fdfdfd" textLength={klus.length * L} lengthAdjust="spacingAndGlyphs" style={MONO}>
        {klus}
      </text>
      <text x={x2} y="45.5" fontSize="14" fill="#fdfdfd" textLength={regio.length * L} lengthAdjust="spacingAndGlyphs" style={MONO}>
        {regio}
      </text>
      <rect x={x1} y="51" width={klus.length * L} height="2.5" fill="#0130fd" />
      <rect x={x2} y="51" width={regio.length * L} height="2.5" fill="#5b78ff" />

      {/* van elk woord naar zijn eigen pagina */}
      <path d={`M${m1} 62V86H90V98`} fill="none" stroke="#0130fd" strokeWidth="1.5" />
      <path d={`M${m2} 62V86H245V98`} fill="none" stroke="#5b78ff" strokeWidth="1.5" />
      <Label x={m1 - 8} y={79} tekst="klus" anker="end" kleur="#9aa0b5" />
      <Label x={m2 + 8} y={79} tekst="regio" kleur="#9aa0b5" />

      <Pagina x={20} pad="/tuinaanleg" />
      <Pagina x={175} pad="/werkgebieden/vogelwijk" />
      <Label x={90} y={222} tekst="dienstpagina" anker="middle" />
      <Label x={245} y={222} tekst="plaatspagina" anker="middle" />

      {/* wat eronder ligt */}
      <path d="M20 243h295" stroke={LIJN} />
      <path d="M90 204v8M245 204v8" stroke={LIJN} />
      <text x="20" y="270" fontSize="11" fontWeight="700" fill="#5b78ff" style={MONO}>
        {"{ }"}
      </text>
      <Label x={44} y={269.5} tekst="gestructureerde data" kleur="#9aa0b5" />
      <rect x="25" y="279.5" width="5" height="5" fill="#0130fd" />
      <Label x={44} y={285.5} tekst="Google Bedrijfsprofiel" kleur="#9aa0b5" />
    </svg>
  );
}

/* ── plaat 2 · branding: één merk op drie dragers ── */

function Drager({ src, alt, vak, positie = "object-center", sizes }: { src: string; alt: string; vak: string; positie?: string; sizes: string }) {
  return (
    <div className={`absolute overflow-hidden rounded-[3px] bg-white ${vak}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${positie}`} />
    </div>
  );
}

function PlaatMerk() {
  return (
    <>
      <Drager
        src={`${EYK}/mockup-bus.jpg`}
        alt="Ontwerp van twee bestelbussen in de huisstijl van Hovenier Eykelenboom"
        vak="left-[6%] top-[6.5%] h-[46%] w-[88%]"
        sizes="320px"
      />
      <Drager
        src={`${EYK}/mockup-visitekaartje.jpg`}
        alt="Ontwerp van het visitekaartje van Hovenier Eykelenboom met hetzelfde logo"
        vak="left-[6%] top-[62.5%] h-[25.5%] w-[42.5%]"
        sizes="160px"
      />
      <Drager
        src="/images/showcase/eykelenboom/desktop.jpg"
        alt="De website van Hovenier Eykelenboom in dezelfde kleuren"
        vak="left-[51.5%] top-[62.5%] h-[25.5%] w-[42.5%]"
        positie="object-top"
        sizes="160px"
      />
      <svg viewBox="0 0 335 300" className="absolute inset-0 h-full w-full" aria-hidden>
        <Label x={20} y={171.5} tekst="bus" />
        <Label x={20} y={280} tekst="drukwerk" />
        <Label x={172.5} y={280} tekst="site" />
      </svg>
    </>
  );
}

/* ── plaat 3 · conversie: waar het op de pagina staat ── */

function PlaatRoute() {
  /* hoogtes gemeten in de opname (780 x 3000), omgerekend naar de plaat:
     kop op 455, knop op 1093, reviews op 1475; de opname hangt 80 omhoog */
  const punten = [
    { y: 87, x: 136, tekst: "belofte" },
    { y: 186, x: 150, tekst: "route naar contact" },
    { y: 246, x: 118, tekst: "bewijs" },
  ];
  return (
    <>
      <div className="absolute left-[7.5%] top-[5%] w-[41%]">
        <Telefoon>
          <div className="-translate-y-[2.67%]">
            <Image
              src="/images/showcase/eykelenboom/mobiel.jpg"
              alt="De website van Hovenier Eykelenboom op een telefoon: de kop, de offerteknop en de Google-reviews staan direct onder elkaar"
              width={MOBIEL.breedte}
              height={MOBIEL.hoogte}
              sizes="140px"
              className="block h-auto w-full"
            />
          </div>
        </Telefoon>
      </div>
      <svg viewBox="0 0 335 300" className="absolute inset-0 h-full w-full" aria-hidden>
        {punten.map((p) => (
          <g key={p.tekst}>
            <path d={`M${p.x} ${p.y}H188`} stroke="#fdfdfd" strokeWidth="1" />
            <rect x={p.x - 3.5} y={p.y - 3.5} width="7" height="7" fill="#0130fd" stroke="#fdfdfd" strokeWidth="1" />
            <Label x={194} y={p.y + 3} tekst={p.tekst} kleur="#edeef2" />
          </g>
        ))}
      </svg>
    </>
  );
}

const PLATEN = {
  "lokale-seo": {
    Plaat: PlaatZoekvraag,
    alt: "Tekening: de zoekvraag tuinaanleg vogelwijk valt uiteen in een klus en een regio. De klus komt uit op een dienstpagina, de regio op een plaatspagina, met daaronder gestructureerde data en het Google Bedrijfsprofiel.",
    eigen: true,
  },
  branding: { Plaat: PlaatMerk, alt: "", eigen: false },
  conversie: { Plaat: PlaatRoute, alt: "", eigen: false },
} as const;

export function CategorieHubs() {
  return (
    <section id="categorieen" className="relative overflow-hidden bg-s1 py-20 md:py-28">
      <noscript>
        <style>{ZONDER_SCRIPT}</style>
      </noscript>
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <Container className="relative">
        {/* het dak: één lijn waar de drie diensten onder hangen */}
        <div className="relative flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-[var(--color-line-strong)] pb-5">
          <span aria-hidden className="absolute -bottom-px left-0 h-[3px] w-14 bg-blue" />
          <Reveal>
            <Eyebrow>{categorieHubs.eyebrow}</Eyebrow>
          </Reveal>
          <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-g500">
            In beeld: Hovenier Eykelenboom, Den Haag
          </p>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-14 lg:mt-12 lg:grid-cols-3">
          {categorieHubs.items.map((c, i) => {
            const { Plaat, alt, eigen } = PLATEN[c.id];
            return (
              <Reveal key={c.id} delay={i * 0.07}>
                <div className="grid gap-x-10 gap-y-7 md:grid-cols-[20.9rem_minmax(0,1fr)] md:items-start lg:block">
                  <div
                    {...(eigen ? { role: "img", "aria-label": alt } : {})}
                    className="relative mx-auto aspect-[335/300] w-full max-w-[26rem] overflow-hidden chamf border border-[var(--color-line-strong)] bg-s0 md:mx-0"
                  >
                    <Plaat />
                  </div>
                  <div className="lg:mt-8">
                    <h2 className="font-display text-[1.7rem] font-extrabold leading-[1.08] tracking-tight text-paper [text-wrap:balance] lg:min-h-[2.16em] lg:text-[1.5rem] xl:text-[1.7rem]">
                      {heel(c.h2)}
                    </h2>
                    <p className="mt-4 text-[0.98rem] leading-[1.7] text-g300">
                      {heel(c.voor)}
                      <Link
                        href={c.link.href}
                        className="font-semibold text-blue-text underline decoration-blue-text/40 underline-offset-4 transition-colors hover:decoration-blue-text"
                      >
                        {c.link.anker}
                      </Link>
                      {c.na}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
