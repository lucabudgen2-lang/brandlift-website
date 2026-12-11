"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { Button } from "@/components/ui/Button";
import { cta } from "@/lib/site";
import { MOBIEL, showcase, showcaseKop, type ShowcaseProject } from "@/lib/showcase";
import {
  Laptop,
  REIS_TELEFOON,
  Telefoon,
  altLaptop,
  reisLaptop,
  ritDuur,
  useMinderBeweging,
} from "@/components/sections/Toestellen";

/* ============================================================
   PROJECTENRIJ · de rustige versie.

   Een rij kaarten naast elkaar, links gelijk met de kop en rechts door
   tot de rand van het scherm. Elke kaart is af zonder dat je iets doet:
   een podium met de laptop en de telefoon van dat bedrijf, het logo op
   de rand van het podium, plaats en vak, naam, één regel en de link.
   Er klapt niets open en er verschuift niets.

   Beweging is een toevoeging, geen voorwaarde: staat de muis op een
   kaart, dan scrolt de site in beide toestellen langzaam omlaag
   (zelfde tempo als de showcase) en komen de toestellen een paar
   pixels omhoog. De rij zelf is een gewone scroller met scroll-snap:
   vegen, trackpad, pijltjestoetsen en de twee knoppen eronder.

   Zonder JavaScript staat alles er en scrolt de rij gewoon; alleen de
   knoppen en de voortgangslijn gaan dan uit.

   Concept en afwegingen: brandlift-vault/klanten/brandlift-website/
   showcase/CONCEPT-rij.md. Data: lib/showcase.ts.
   ============================================================ */

/* De rij loopt over de volle breedte, maar begint op de lijn van de
   Container. De maten komen uit de breedte van het kader zelf
   (container-eenheden), dus een schuifbalk telt niet mee. */
const RIJ_STIJL = `
.rij-kader{container-type:inline-size}
.rij-baan{
  --rand:max(1.5rem,calc((100cqw - var(--container-site))/2 + 1.5rem));
  padding-inline:var(--rand);scroll-padding-inline:var(--rand);
}
.rij-kaart{width:85cqw}
.rij-podium{container-type:inline-size}
@media (min-width:640px){.rij-kaart{width:22rem}}
@media (min-width:768px){
  .rij-baan{--rand:max(1.75rem,calc((100cqw - var(--container-site))/2 + 1.75rem))}
}
@media (min-width:1024px){.rij-kaart{width:clamp(20rem,25cqw,26rem)}}
`;

/* Zonder script: de reveal-beginstand ongedaan, bediening en hint uit. */
const ZONDER_SCRIPT = `
#werk [style]{opacity:1!important;transform:none!important}
#werk .rij-bediening,#werk .rij-hint{display:none!important}
`;

/* Eén lange schermopname die binnen het toestel omhoog schuift. */
function Opname({
  src,
  alt,
  breedte,
  hoogte,
  sizes,
  reis,
  duur,
}: {
  src: string;
  alt: string;
  breedte: number;
  hoogte: number;
  sizes: string;
  /* hoe ver de opname nu omlaag staat (0 = bovenkant) en hoe lang de rit duurt */
  reis: number;
  duur: number;
}) {
  return (
    <div
      className={reis > 0 ? "will-change-transform" : undefined}
      style={{
        transform: `translateY(-${reis}%)`,
        transition: `transform ${duur}s cubic-bezier(0.45, 0.05, 0.35, 1)`,
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={breedte}
        height={hoogte}
        sizes={sizes}
        loading="lazy"
        className="block h-auto w-full"
      />
    </div>
  );
}

function Pijl({ links = false }: { links?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={links ? "rotate-180" : ""}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

/* ── één bedrijf ───────────────────────────────────────────── */

function Kaart({ p, reduce }: { p: ShowcaseProject; reduce: boolean }) {
  const [muisErop, setMuisErop] = useState(false);
  const loopt = muisErop && !reduce;
  const reis = reisLaptop(p);
  const duur = loopt ? ritDuur(reis) : 1.2;
  const licht = p.logo.plaat === "licht";

  return (
    <li
      className="rij-kaart group/kaart flex shrink-0 snap-start flex-col"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setMuisErop(true);
      }}
      onPointerLeave={() => setMuisErop(false)}
    >
      {/* het podium: de naam als achterwand, de laptop met de telefoon ervoor */}
      <div className="rij-podium relative overflow-hidden chamf bg-gradient-to-b from-[#eff0f5] to-[#e2e4ec] pb-[14%] pl-[8%] pr-[4%] pt-[17%]">
        <span
          aria-hidden
          /* de naam past altijd binnen het podium: hoe langer de naam, hoe
             kleiner, met 19cqw als maximum voor korte namen */
          style={{ fontSize: `min(19cqw, calc(90cqw / ${(p.kort.length * 0.62).toFixed(2)}))` }}
          className="pointer-events-none absolute left-[5%] top-[4.5%] select-none whitespace-nowrap font-display font-extrabold uppercase leading-none tracking-[-0.02em] text-transparent [-webkit-text-stroke:1.5px_#fff]"
        >
          {p.kort}
        </span>
        <div className="relative transition-transform duration-700 ease-[var(--ease-brand)] group-hover/kaart:-translate-y-1 motion-reduce:transform-none">
          <Laptop domein={p.domein} className="w-[86%]">
            <Opname
              src={`/images/showcase/${p.id}/desktop.jpg`}
              alt={altLaptop(p)}
              breedte={1440}
              hoogte={p.desktopHoogte}
              sizes="(min-width: 1024px) 330px, (min-width: 640px) 270px, 64vw"
              reis={loopt ? reis : 0}
              duur={duur}
            />
          </Laptop>
        </div>
        <div className="absolute bottom-[8%] right-[4.5%] w-[21.5%] transition-transform delay-75 duration-700 ease-[var(--ease-brand)] group-hover/kaart:-translate-y-1.5 motion-reduce:transform-none">
          <Telefoon>
            <Opname
              src={`/images/showcase/${p.id}/mobiel.jpg`}
              alt=""
              breedte={MOBIEL.breedte}
              hoogte={MOBIEL.hoogte}
              sizes="96px"
              reis={loopt ? REIS_TELEFOON : 0}
              duur={duur}
            />
          </Telefoon>
        </div>
      </div>

      {/* het logo staat op de rand van het podium; plaats en vak ernaast */}
      <div className="relative z-10 -mt-7 flex items-end gap-4 pl-5">
        <span
          className={`flex h-[3.75rem] w-[7.25rem] shrink-0 items-center justify-center chamf-sm border p-2.5 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.35)] ${
            licht ? "border-ink/10 bg-white" : "border-white/10 bg-s1"
          }`}
        >
          <Image
            src={p.logo.src}
            alt=""
            width={p.logo.breedte}
            height={p.logo.hoogte}
            sizes="116px"
            unoptimized={p.logo.src.endsWith(".svg")}
            loading="lazy"
            className="max-h-full w-auto max-w-full object-contain"
          />
        </span>
        <p className="min-w-0 font-mono text-[0.66rem] font-semibold uppercase leading-[1.55] tracking-[0.1em] text-g700">
          {p.meta.map((m, i) => (
            <span key={m} className="block">
              {i === 0 ? <span className="text-blue">{m}</span> : m}
            </span>
          ))}
        </p>
      </div>

      <div className="flex flex-1 flex-col pl-5 pr-3 pt-5">
        <h3 className="font-display text-[1.4rem] font-extrabold uppercase leading-[1.06] tracking-tight text-ink">
          {p.klant}
        </h3>
        <p className="mt-2.5 text-[0.97rem] leading-relaxed text-g700">{p.regel}</p>

        <div className="mt-auto pt-5">
          {p.case ? (
            <Link
              href={p.case.href}
              className="group/link inline-flex w-fit items-center gap-2 border-b-2 border-blue/25 pb-1 text-sm font-semibold text-blue transition-colors duration-150 hover:border-blue"
            >
              {p.case.ankertekst}
              <span aria-hidden className="transition-transform duration-150 group-hover/link:translate-x-1">
                →
              </span>
            </Link>
          ) : (
            /* geen case: het domein als tekst, zonder link. Luca: "door kunnen
               klikken naar de projectpaginas, enkel waar die af zijn"; en
               SEO besluit 6 vraagt hooguit één externe link per pagina. */
            <p className="inline-flex w-fit items-center gap-2 pb-1 font-mono text-[0.78rem] tracking-[0.04em] text-g600">
              <span className="aspect-square w-1.5 rounded-full bg-blue" aria-hidden />
              Live op {p.domein}
            </p>
          )}
        </div>
      </div>
    </li>
  );
}

/* ── de sectie ─────────────────────────────────────────────── */

type Rand = "begin" | "midden" | "eind" | "past";

export function ProjectenRij() {
  const reduce = useMinderBeweging();
  const baan = useRef<HTMLOListElement>(null);
  const [rand, setRand] = useState<Rand>("begin");
  /* welk deel van de rij in beeld staat: zo breed is de duim op de lijn */
  const [deel, setDeel] = useState(0.4);
  const voortgang = useMotionValue(0);
  const duimX = useTransform(voortgang, (v) => `${(v * (1 - deel) * 100) / deel}%`);

  useEffect(() => {
    const el = baan.current;
    if (!el) return;
    const meet = () => {
      const ruimte = el.scrollWidth - el.clientWidth;
      if (ruimte <= 1) {
        setRand("past");
        return;
      }
      const v = Math.min(1, Math.max(0, el.scrollLeft / ruimte));
      voortgang.set(v);
      setDeel(el.clientWidth / el.scrollWidth);
      setRand(v < 0.01 ? "begin" : v > 0.99 ? "eind" : "midden");
    };
    meet();
    el.addEventListener("scroll", meet, { passive: true });
    const ro = new ResizeObserver(meet);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", meet);
      ro.disconnect();
    };
  }, [voortgang]);

  /* Een klik schuift zoveel hele kaarten op als er in beeld passen. */
  const schuif = (richting: 1 | -1) => {
    const el = baan.current;
    const kaart = el?.querySelector("li");
    if (!el || !kaart) return;
    const cs = getComputedStyle(el);
    const stap = kaart.offsetWidth + (parseFloat(cs.columnGap) || 0);
    const inBeeld = el.clientWidth - (parseFloat(cs.paddingLeft) || 0);
    const aantal = Math.max(1, Math.floor((inBeeld + 8) / stap));
    el.scrollBy({ left: richting * aantal * stap, behavior: reduce ? "auto" : "smooth" });
  };

  const knopKlasse =
    "flex h-11 w-11 items-center justify-center chamf-sm border border-ink/15 text-ink transition-colors duration-150 hover:border-blue hover:bg-blue hover:text-white aria-disabled:pointer-events-none aria-disabled:border-ink/10 aria-disabled:bg-transparent aria-disabled:text-g400";

  return (
    <section
      id="werk"
      aria-labelledby="werk-kop"
      className="on-light relative scroll-mt-24 [overflow-x:clip] pb-16 pt-20 md:pb-24 md:pt-28"
    >
      <style dangerouslySetInnerHTML={{ __html: RIJ_STIJL }} />
      <noscript>
        <style>{ZONDER_SCRIPT}</style>
      </noscript>

      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>{showcaseKop.eyebrow}</Eyebrow>
            </Reveal>
            <div id="werk-kop">
              <LineReveal
                as="h2"
                className="mt-5 text-[1.9rem] leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
                lines={[
                  { text: showcaseKop.regels[0], className: "[text-wrap:balance]" },
                  { text: showcaseKop.regels[1], className: "text-blue [text-wrap:balance]" },
                ]}
              />
            </div>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-base leading-relaxed text-g700">{showcaseKop.intro}</p>
            {!reduce && (
              <p
                aria-hidden
                className="rij-hint mt-4 hidden font-mono text-[0.7rem] uppercase tracking-[0.14em] text-g600 lg:block [@media(hover:none)]:!hidden"
              >
                {showcaseKop.hint}
              </p>
            )}
          </Reveal>
        </div>
      </Container>

      <Reveal delay={0.1} className="rij-kader mt-10 lg:mt-14">
        <ol
          ref={baan}
          tabIndex={0}
          aria-label={showcaseKop.label}
          className="rij-baan m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-1 [scrollbar-width:none] focus-visible:outline-offset-[-2px] sm:gap-6 lg:gap-7 [&::-webkit-scrollbar]:hidden"
        >
          {showcase.map((p) => (
            <Kaart key={p.id} p={p} reduce={reduce} />
          ))}
        </ol>
      </Reveal>

      <Container>
        {/* waar je bent in de rij, en twee knoppen voor wie niet veegt */}
        <div className={`rij-bediening mt-2 flex items-center gap-6 ${rand === "past" ? "hidden" : ""}`}>
          <div aria-hidden className="relative h-px flex-1 bg-ink/15">
            <motion.span
              style={{ x: duimX, width: `${deel * 100}%` }}
              className="absolute -top-px left-0 block h-[3px] bg-blue"
            />
          </div>
          <div className="flex gap-2">
            <button type="button" className={knopKlasse} onClick={() => { if (rand !== "begin") schuif(-1); }} aria-disabled={rand === "begin"} aria-label={showcaseKop.vorige}>
              <Pijl links />
            </button>
            <button type="button" className={knopKlasse} onClick={() => { if (rand !== "eind") schuif(1); }} aria-disabled={rand === "eind"} aria-label={showcaseKop.volgende}>
              <Pijl />
            </button>
          </div>
        </div>

        {/* slot: van kijken naar aanvragen */}
        <div className="mt-12 flex flex-col gap-6 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-2xl font-extrabold leading-tight tracking-tight text-ink">
              {showcaseKop.slot.kop}
            </p>
            <p className="mt-3 max-w-[30rem] text-[1.02rem] leading-relaxed text-g700">{showcaseKop.slot.tekst}</p>
          </div>
          <Button href={cta.primaryHome.href} variant="primary" className="group w-fit shrink-0">
            {cta.primaryHome.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
