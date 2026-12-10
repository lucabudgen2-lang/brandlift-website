"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { Button } from "@/components/ui/Button";
import { cta } from "@/lib/site";
import { MOBIEL, galerijKop, showcase, showcaseKop, type ShowcaseProject } from "@/lib/showcase";
import {
  Laptop,
  PijlUit,
  REIS_TELEFOON,
  Telefoon,
  altLaptop,
  reisLaptop,
  ritDuur,
  useMinderBeweging,
} from "@/components/sections/ProjectenShowcase";

/* ============================================================
   PROJECTENGALERIJ · de rij.

   Alle bedrijven staan naast elkaar, elk als telefoon met zijn eigen
   site erop. De telefoons staan schuin, gedraaid naar het bedrijf dat
   openstaat. Wijs er een aan (muis, tik of toets) en hij draait naar
   voren, de rij schuift op en zijn laptop klapt ernaast open. Houd je
   de muis erop, dan scrolt de site langzaam omlaag.

   Opbouw, zodat er zonder JavaScript of animatie niets ontbreekt:
   - Onder lg is het een rij kaarten die je opzij veegt: per kaart de
     laptop, de telefoon en alle tekst. Dat is de basis, in gewone
     Tailwind-klassen.
   - Vanaf lg maakt het stijlblok hieronder er de rij van. De staat
     staat in data-actief op elk slot; een <noscript>-blok zet alle
     slots open in twee kolommen als er geen script draait.

   Concept en afwegingen: brandlift-vault/klanten/brandlift-website/
   showcase/CONCEPT-galerij.md. Data: lib/showcase.ts.
   ============================================================ */

const N = showcase.length;
const HOEK = 44;

const RIJ_STIJL = `
@media (min-width:1024px){
  .gal-kader{container-type:inline-size}
  .gal-rij{
    --gat:clamp(10px,1.3cqw,22px);
    --smal:clamp(68px,7.6cqw,116px);
    --tel:calc(var(--smal)*1.3);
    --breed:calc(100cqw - var(--n)*(var(--smal) + var(--gat)));
    --lap:calc(var(--breed) - var(--tel)*.7);
    display:flex;align-items:flex-start;gap:var(--gat);
    margin:0;padding:0;overflow:visible;scroll-snap-type:none;
    perspective:2200px;perspective-origin:50% 40%;
  }
  .gal-slot{
    position:relative;flex:0 0 var(--breed);width:auto;min-width:0;
    transform-style:preserve-3d;
    transition:flex-basis .85s var(--ease-brand);
  }
  .gal-slot[data-actief="false"]{flex-basis:var(--smal)}
  .gal-toestellen{
    position:relative;padding:0;
    height:calc(var(--lap)*.53 + 30px);
    transform-style:preserve-3d;
  }
  .gal-laptop{
    position:absolute;left:calc(var(--tel)*.7);bottom:0;width:var(--lap);
    transform-origin:0% 100%;
    transition:opacity .5s var(--ease-brand) .2s,transform .85s var(--ease-brand),visibility 0s;
  }
  .gal-slot[data-actief="false"] .gal-laptop{
    opacity:0;visibility:hidden;pointer-events:none;
    transform:translateX(-8%) scale(.9);
    transition:opacity .28s linear,transform .85s var(--ease-brand),visibility 0s linear .85s;
  }
  .gal-tel{
    position:absolute;left:0;right:auto;bottom:-5%;width:var(--tel);z-index:2;
    transform:translateX(var(--tx,0px)) translateZ(var(--tz,60px)) rotateY(var(--ry,0deg));
    transition:transform .85s var(--ease-brand) var(--wacht,0s);
  }
  .gal-slot[data-actief="false"] .gal-tel{
    --tx:calc((var(--smal) - var(--tel))/2);--tz:0px;
  }
  .gal-knop{
    display:block;position:absolute;inset:0;z-index:5;
    transform:translateZ(140px);cursor:pointer;
  }
  .gal-slot[data-actief="true"] .gal-knop{cursor:default}
  .gal-streep{margin-top:2.75rem;transition:background-color .5s var(--ease-brand)}
  .gal-slot[data-actief="true"] .gal-streep{background-color:var(--color-blue)}
  .gal-onder{width:var(--breed)}
  /* dicht steekt het (onzichtbare) tekstblok buiten het slot uit; het mag
     dan geen muis vangen, anders zet een lege strook een buur open */
  .gal-slot[data-actief="false"] .gal-onder{pointer-events:none}
  .gal-plaat{width:var(--smal);height:3.4rem;padding:.5rem}
  .gal-kop{flex-wrap:nowrap}
  .gal-kop p{white-space:nowrap}
  .gal-detail{
    transition:opacity .45s var(--ease-brand) .32s,transform .6s var(--ease-brand) .32s,visibility 0s;
  }
  .gal-slot[data-actief="false"] .gal-detail{
    opacity:0;visibility:hidden;transform:translateY(8px);
    transition:opacity .18s linear,transform 0s linear .18s,visibility 0s linear .18s;
  }
  .gal-kort{
    display:block;position:absolute;left:0;top:0;width:var(--smal);
    transition:opacity .3s var(--ease-brand) .35s;
  }
  .gal-slot[data-actief="true"] .gal-kort{opacity:0;transition:opacity .15s linear}
}
`;

/* Zonder script: alle slots open, twee naast elkaar, niets verborgen. */
const ZONDER_SCRIPT = `
  .gal-hint{display:none!important}
#galerij [style]{opacity:1!important;transform:none!important}
#galerij .gal-bediening{display:none!important}
@media (min-width:1024px){
  #galerij .gal-rij{flex-wrap:wrap;row-gap:4rem;--breed:calc(50cqw - var(--gat))}
  #galerij .gal-slot{flex-basis:var(--breed)!important}
  #galerij .gal-tel{transform:none!important}
  #galerij .gal-laptop,#galerij .gal-detail{opacity:1!important;visibility:visible!important;transform:none!important}
  #galerij .gal-streep{background-color:rgba(0,0,0,.15)!important}
  #galerij .gal-kort,#galerij .gal-knop{display:none!important}
}
`;

/* Eén lange schermopname in een toestel. Buitenste laag: schuift mee met
   het scrollen van de pagina (alleen onder lg). Binnenste laag: de rit
   omlaag zolang de muis op het open bedrijf staat (alleen vanaf lg). */
function Opname({
  p,
  toestel,
  sizes,
  mee,
  loopt,
}: {
  p: ShowcaseProject;
  toestel: "laptop" | "telefoon";
  sizes: string;
  mee: MotionValue<number>;
  loopt: boolean;
}) {
  const reis = toestel === "laptop" ? reisLaptop(p) : REIS_TELEFOON;
  const y = useTransform(mee, [0, 1], ["0%", `-${reis}%`]);
  const duur = ritDuur(reisLaptop(p));
  return (
    <motion.div style={{ y }} className="will-change-transform">
      <div
        style={{
          transform: `translateY(-${loopt ? reis : 0}%)`,
          transition: loopt
            ? `transform ${duur}s cubic-bezier(0.45, 0.05, 0.35, 1) 0.8s`
            : "transform 1.2s cubic-bezier(0.45, 0.05, 0.35, 1)",
        }}
      >
        <Image
          src={`/images/showcase/${p.id}/${toestel === "laptop" ? "desktop" : "mobiel"}.jpg`}
          alt={toestel === "laptop" ? altLaptop(p) : `Website van ${p.klant} op een telefoon, de website die Brandlift bouwde`}
          width={toestel === "laptop" ? 1440 : MOBIEL.breedte}
          height={toestel === "laptop" ? p.desktopHoogte : MOBIEL.hoogte}
          sizes={sizes}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </motion.div>
  );
}

function Plaat({ p }: { p: ShowcaseProject }) {
  const licht = p.logo.plaat === "licht";
  return (
    <span
      className={`gal-plaat flex h-[4.25rem] w-[7.5rem] shrink-0 items-center justify-center chamf-sm border p-3 ${
        licht ? "border-ink/10 bg-white" : "border-white/10 bg-s1"
      }`}
    >
      <Image
        src={p.logo.src}
        alt=""
        width={p.logo.breedte}
        height={p.logo.hoogte}
        sizes="140px"
        unoptimized={p.logo.src.endsWith(".svg")}
        loading="lazy"
        className="max-h-full w-auto max-w-full object-contain"
      />
    </span>
  );
}

function Pijl({ links = false }: { links?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={links ? "rotate-180" : ""}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* ── één bedrijf in de rij ─────────────────────────────────── */

function Slot({
  p,
  i,
  actief,
  loopt,
  mee,
  kies,
  muisIn,
  muisUit,
}: {
  p: ShowcaseProject;
  i: number;
  actief: number;
  loopt: boolean;
  mee: MotionValue<number>;
  kies: (i: number) => void;
  muisIn: (i: number) => void;
  muisUit: () => void;
}) {
  const open = i === actief;
  const detailId = `galerij-${p.id}`;
  /* de telefoons kijken naar het open bedrijf en draaien een voor een,
     de dichtstbijzijnde eerst */
  const stijl = {
    "--ry": open ? "0deg" : i < actief ? `${HOEK}deg` : `-${HOEK}deg`,
    "--wacht": `${Math.abs(i - actief) * 0.045}s`,
  } as React.CSSProperties;

  return (
    <li
      data-actief={open ? "true" : "false"}
      style={stijl}
      className="gal-slot w-[84%] shrink-0 snap-start sm:w-[58%] md:w-[44%]"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") muisIn(i);
      }}
      onPointerLeave={muisUit}
    >
      <div className="gal-toestellen relative pb-[7%] pr-[5%]">
        <div className="gal-laptop">
          <Laptop domein={p.domein} className="mx-[6%]">
            <Opname
              p={p}
              toestel="laptop"
              sizes="(min-width: 1024px) min(46vw, 600px), (min-width: 768px) 40vw, (min-width: 640px) 52vw, 76vw"
              mee={mee}
              loopt={loopt}
            />
          </Laptop>
        </div>
        <div className="gal-tel absolute bottom-0 right-0 w-[24%]">
          <Telefoon>
            <Opname
              p={p}
              toestel="telefoon"
              sizes="(min-width: 1024px) 160px, 22vw"
              mee={mee}
              loopt={loopt}
            />
          </Telefoon>
        </div>
        {/* vanaf lg: het hele slot is de knop die dit bedrijf openzet */}
        <button
          type="button"
          className="gal-knop hidden"
          aria-expanded={open}
          aria-controls={detailId}
          onClick={() => kies(i)}
          onFocus={() => kies(i)}
        >
          <span className="sr-only">Toon de site van {p.klant}</span>
        </button>
      </div>

      <div aria-hidden className="gal-streep mt-8 h-[2px] bg-ink/15" />

      <div className="gal-onder pt-5">
        <div className="gal-kop flex flex-wrap items-center gap-x-4 gap-y-3">
          <Plaat p={p} />
          <p className="gal-detail font-mono text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.1em] text-g700">
            {p.meta.map((m, k) => (
              <span key={m} className="block">
                {k === 0 ? <span className="text-blue">{m}</span> : m}
              </span>
            ))}
          </p>
        </div>

        <div className="relative mt-4">
          <span
            aria-hidden
            className="gal-kort hidden font-display text-[clamp(0.58rem,0.92cqw,0.82rem)] font-extrabold uppercase leading-[1.15] tracking-[0.02em] text-ink"
          >
            {p.kort}
          </span>

          <div id={detailId} className="gal-detail">
            <h3 className="font-display text-[1.5rem] font-extrabold uppercase leading-[1.05] tracking-tight text-ink sm:text-[1.75rem]">
              {p.klant}
            </h3>
            <p className="mt-3 max-w-[27rem] text-[1.02rem] leading-relaxed text-g700">{p.regel}</p>
            {p.case ? (
              <Link
                href={p.case.href}
                className="group/link mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-blue/25 pb-1 text-sm font-semibold text-blue transition-colors duration-150 hover:border-blue"
              >
                {p.case.ankertekst}
                <span aria-hidden className="transition-transform duration-150 group-hover/link:translate-x-1">
                  →
                </span>
              </Link>
            ) : (
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className="group/link mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-ink/15 pb-1 text-sm font-semibold text-ink transition-colors duration-150 hover:border-blue hover:text-blue"
              >
                {p.domein}
                <PijlUit />
                <span className="sr-only">: de live site van {p.klant}, opent in een nieuw tabblad</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

/* ── de sectie ─────────────────────────────────────────────── */

export function ProjectenGalerij() {
  const reduce = useMinderBeweging();
  const sectie = useRef<HTMLElement>(null);
  const rij = useRef<HTMLOListElement>(null);
  const wacht = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [actief, setActief] = useState(0);
  const [muis, setMuis] = useState<number | null>(null);
  const [breed, setBreed] = useState(false);
  const [rand, setRand] = useState<"begin" | "midden" | "eind">("begin");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const zet = () => setBreed(mq.matches);
    zet();
    mq.addEventListener("change", zet);
    return () => {
      mq.removeEventListener("change", zet);
      if (wacht.current) clearTimeout(wacht.current);
    };
  }, []);

  /* Onder lg scrolt de site in de toestellen mee terwijl de sectie door
     beeld gaat, net als in de showcase. Vanaf lg staat hij stil tot de
     muis erop staat. */
  const mee = useMotionValue(0);
  const scrolMee = !breed && !reduce;
  const { scrollYProgress } = useScroll({ target: sectie, offset: ["start end", "end start"] });
  const zetMee = (v: number) => mee.set(scrolMee ? Math.min(1, Math.max(0, (v - 0.38) / 0.36)) : 0);
  useMotionValueEvent(scrollYProgress, "change", zetMee);
  useEffect(() => {
    zetMee(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrolMee]);

  /* de voortgang van de veegrij onder lg */
  const { scrollXProgress } = useScroll({ container: rij, axis: "x" });
  const duimX = useTransform(scrollXProgress, (v) => `${v * (N - 1) * 100}%`);
  useMotionValueEvent(scrollXProgress, "change", (v) => {
    const nu = v < 0.02 ? "begin" : v > 0.98 ? "eind" : "midden";
    if (nu !== rand) setRand(nu);
  });
  const veeg = (richting: 1 | -1) => {
    const el = rij.current;
    const kaart = el?.querySelector("li");
    if (!el || !kaart) return;
    el.scrollBy({ left: richting * (kaart.offsetWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };

  /* Een korte wachttijd voor de muis: wie over de rij naar iets anders
     beweegt, zet niet elk bedrijf open waar hij langskomt. */
  const muisIn = (i: number) => {
    setMuis(i);
    if (wacht.current) clearTimeout(wacht.current);
    wacht.current = setTimeout(() => setActief(i), 120);
  };
  const muisUit = () => {
    setMuis(null);
    if (wacht.current) clearTimeout(wacht.current);
  };

  const knopKlasse =
    "flex h-11 w-11 items-center justify-center chamf-sm border border-ink/15 text-ink transition-colors duration-150 hover:border-blue hover:text-blue disabled:border-ink/10 disabled:text-g400";

  return (
    <section
      ref={sectie}
      id="galerij"
      aria-labelledby="galerij-kop"
      className="on-light relative scroll-mt-24 [overflow-x:clip] pb-20 pt-20 md:pb-28 md:pt-28"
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
            <div id="galerij-kop">
              <LineReveal
                as="h2"
                className="mt-5 text-[1.9rem] leading-[1.06] sm:text-4xl lg:text-[2.8rem]"
                lines={[
                  { text: galerijKop.regels[0], className: "[text-wrap:balance]" },
                  { text: galerijKop.regels[1], className: "text-blue [text-wrap:balance]" },
                ]}
              />
            </div>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-base leading-relaxed text-g700">{galerijKop.intro}</p>
            {!reduce && (
              <p
                aria-hidden
                className={`gal-hint mt-4 hidden font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors duration-300 lg:block [@media(hover:none)]:!hidden ${
                  muis !== null ? "text-blue" : "text-g600"
                }`}
              >
                {galerijKop.hint}
              </p>
            )}
          </Reveal>
        </div>
      </Container>

      <div className="mx-auto mt-12 w-full max-w-[1480px] px-6 md:px-7 lg:mt-20 lg:px-10">
        <div className="gal-kader">
          <ol
            ref={rij}
            style={{ "--n": N - 1 } as React.CSSProperties}
            className="gal-rij -mx-6 flex list-none snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-6 pt-2 [scrollbar-width:none] md:-mx-7 md:scroll-px-7 md:px-7 [&::-webkit-scrollbar]:hidden"
          >
            {showcase.map((p, i) => (
              <Slot
                key={p.id}
                p={p}
                i={i}
                actief={actief}
                loopt={breed && !reduce && actief === i && muis === i}
                mee={mee}
                kies={setActief}
                muisIn={muisIn}
                muisUit={muisUit}
              />
            ))}
          </ol>
        </div>

        {/* onder lg: waar je bent in de rij, en twee knoppen voor wie niet veegt */}
        <div className="gal-bediening mt-4 flex items-center gap-5 lg:hidden">
          <div aria-hidden className="relative h-px flex-1 bg-ink/15">
            <motion.span
              style={{ x: duimX, width: `${100 / N}%` }}
              className="absolute -top-px left-0 block h-[3px] bg-blue"
            />
          </div>
          <div className="flex gap-2">
            <button type="button" className={knopKlasse} onClick={() => veeg(-1)} disabled={rand === "begin"} aria-label={galerijKop.vorige}>
              <Pijl links />
            </button>
            <button type="button" className={knopKlasse} onClick={() => veeg(1)} disabled={rand === "eind"} aria-label={galerijKop.volgende}>
              <Pijl />
            </button>
          </div>
        </div>
      </div>

      {/* slot: van kijken naar aanvragen */}
      <Container>
        <div className="mt-14 flex flex-col gap-6 border-t border-ink/10 pt-10 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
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
