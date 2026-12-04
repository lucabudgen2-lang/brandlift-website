"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { heel } from "@/components/templates/delen/heel";

/* ============================================================
   LIFTSCHACHT · de hubsectie van Brandlift (SEO ronde 2).

   Een hub linkt omlaag naar zijn kinderen. Bij een bureau dat
   Brandlift heet, en waarvan het logo een open schacht met een
   blauw dak is, ga je met de lift omlaag: links staat de schacht,
   elke dienst is een verdieping, en de blauwe cabine rijdt met het
   scrollen mee en licht het lampje aan van de verdieping waar hij
   langs komt. Op het display in de cabine staat het woord van die
   verdieping.

   Het Core 30-contract blijft heel: per verdieping een eigen kop
   (H2 op een categoriehub, H3 op de homepage), 50 tot 100 woorden
   lopende tekst en hooguit één redactionele link omlaag. Alles
   staat er zonder JavaScript; het script zet alleen het lampje en
   het display. Geen nummers: een verdieping heet naar zijn dienst.
   ============================================================ */

export type Verdieping = {
  id: string;
  /** Kort woord voor het display in de cabine. Komt uit de eigen titel. */
  bordje: string;
  titel: string;
  /** Lopende tekst vóór de link (of de hele tekst als er geen link is). */
  voor: string;
  /** Hooguit één redactionele link omlaag naar het eigen kind. */
  link?: { anker: string; href: string };
  na?: string;
};

type Toon = "licht" | "donker";

const TOON = {
  licht: {
    sectie: "on-light",
    wand: "border-ink/15",
    rail: "bg-ink/[0.07]",
    vloer: "border-ink/15",
    lampUit: "border-ink/30 bg-paper",
    titel: "text-ink",
    tekst: "text-g700",
    intro: "text-g700",
    link: "text-blue decoration-blue/30 hover:decoration-blue",
    dak: "bg-ink",
    tweede: "text-g600",
  },
  donker: {
    sectie: "bg-s0",
    wand: "border-white/15",
    rail: "bg-white/[0.07]",
    vloer: "border-white/15",
    lampUit: "border-white/30 bg-s0",
    titel: "text-paper",
    tekst: "text-g300",
    intro: "text-g300",
    link: "text-blue-text decoration-blue-text/40 hover:decoration-blue-text",
    dak: "bg-paper",
    tweede: "text-g500",
  },
} as const;

export function LiftSchacht({
  id,
  toon = "licht",
  eyebrow,
  kop,
  intro,
  niveau = "h3",
  verdiepingen,
}: {
  id?: string;
  toon?: Toon;
  eyebrow?: string;
  /** De H2 boven de schacht. Weglaten als de verdiepingen zelf H2's zijn. */
  kop?: readonly string[];
  intro?: string;
  /** Kopniveau van een verdieping. */
  niveau?: "h2" | "h3";
  verdiepingen: readonly Verdieping[];
}) {
  const t = TOON[toon];
  const [actief, setActief] = useState(0);
  const vloeren = useRef<(HTMLElement | null)[]>([]);

  /* De verdieping die de lijn op cabinehoogte kruist, is de actieve. */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = vloeren.current.indexOf(e.target as HTMLElement);
            if (i >= 0) setActief(i);
          }
        }
      },
      { rootMargin: "-46% 0px -54% 0px", threshold: 0 },
    );
    vloeren.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} className={`${t.sectie} relative py-20 md:py-28`}>
      <Container>
        {(eyebrow || kop || intro) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <Reveal>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            )}
            {kop && <Kop regels={kop} as="h2" className={`mt-5 ${t.titel}`} tweedeRegel={t.tweede} />}
            {intro && (
              <Reveal delay={0.1}>
                <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${t.intro}`}>{heel(intro)}</p>
              </Reveal>
            )}
          </div>
        )}

        <div
          className={`grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-8 lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:gap-x-14 ${
            eyebrow || kop || intro ? "mt-12 md:mt-16" : ""
          }`}
        >
          {/* ── de schacht ── */}
          <div aria-hidden className="relative" style={{ gridRow: `1 / span ${verdiepingen.length}` }}>
            {/* dak: het blauwe vlak uit het logo */}
            <div className={`relative h-2 ${t.dak}`}>
              <span
                className="absolute left-1/2 top-full h-3 w-6 -translate-x-1/2 bg-blue lg:h-4 lg:w-9"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              />
            </div>
            {/* wanden en geleiderails */}
            <div className={`absolute inset-x-0 bottom-0 top-2 border-x ${t.wand}`}>
              <span className={`absolute inset-y-0 left-[22%] w-px ${t.rail}`} />
              <span className={`absolute inset-y-0 right-[22%] w-px ${t.rail}`} />
            </div>
            {/* put */}
            <div className={`absolute inset-x-0 bottom-0 h-2 ${t.dak}`} />

            {/* de cabine: blijft op ooghoogte hangen terwijl de verdiepingen langskomen */}
            <div className="sticky top-[38vh] z-10 px-1.5 pb-6 pt-8 sm:px-2.5 lg:px-4">
              <div className="relative flex h-[4.25rem] flex-col items-center justify-center gap-1.5 bg-blue text-white shadow-[0_18px_40px_-14px_rgba(1,48,253,0.75)] lg:h-[6.5rem]">
                {/* deurnaad */}
                <span className="absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-white/25 lg:inset-y-3" />
                <span className="relative hidden max-w-full bg-blue px-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] lg:block">
                  {verdiepingen[actief]?.bordje}
                </span>
                <svg className="relative bg-blue" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>

          {/* ── de verdiepingen ── */}
          {verdiepingen.map((v, i) => {
            const aan = i === actief;
            return (
              <article
                key={v.id}
                id={v.id}
                ref={(el) => {
                  vloeren.current[i] = el;
                }}
                style={{ gridRow: i + 1 }}
                className={`relative col-start-2 scroll-mt-32 border-t py-9 md:py-12 ${t.vloer} ${i === verdiepingen.length - 1 ? "border-b" : ""}`}
              >
                {/* drempel: de vloer loopt door tot aan de schachtwand, met het lampje erop */}
                <span aria-hidden className={`absolute -top-px right-full w-5 border-t sm:w-8 lg:w-14 ${t.vloer}`} />
                <span
                  aria-hidden
                  className={`absolute -top-[5px] right-full mr-1.5 h-[9px] w-[9px] border transition-colors duration-300 sm:mr-3 lg:mr-6 ${
                    aan ? "border-blue bg-blue shadow-[0_0_14px_rgba(1,48,253,0.9)]" : t.lampUit
                  }`}
                />

                <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
                  <Kop regels={[v.titel]} as={niveau} maat="h2klein" className={t.titel} />
                  <p className={`max-w-2xl text-[1.05rem] leading-relaxed ${t.tekst}`}>
                    {heel(v.voor)}
                    {v.link && (
                      <Link href={v.link.href} className={`font-semibold underline underline-offset-4 transition-colors ${t.link}`}>
                        {v.link.anker}
                      </Link>
                    )}
                    {v.na}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
