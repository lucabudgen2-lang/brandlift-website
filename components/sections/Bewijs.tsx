import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { bewijs, caseEykelenboom, reviews } from "@/lib/site";
import { MeerReviews } from "@/components/sections/home/MeerReviews";

/* ============================================================
   BEWIJS · homepage, direct onder de projectenrij.

   Eén blok voor de vraag "werkt het echt?": de Haagse case met het enige
   klantresultaat dat we noemen, de score op Google, één volledige review
   van een collega-vakman en twee letterlijke fragmenten. De rest van de
   reviews komt pas na een klik op "Toon meer reviews" in de pagina
   (MeerReviews), zoals in de oude Reviews-sectie: de homepage groeit niet.

   Vervangt op de homepage de lange Reviews-sectie en de casesgrid
   (homepage-audit-2026-12, besluit 2 en 3). Draagt de Haagse case voor
   de SEO: "Hovenier Eykelenboom", "Den Haag" en de link naar de case
   (seo-ronde-2 ARCHITECTUUR besluit 1, tabel "Wat verhuist").

   Regels:
   - Reviews zijn woordelijk. Een fragment wordt uit de reviewtekst
     geknipt (zie `knip`), niet overgetypt; weglatingen staan er als "…".
   - Geen resultaatzin als uitgelicht citaat. Het cijfer komt alleen uit
     caseEykelenboom.stat.
   - Geen nummering bij reviews.
   ============================================================ */

type Review = (typeof reviews.items)[number];

function vind(naam: string): Review {
  const r = reviews.items.find((x) => x.name === naam);
  if (!r) throw new Error(`Bewijs: review van "${naam}" staat niet in lib/site.ts`);
  return r;
}

/* Knipt een fragment letterlijk uit een review. Staat het begin of het
   eind er niet (meer) in, dan stopt de build: liever geen pagina dan een
   citaat dat niet klopt. */
function knip(naam: string, van: string, tot: string) {
  const r = vind(naam);
  const a = r.text.indexOf(van);
  const b = a < 0 ? -1 : r.text.indexOf(tot, a);
  if (a < 0 || b < 0) throw new Error(`Bewijs: fragment van "${naam}" staat niet letterlijk in de review`);
  const eind = b + tot.length;
  return { r, tekst: r.text.slice(a, eind), ervoor: a > 0, erna: eind < r.text.length };
}

function Sterren({ className = "" }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 text-[#FBBC05] ${className}`} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.2l1.2-6.6L2.5 9l6.6-.9L12 2z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleG({ maat = 20 }: { maat?: number }) {
  return (
    <svg width={maat} height={maat} viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
    </svg>
  );
}

/* Wie het zei: naam, bedrijf en dat het een Google-review is. */
function Afzender({ r, groot = false }: { r: Review; groot?: boolean }) {
  return (
    <figcaption className={groot ? "mt-7 border-t border-[var(--color-line)] pt-5" : "mt-5"}>
      <span className={`block font-semibold text-paper ${groot ? "text-base" : "text-[0.95rem]"}`}>{r.name}</span>
      <span className="mt-0.5 block text-sm leading-snug text-g400">
        {r.role ? `${r.role} · ` : ""}
        <span className="whitespace-nowrap">Google-review</span>
      </span>
    </figcaption>
  );
}

export function Bewijs() {
  const { from, to, label } = caseEykelenboom.stat;
  const score = reviews.rating.toFixed(1).replace(".", ",");
  const volledig = vind(bewijs.volledig);
  const fragmenten = bewijs.uitgelicht.map((u) => knip(u.naam, u.van, u.tot));
  /* Achter "Toon meer": alle andere reviews, volledig. Ook die waar een
     fragment uit komt, zodat de hele tekst erbij te lezen is. */
  const rest = reviews.items.filter((r) => r.name !== volledig.name);

  return (
    <section id="reviews" aria-labelledby="bewijs-kop" className="relative scroll-mt-24 overflow-hidden bg-s0 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />

      <Container className="relative">
        {/* ── 1 · de case | de volledige review ── */}
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>{bewijs.eyebrow}</Eyebrow>
            </Reveal>
            <div id="bewijs-kop">
              <Kop regels={bewijs.kop} as="h2" className="mt-5 text-paper" tweedeRegel="text-g300" />
            </div>

            {/* het cijfer: van 2 naar 24, uit caseEykelenboom.stat */}
            <Reveal delay={0.08}>
              <div className="mt-9 border-l-2 border-blue pl-6">
                <p className="flex items-end gap-4 font-display font-extrabold leading-[0.82] tracking-tight" aria-hidden>
                  <span className="text-stroke text-[4rem] text-transparent sm:text-[5rem]">{from}</span>
                  <span className="mb-[0.42em] block h-[3px] w-10 bg-blue sm:w-14" />
                  <span className="text-[5.5rem] text-paper sm:text-[7rem]">{to}</span>
                </p>
                <p aria-hidden className="mt-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-g400">
                  {bewijs.eenheid} · {label}
                </p>
                <p className="mt-3 text-lg font-semibold leading-snug text-paper">
                  {caseEykelenboom.client}, {caseEykelenboom.location}
                  <span className="sr-only">
                    : van {from} naar {to} {bewijs.eenheid}, {label}
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-g300">{caseEykelenboom.intro}</p>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-g300">
                {bewijs.link.voor}
                <Link
                  href={bewijs.link.href}
                  className="font-semibold text-blue-text underline decoration-blue-text/40 underline-offset-4 transition-colors hover:decoration-blue-text"
                >
                  {bewijs.link.anker}
                </Link>
                .
              </p>
            </Reveal>
          </div>

          {/* de volledige review van de klant uit de case */}
          <Reveal delay={0.1}>
            <figure className="relative chamf chamf-lg border border-[var(--color-line-strong)] bg-s1 p-7 sm:p-9 lg:p-10">
              <span aria-hidden className="absolute left-7 top-0 h-[3px] w-14 bg-blue sm:left-9 lg:left-10" />
              <div className="flex items-center justify-between gap-6">
                <Image
                  src="/logos/eykelenboom.png"
                  alt="Hovenier Eykelenboom"
                  width={150}
                  height={54}
                  className="logo-white h-9 w-auto opacity-90"
                />
                <span className="flex items-center gap-2.5">
                  <GoogleG />
                  <Sterren />
                </span>
              </div>
              <blockquote className="mt-7 whitespace-pre-line text-[1.06rem] leading-[1.7] text-g100 sm:text-[1.12rem]">
                {volledig.text}
              </blockquote>
              <Afzender r={volledig} groot />
            </figure>
          </Reveal>
        </div>

        {/* ── 2 · de score | twee fragmenten ── */}
        <div className="mt-16 grid gap-x-12 gap-y-10 border-t border-[var(--color-line-strong)] pt-12 md:mt-20 md:pt-14 lg:grid-cols-[0.8fr_1fr_1fr]">
          <Reveal>
            <div>
              <div className="flex items-end gap-4">
                <span className="font-display text-[4.2rem] font-extrabold leading-[0.85] tracking-tight text-paper">{score}</span>
                <span className="pb-1">
                  <span className="flex items-center gap-2.5">
                    <GoogleG maat={18} />
                    <Sterren />
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-g300">
                    {reviews.count} reviews op {reviews.source}
                  </span>
                </span>
              </div>
              <h3 className="mt-6 max-w-[17rem] font-display text-xl font-extrabold leading-snug tracking-tight text-paper">
                {bewijs.reviewsKop}
              </h3>
            </div>
          </Reveal>

          {fragmenten.map((f, i) => (
            <Reveal key={f.r.name} delay={0.06 + i * 0.06}>
              <figure className="border-l border-[var(--color-line-strong)] pl-6">
                <blockquote className="whitespace-pre-line text-[1.02rem] leading-relaxed text-g200">
                  {f.ervoor ? "… " : ""}
                  {f.tekst}
                  {f.erna ? " …" : ""}
                </blockquote>
                <Afzender r={f.r} />
              </figure>
            </Reveal>
          ))}
        </div>

        {/* ── 3 · de rest, pas na de klik in de pagina ── */}
        <MeerReviews meer={bewijs.meer} minder={bewijs.minder}>
          <div className="mt-10 gap-x-12 md:columns-2">
            {rest.map((r) => (
              <figure key={r.name} className="mb-9 break-inside-avoid border-t border-[var(--color-line)] pt-6">
                <Sterren />
                <blockquote className="mt-3 whitespace-pre-line text-[0.98rem] leading-relaxed text-g200">{r.text}</blockquote>
                <Afzender r={r} />
              </figure>
            ))}
          </div>
        </MeerReviews>
      </Container>
    </section>
  );
}
