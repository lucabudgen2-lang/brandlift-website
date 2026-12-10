"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { Button } from "@/components/ui/Button";
import { cta } from "@/lib/site";
import { MOBIEL, showcase, showcaseKop, type ShowcaseProject } from "@/lib/showcase";

/* ============================================================
   PROJECTENSHOWCASE · één scherm, alle zaken.

   Eén laptop en één telefoon blijven staan terwijl je links door de
   klantenlijst scrolt. Per klant vloeit de inhoud van beide toestellen
   over: de nieuwe site komt rustig boven de oude op, de oude blijft
   eronder staan tot de overgang klaar is. Elke site staat stil op zijn
   bovenkant. Houd je de muis op het toneel, dan scrolt de actieve site
   vanzelf langzaam naar beneden; haal je hem weg, dan gaat hij terug.

   Opbouw, zodat er zonder JavaScript of animatie niets ontbreekt:
   - De blokken staan in de gewone paginastroom, elk met zijn eigen
     toestellen (onder lg zichtbaar), tekst en link. Dat is de basis.
   - Vanaf lg komt het sticky toneel erbij en gaan de toestellen per
     blok uit. Het toneel is een toevoeging; een <noscript>-regel zet
     de basis terug als er geen script draait.
   - Niets staat op onzichtbaar tot een script het aanzet. De eerste
     site staat zonder overgang direct in beeld.

   Concept en afwegingen: brandlift-vault/klanten/brandlift-website/
   showcase/CONCEPT.md. Data: lib/showcase.ts.
   ============================================================ */

const N = showcase.length;

/* Verhouding van het zichtbare schermvlak (hoogte / breedte). */
const LAPTOP_SCHERM = 0.56;
const TELEFOON_SCHERM = 2.06;

/* Hoeveel procent van de eigen hoogte een opname hooguit omhoog schuift:
   nooit verder dan zijn onderkant, en nooit zo ver dat het beeld sneller
   gaat dan je kunt volgen. */
function reisLaptop(p: ShowcaseProject) {
  const verhouding = p.desktopHoogte / 1440;
  return Math.min(52 * (3000 / p.desktopHoogte), (1 - LAPTOP_SCHERM / verhouding) * 100 - 1);
}
const REIS_TELEFOON = Math.min(40, (1 - TELEFOON_SCHERM / (MOBIEL.hoogte / MOBIEL.breedte)) * 100 - 1);

function altLaptop(p: ShowcaseProject) {
  return `Homepage van ${p.klant} op een laptop, de website die Brandlift bouwde`;
}
function altTelefoon(p: ShowcaseProject) {
  return `Dezelfde website van ${p.klant} op een telefoon`;
}

/* Minder beweging, zonder hydratatieverschil: de server en de eerste
   clientrender gaan allebei uit van "beweging aan"; pas na het mounten
   lezen we de voorkeur. framer's eigen hook leest hem al tijdens de
   eerste render en geeft dan andere style-attributen dan de server. */
function useMinderBeweging() {
  const [minder, setMinder] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => setMinder(mq.matches);
    zet();
    mq.addEventListener("change", zet);
    return () => mq.removeEventListener("change", zet);
  }, []);
  return minder;
}

/* ── de toestellen ─────────────────────────────────────────── */

function Laptop({
  domein,
  children,
  className = "",
}: {
  domein: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="rounded-[4.2%/6.6%] bg-[#0b0c11] p-[1.5%] pb-[1.9%] shadow-[0_0_0_1px_rgba(255,255,255,0.07)_inset,0_50px_90px_-40px_rgba(1,26,138,0.55),0_30px_60px_-30px_rgba(0,0,0,0.55)]">
        <div className="overflow-hidden rounded-[1.6%/2.6%] bg-[#16181d]">
          {/* adresbalk: de site staat live, dus het domein staat erbij */}
          <div className="flex items-center gap-[1.1%] bg-[#16181d] px-[2%] py-[1.05%]">
            <span className="aspect-square w-[1.15%] rounded-full bg-blue" />
            <span className="aspect-square w-[1.15%] rounded-full bg-white/20" />
            <span className="aspect-square w-[1.15%] rounded-full bg-white/20" />
            <span className="ml-[1.5%] min-w-0 flex-1 truncate rounded-[4px] bg-white/[0.06] px-[1.6%] py-[0.35%] font-mono text-[clamp(0.42rem,0.85vw,0.66rem)] leading-[1.7] tracking-[0.04em] text-g400">
              {domein}
            </span>
          </div>
          <div className="relative overflow-hidden bg-white" style={{ aspectRatio: `1 / ${LAPTOP_SCHERM}` }}>
            {children}
          </div>
        </div>
      </div>
      {/* onderbak: het dek van de laptop, van voren gezien */}
      <div className="relative -mx-[6.5%] h-[clamp(7px,1.25vw,15px)] rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#c9ccd6] via-[#9da2b0] to-[#5d6170] shadow-[0_22px_30px_-14px_rgba(0,0,0,0.45)]">
        <span className="absolute left-1/2 top-0 h-[38%] w-[13%] -translate-x-1/2 rounded-b-[6px] bg-[#6e7488]/70" />
      </div>
    </div>
  );
}

function Telefoon({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[15%/7.2%] bg-[#0b0c11] p-[4.2%] shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset,0_34px_60px_-24px_rgba(0,0,0,0.6),0_18px_40px_-18px_rgba(1,26,138,0.5)] ${className}`}
    >
      <div
        className="relative overflow-hidden rounded-[11.5%/5.6%] bg-white"
        style={{ aspectRatio: `1 / ${TELEFOON_SCHERM}` }}
      >
        {children}
        <span className="absolute left-1/2 top-[1.6%] z-10 h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-[#0b0c11]" />
      </div>
    </div>
  );
}

/* Eén lange schermopname die binnen het toestel omhoog schuift. */
function Opname({
  src,
  alt,
  breedte,
  hoogte,
  sizes,
  y,
  scrolt,
}: {
  src: string;
  alt: string;
  breedte: number;
  hoogte: number;
  sizes: string;
  y?: MotionValue<string>;
  /* zonder y: hoe ver de opname nu omlaag staat (0 = bovenkant) en hoe lang de rit duurt */
  scrolt?: { reis: number; duur: number };
}) {
  if (!y && scrolt) {
    return (
      <div
        className="will-change-transform"
        style={{
          transform: `translateY(-${scrolt.reis}%)`,
          transition: `transform ${scrolt.duur}s cubic-bezier(0.45, 0.05, 0.35, 1)`,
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
  return (
    <motion.div style={y ? { y } : undefined} className="will-change-transform">
      <Image
        src={src}
        alt={alt}
        width={breedte}
        height={hoogte}
        sizes={sizes}
        loading="lazy"
        className="block h-auto w-full"
      />
    </motion.div>
  );
}

/* ── het logo op zijn plaat ────────────────────────────────── */

function LogoPlaat({ p }: { p: ShowcaseProject }) {
  const licht = p.logo.plaat === "licht";
  return (
    <span
      className={`flex h-[4.5rem] w-[8.75rem] shrink-0 items-center justify-center chamf-sm border p-3 transition-transform duration-300 ease-[var(--ease-brand)] group-hover/blok:-translate-y-0.5 ${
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

function PijlUit() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/* ── één klant in de lijst ─────────────────────────────────── */

function ProjectBlok({ p, actief, reduce }: { p: ShowcaseProject; actief: boolean; reduce: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  /* Onder lg heeft elk blok zijn eigen toestellen; de site scrolt mee
     terwijl het blok door beeld gaat. */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yLaptop = useTransform(scrollYProgress, [0.4, 0.78], ["0%", `-${reisLaptop(p)}%`]);
  const yTelefoon = useTransform(scrollYProgress, [0.4, 0.78], ["0%", `-${REIS_TELEFOON}%`]);

  return (
    <li
      ref={ref}
      className="group/blok relative border-t border-ink/10 py-10 last:border-b lg:flex lg:h-[max(46vh,23.5rem)] lg:flex-col lg:py-0 lg:pl-8 lg:pt-9"
    >
      {/* de balk van de actieve klant */}
      <span
        aria-hidden
        className={`absolute -top-px left-0 hidden h-[calc(100%+1px)] w-[3px] origin-top bg-blue transition-transform duration-500 ease-[var(--ease-brand)] lg:block ${
          actief ? "scale-y-100" : "scale-y-0"
        }`}
      />

      {/* eigen toestellen: de basis, zichtbaar onder lg en zonder script */}
      <div className="showcase-eigen relative mb-9 pb-[7%] pr-[5%] lg:hidden">
        <Laptop domein={p.domein}>
          <Opname
            src={`/images/showcase/${p.id}/desktop.jpg`}
            alt={altLaptop(p)}
            breedte={1440}
            hoogte={p.desktopHoogte}
            sizes="(min-width: 640px) 560px, 88vw"
            y={reduce ? undefined : yLaptop}
          />
        </Laptop>
        <Telefoon className="absolute bottom-0 right-0 w-[24%]">
          <Opname
            src={`/images/showcase/${p.id}/mobiel.jpg`}
            alt={altTelefoon(p)}
            breedte={MOBIEL.breedte}
            hoogte={MOBIEL.hoogte}
            sizes="(min-width: 640px) 150px, 24vw"
            y={reduce ? undefined : yTelefoon}
          />
        </Telefoon>
      </div>

      <div className="flex items-center gap-4">
        <LogoPlaat p={p} />
        <p className="font-mono text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.1em] text-g700">
          {p.meta.map((m, i) => (
            <span key={m} className="block">
              {i === 0 ? <span className="text-blue">{m}</span> : m}
            </span>
          ))}
        </p>
      </div>

      <h3 className="mt-5 font-display text-[1.65rem] font-extrabold uppercase leading-[1.05] tracking-tight text-ink sm:text-[1.9rem]">
        {p.klant}
      </h3>
      <p className="mt-3 max-w-[26rem] text-[1.02rem] leading-relaxed text-g700">{p.regel}</p>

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
    </li>
  );
}

/* ── het toneel: één laptop, één telefoon, een laag per zaak ──────── */

type Staat = "actief" | "vorige" | "uit";

/* Hoe lang de site erover doet om naar beneden te scrollen: een vijfde
   seconde per procent reis, zodat je kunt lezen wat er langskomt, en
   nooit korter dan zeven seconden, zodat een korte site niet wegschiet. */
function ritDuur(reis: number) {
  return Math.max(7, reis * 0.2);
}

function Laag({
  p,
  staat,
  voortgang,
  index,
  toestel,
  reduce,
  muisErop,
  meeScrollen,
}: {
  p: ShowcaseProject;
  staat: Staat;
  voortgang: MotionValue<number>;
  index: number;
  toestel: "laptop" | "telefoon";
  reduce: boolean;
  muisErop: boolean;
  meeScrollen: boolean;
}) {
  const lokaal = useTransform(voortgang, [index / N, (index + 1) / N], [0, 1], { clamp: true });
  const reis = toestel === "laptop" ? reisLaptop(p) : REIS_TELEFOON;
  const y = useTransform(lokaal, [0.04, 0.96], ["0%", `-${reis}%`]);
  /* ook de vorige laag loopt door, anders schuift hij tijdens de
     overgang zichtbaar terug onder de nieuwe */
  const omlaag = staat !== "uit" && muisErop && !reduce;
  /* De actieve laag komt boven de vorige op; de vorige blijft volledig
     staan tot de overgang klaar is, zodat er nooit wit doorschemert. De
     telefoon volgt een fractie later, alsof het tweede scherm reageert. */
  const laat = toestel === "telefoon" ? 0.09 : 0;
  const overgang =
    staat === "actief"
      ? reduce
        ? `opacity 0.25s linear ${laat}s`
        : `opacity 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) ${laat}s, transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${laat}s`
      : staat === "vorige"
        ? "none"
        : "opacity 0s linear 0.9s, visibility 0s linear 0.9s";
  return (
    <div
      aria-hidden={staat === "actief" ? undefined : true}
      className={`absolute inset-0 ${
        staat === "actief" ? "z-[3]" : staat === "vorige" ? "z-[2]" : "invisible z-[1]"
      }`}
      style={{
        opacity: staat === "uit" ? 0 : 1,
        transform: staat === "uit" && !reduce ? "scale(1.035)" : "none",
        transformOrigin: "50% 0%",
        transition: overgang,
      }}
    >
      {toestel === "laptop" ? (
        <Opname
          src={`/images/showcase/${p.id}/desktop.jpg`}
          alt={altLaptop(p)}
          breedte={1440}
          hoogte={p.desktopHoogte}
          sizes="(min-width: 1440px) 760px, 56vw"
          y={meeScrollen && !reduce ? y : undefined}
          scrolt={{ reis: omlaag ? reis : 0, duur: omlaag ? ritDuur(reis) : 1.2 }}
        />
      ) : (
        <Opname
          src={`/images/showcase/${p.id}/mobiel.jpg`}
          alt={altTelefoon(p)}
          breedte={MOBIEL.breedte}
          hoogte={MOBIEL.hoogte}
          sizes="170px"
          y={meeScrollen && !reduce ? y : undefined}
          scrolt={{ reis: omlaag ? reis : 0, duur: omlaag ? ritDuur(reisLaptop(p)) : 1.2 }}
        />
      )}
    </div>
  );
}

function Toneel({
  actief,
  vorige,
  gezien,
  voortgang,
  reduce,
  meeScrollen,
}: {
  actief: number;
  vorige: number;
  gezien: ReadonlySet<number>;
  voortgang: MotionValue<number>;
  reduce: boolean;
  meeScrollen: boolean;
}) {
  const [muisErop, setMuisErop] = useState(false);
  /* kantelt een paar graden mee met de cursor en met het scrollen */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.6 });
  const rotateY = useTransform([voortgang, sx], ([v, x]: number[]) => 15 - v * 7 + x * 3.5);
  const rotateX = useTransform(sy, (v) => 3.5 - v * 2.5);
  const naamX = useTransform(voortgang, (v) => `${4 - ((v * N) % 1) * 16}%`);
  const telefoonY = useTransform(voortgang, (v) => `${6 - ((v * N) % 1) * 12}px`);

  const lagen = showcase.map((p, i) => ({
    p,
    i,
    staat: (i === actief ? "actief" : i === vorige ? "vorige" : "uit") as Staat,
  }));
  const zichtbaar = lagen.filter(({ i }) => gezien.has(i));
  const nu = showcase[actief];

  return (
    <div
      className="showcase-toneel relative hidden lg:block"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setMuisErop(true);
      }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
        setMuisErop(false);
      }}
    >
      {/* de naam van de klant, groot en omlijnd, als achterwand */}
      <div aria-hidden className="pointer-events-none relative h-[clamp(5.5rem,9.2vw,8.75rem)] select-none">
        {lagen.map(({ p, i }) => (
          <motion.span
            key={p.id}
            style={reduce ? undefined : { x: naamX }}
            className={`text-stroke absolute bottom-[-0.16em] left-0 whitespace-nowrap font-display text-[clamp(5.5rem,10.4vw,10rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.02em] transition-opacity duration-500 ease-[var(--ease-brand)] ${
              i === actief ? "opacity-100" : "opacity-0"
            }`}
          >
            {p.kort}
          </motion.span>
        ))}
      </div>

      <div className="[perspective:1900px]">
        <motion.div
          style={reduce ? { rotateY: 11, rotateX: 3 } : { rotateY, rotateX }}
          className="relative w-[112%] origin-[30%_60%] [transform-style:preserve-3d] xl:w-[124%]"
        >
          <Laptop domein={nu.domein} className="mx-[6%]">
            {zichtbaar.map(({ p, i, staat }) => (
              <Laag
                key={p.id}
                p={p}
                index={i}
                staat={staat}
                voortgang={voortgang}
                toestel="laptop"
                reduce={reduce}
                muisErop={muisErop}
                meeScrollen={meeScrollen}
              />
            ))}
          </Laptop>

          <motion.div
            style={reduce ? { z: 80 } : { y: telefoonY, z: 80 }}
            className="absolute bottom-[-9%] left-[-4%] w-[20.5%]"
          >
            <Telefoon>
              {zichtbaar.map(({ p, i, staat }) => (
                <Laag
                  key={p.id}
                  p={p}
                  index={i}
                  staat={staat}
                  voortgang={voortgang}
                  toestel="telefoon"
                  reduce={reduce}
                  muisErop={muisErop}
                  meeScrollen={meeScrollen}
                />
              ))}
            </Telefoon>
          </motion.div>
        </motion.div>
      </div>

      {/* uitleg voor wie een muis heeft; bij meescrollen of minder beweging niet nodig */}
      {!meeScrollen && !reduce && (
        <p
          aria-hidden
          className={`mt-[clamp(3.5rem,6vw,5rem)] pl-[16%] font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors duration-300 [@media(hover:none)]:hidden ${
            muisErop ? "text-blue" : "text-g500"
          }`}
        >
          {showcaseKop.hint}
        </p>
      )}
    </div>
  );
}

/* ── de sectie ─────────────────────────────────────────────── */

export function ProjectenShowcase() {
  const reduce = useMinderBeweging();
  /* TIJDELIJK, om te vergelijken: ?scroll=mee zet het oude gedrag terug
     (site scrolt mee met de pagina). Weg zodra Luca gekozen heeft. */
  const [meeScrollen, setMeeScrollen] = useState(false);
  useEffect(() => {
    setMeeScrollen(new URLSearchParams(window.location.search).get("scroll") === "mee");
  }, []);
  const lijst = useRef<HTMLOListElement>(null);
  const [actief, setActief] = useState(0);
  const [vorige, setVorige] = useState(0);
  /* Het toneel laadt alleen wat je gezien hebt plus de buren, niet alle
     zestien opnamen tegelijk. */
  const [gezien, setGezien] = useState<ReadonlySet<number>>(() => new Set([0, 1]));

  /* Actief is de klant wiens blok de middenlijn van het scherm kruist. */
  const { scrollYProgress } = useScroll({ target: lijst, offset: ["start 0.5", "end 0.5"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    if (i === actief) return;
    setVorige(actief);
    setActief(i);
    setGezien((oud) => {
      const nieuw = new Set(oud);
      for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < N) nieuw.add(k);
      return nieuw;
    });
  });

  return (
    <section
      id="werk"
      aria-labelledby="werk-kop"
      className="on-light relative scroll-mt-24 [overflow-x:clip] pb-20 pt-20 md:pb-28 md:pt-28"
    >
      {/* zonder script: het toneel uit, de toestellen per blok aan, vaste
          blokhoogte los, en de reveal-beginstand van kop en intro ongedaan */}
      <noscript>
        <style>{`.showcase-toneel{display:none!important}.showcase-eigen{display:block!important;max-width:34rem}#werk li{height:auto!important;padding-bottom:2.5rem}#werk [style]{opacity:1!important;transform:none!important}`}</style>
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
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-14 lg:mt-16 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
          <div>
            <ol ref={lijst} className="m-0 list-none p-0">
              {showcase.map((p, i) => (
                <ProjectBlok key={p.id} p={p} actief={i === actief} reduce={reduce} />
              ))}
            </ol>

            {/* slot: van kijken naar aanvragen */}
            <div className="mt-10 lg:pl-8">
              <p className="font-display text-2xl font-extrabold leading-tight tracking-tight text-ink">
                {showcaseKop.slot.kop}
              </p>
              <p className="mt-3 max-w-[26rem] text-[1.02rem] leading-relaxed text-g700">{showcaseKop.slot.tekst}</p>
              <Button href={cta.primaryHome.href} variant="primary" className="group mt-6">
                {cta.primaryHome.label}
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="lg:sticky lg:top-[max(6.5rem,calc(50vh-19rem))]">
              <Toneel actief={actief} vorige={vorige} gezien={gezien} voortgang={scrollYProgress} reduce={reduce} meeScrollen={meeScrollen} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
