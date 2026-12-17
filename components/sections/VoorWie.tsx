import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kop } from "@/components/templates/delen/Kop";
import { voorWie } from "@/lib/site";

/* BL-04 · VOOR WIE · "de snede" (ronde 2, 17 dec 2026).

   Luca vond de smalle band te saai. Het drieluik van daarvoor was 1.100
   pixels hoog en liet algemene foto's zien. Dit zit ertussenin: drie
   regels, elk met rechts een strook echt klantwerk. De drie stroken zijn
   samen één blok waar één lijn van 24 graden doorheen snijdt (de hoek van
   de schuine streep in de hero). Door die snede krijgt de bovenste regel
   de meeste tekstruimte, en daar staat de langste lijst vakken.

   Beeld, per groep een echte klant met zijn logo:
   - vakbedrijven: Hovenier Eykelenboom aan het werk (eigen foto uit de case);
   - premium: de site van RotorSwing, uitsnede uit de schermopname van de
     projectenrij (alleen het beeld, geen tekst);
   - overig: Giorgi & The Gents, still uit hun eigen video (uit de case).
   De audience-foto's staan hier niet meer: dat zijn algemene foto's.

   SEO (seo-ronde-2 besluit 6, ankerregister nr. 6): de H2, de drie H3's,
   de vakken en de drie links staan er letterlijk, in de HTML. De link
   naar /voor-wie/vakbedrijven is de hublink. Teksten uit lib/site.ts. */

/* De maten van de snede. --h is de hoogte van één strook, --k de tangens
   van 24 graden, --stap hoeveel de lijn per regel naar links loopt. */
const SNEDE_STIJL = `
.vw-blok{--h:9.375rem;--k:0.4452;--tussen:6px;--stap:calc((var(--h) + var(--tussen)) * var(--k))}
@media (min-width:640px){.vw-blok{--h:13.125rem}}
@media (min-width:1024px){.vw-blok{--h:11.75rem}}
.vw-strook{height:var(--h);clip-path:polygon(calc(var(--h) * var(--k)) 0,100% 0,100% 100%,0 100%)}
.vw-beeld{clip-path:polygon(calc(var(--h) * var(--k) + 6px) 0,100% 0,100% 100%,6px 100%)}
@media (min-width:1024px){
  .vw-regel{height:var(--h);margin-top:var(--tussen)}
  .vw-regel:first-child{margin-top:0}
  .vw-strook{width:calc(47% + var(--i) * var(--stap))}
}
`;

/* Zonder script: de reveal-beginstand ongedaan. */
const ZONDER_SCRIPT = `#voor-wie [style]{opacity:1!important;transform:none!important}`;

type Beeld = {
  alt: string;
  logo: { src: string; breedte: number; hoogte: number; plaat: "licht" | "donker" };
} & (
  | { soort: "foto"; src: string; positie: string }
  /* uitsnede uit een schermopname: de opname staat vergroot in de strook */
  | { soort: "uitsnede"; src: string; breedte: number; hoogte: number }
);

const BEELD: Record<string, Beeld> = {
  vak: {
    soort: "foto",
    src: "/images/cases/eykelenboom/foto/zagen-vlonderplank.jpg",
    positie: "object-[50%_30%]",
    alt: "Hovenier Eykelenboom tekent een plank af, in bedrijfskleding met het nieuwe logo",
    logo: { src: "/logos/eykelenboom.png", breedte: 2100, hoogte: 900, plaat: "licht" },
  },
  premium: {
    soort: "uitsnede",
    src: "/images/showcase/rotorswing/desktop.jpg",
    breedte: 1440,
    hoogte: 3000,
    alt: "Beeld uit de website die Brandlift bouwde voor RotorSwing Holland: een motorjacht van boven, op volle zee",
    logo: { src: "/logos/rotorswing.png", breedte: 509, hoogte: 294, plaat: "donker" },
  },
  overig: {
    soort: "foto",
    src: "/images/cases/giorgi/still-diamonds-25.jpg",
    positie: "object-[50%_30%]",
    alt: "Giorgi & The Gents spelen live, de band waarvoor Brandlift de website bouwde",
    logo: { src: "/logos/giorgi.png", breedte: 628, hoogte: 704, plaat: "donker" },
  },
};

/* "Hoveniers", "Schilders" wordt "Hoveniers, schilders": alleen de
   hoofdletter van een gewoon woord gaat eraf, een afkorting als B2B
   blijft staan. Een woord met een koppelteken ("renovatie- en bouwbedrijven",
   "B2B-dienstverleners") blijft op één regel: anders breekt de browser na het streepje en lijkt het een
   afgebroken woord. */
function Opsomming({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((w, i) => {
        const woord = i > 0 && /^[A-Z][a-zà-ÿ]/.test(w) ? w[0].toLowerCase() + w.slice(1) : w;
        return (
          <span key={w}>
            {i > 0 && ", "}
            {woord.includes("-") ? <span className="whitespace-nowrap">{woord}</span> : woord}
          </span>
        );
      })}
      .
    </>
  );
}

function Strook({ b, i }: { b: Beeld; i: number }) {
  const licht = b.logo.plaat === "licht";
  return (
    <div
      className="vw-strook relative w-full shrink-0 bg-blue lg:ml-auto"
      style={{ ["--i" as string]: i }}
    >
      <div className="vw-beeld absolute inset-0 overflow-hidden bg-s1">
        {b.soort === "foto" ? (
          <Image
            src={b.src}
            alt={b.alt}
            fill
            sizes="(min-width: 1024px) 720px, 100vw"
            className={`object-cover ${b.positie} transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover/regel:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover/regel:scale-100`}
          />
        ) : (
          /* De opname is twee keer zo breed als de strook en hangt zo dat
             alleen het jacht met zijn kielzog in beeld is (rechterhelft van
             de hero, vanaf 7,3% van de hoogte). */
          <div className="absolute right-0 top-0 w-[200%] -translate-y-[7.3%] transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover/regel:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover/regel:scale-100">
            <Image
              src={b.src}
              alt={b.alt}
              width={b.breedte}
              height={b.hoogte}
              sizes="(min-width: 1024px) 1440px, 200vw"
              className="block h-auto w-full"
            />
          </div>
        )}
      </div>
      {/* het logo van de klant in beeld */}
      <span
        className={`absolute bottom-3 right-3 flex ${b.logo.hoogte > b.logo.breedte ? "h-[5.4rem]" : "h-[3.1rem]"} w-[6rem] items-center justify-center chamf-sm border p-2 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)] ${
          licht ? "border-ink/10 bg-white" : "border-white/10 bg-s1"
        }`}
      >
        <Image
          src={b.logo.src}
          alt=""
          width={b.logo.breedte}
          height={b.logo.hoogte}
          sizes="96px"
          className="max-h-full w-auto max-w-full object-contain"
        />
      </span>
    </div>
  );
}

export function VoorWie() {
  return (
    <section id="voor-wie" className="on-light relative border-t border-ink/10 py-16 md:py-[4.5rem]">
      <style dangerouslySetInnerHTML={{ __html: SNEDE_STIJL }} />
      <noscript>
        <style>{ZONDER_SCRIPT}</style>
      </noscript>

      <Container>
        <Reveal>
          <Eyebrow>{voorWie.eyebrow}</Eyebrow>
        </Reveal>
        <Kop
          regels={["Voor bedrijven die al goed werk leveren,", "en online willen groeien."]}
          as="h2"
          maat="h2klein"
          className="mt-5 max-w-3xl text-ink"
          tweedeRegel="text-blue"
        />

        <ul className="vw-blok mt-9 lg:mt-10">
          {voorWie.panels.map((p, i) => (
            <li
              key={p.id}
              id={p.id}
              className="vw-regel group/regel flex scroll-mt-32 flex-col-reverse gap-x-10 gap-y-5 pb-10 last:pb-0 lg:flex-row lg:items-stretch lg:pb-0"
            >
              <div className="relative min-w-0 flex-1 border-ink/15 lg:border-t lg:pt-3.5">
                <span aria-hidden className="absolute -top-px left-0 hidden h-[3px] w-10 bg-blue lg:block" />
                <h3 className="font-display text-[1.4rem] font-extrabold leading-[1.12] tracking-tight text-ink">
                  {p.label}
                </h3>
                <p className="mt-2 max-w-[30rem] text-[0.97rem] leading-[1.6] text-g700">
                  <Opsomming items={p.items} />
                </p>
                <Link
                  href={p.href}
                  className="group mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 text-[0.95rem] font-semibold text-blue"
                >
                  <span className="border-b-2 border-blue/25 pb-0.5 transition-colors duration-150 group-hover:border-blue">
                    {p.linkLabel}
                  </span>
                  <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
              <Strook b={BEELD[p.id]} i={i} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
