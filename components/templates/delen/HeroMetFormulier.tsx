import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Byline } from "@/components/page/blocks";
import { reviews, reviewScore } from "@/lib/site";
import type { AanbodData, HeroData, Kruimel } from "@/lib/sjablonen/types";
import { Kop } from "./Kop";
import { AanbodKnoppen, FormulierPaneel } from "./Aanbod";
import { heel } from "./heel";

/* HERO MET FORMULIER · vast contract voor beide sjablonen: kruimelpad,
   H1, alinea, drie voordelen, reviewbadge, twee CTA's, byline en het
   formulier zichtbaar naast de tekst (op mobiel direct eronder).

   De hero is het eerste wat je ziet, dus hij wacht niet op JavaScript:
   de intro-beweging is de CSS-klasse .hero-op uit globals.css. */

function Ster() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.2l1.2-6.6L2.5 9l6.6-.9L12 2z" />
    </svg>
  );
}

export function HeroMetFormulier({
  hero,
  aanbod,
  kruimels,
  bijgewerkt,
  reviewsAnker = "#reviews",
}: {
  hero: HeroData;
  aanbod: AanbodData;
  kruimels: Kruimel[];
  bijgewerkt: string;
  reviewsAnker?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-s0 pt-10 pb-16 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src={hero.beeld?.src ?? "/images/hero-bg.jpg"}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: hero.beeld?.positie ?? "65% 35%" }}
        />
        <div className="absolute inset-0 bg-blue-deep/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-s0 via-s0/90 to-s0/55" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-s0 to-transparent" />
      </div>
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />

      <Container className="relative">
        <Breadcrumbs crumbs={kruimels} />

        <div className="mt-8 grid gap-12 lg:mt-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:gap-14">
          <div>
            <div className="hero-op">
              <Eyebrow>{heel(hero.eyebrow)}</Eyebrow>
            </div>
            <div className="hero-op" style={{ ["--d" as string]: "0.06s" }}>
              <Kop as="h1" regels={[hero.h1]} className="mt-5 text-paper" />
            </div>
            <p className="hero-op mt-6 max-w-xl text-lg leading-relaxed text-g200" style={{ ["--d" as string]: "0.12s" }}>
              {heel(hero.intro)}
            </p>

            {/* drie voordelen: één regel met haarlijnen, geen losse chips */}
            <ul
              className="hero-op mt-8 grid max-w-xl border-y border-[var(--color-line-strong)] sm:grid-cols-3"
              style={{ ["--d" as string]: "0.18s" }}
            >
              {hero.voordelen.map((v, i) => (
                <li
                  key={v}
                  className={`flex items-start gap-2.5 py-3.5 text-sm font-medium leading-snug text-g100 sm:py-4 sm:pr-4 ${
                    i > 0 ? "border-t border-[var(--color-line)] sm:border-l sm:border-t-0 sm:pl-4" : ""
                  }`}
                >
                  <span aria-hidden className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 bg-blue-text" />
                  {heel(v)}
                </li>
              ))}
            </ul>

            <div className="hero-op mt-8" style={{ ["--d" as string]: "0.24s" }}>
              <AanbodKnoppen aanbod={aanbod} />
            </div>

            <div className="hero-op mt-9 flex flex-col items-start gap-3" style={{ ["--d" as string]: "0.3s" }}>
              <a href={reviewsAnker} className="group inline-flex items-center gap-2.5 whitespace-nowrap text-sm text-g300 transition-colors hover:text-paper">
                <span className="flex gap-0.5 text-blue-text">
                  <Ster />
                  <Ster />
                  <Ster />
                  <Ster />
                  <Ster />
                </span>
                <span>
                  <span className="font-semibold text-paper">{reviewScore}</span> op Google · {reviews.count} reviews
                </span>
              </a>
              <Byline updated={bijgewerkt} />
            </div>
          </div>

          <div className="hero-op lg:-mt-2" style={{ ["--d" as string]: "0.14s" }}>
            <FormulierPaneel aanbod={aanbod} />
          </div>
        </div>
      </Container>
    </section>
  );
}
