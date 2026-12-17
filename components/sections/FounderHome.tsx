import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HoofdKnop } from "@/components/sections/home/HoofdKnop";
import { site, founder, founderZekerheden } from "@/lib/site";

/* BL-10 · ACHTER BRANDLIFT · homepage (ronde 2, 17 dec 2026).

   Luca: "Deze sectie is rommelig. Maak hem prachtig." De oude versie had
   tien losse onderdelen in één donker blok. Deze heeft er vier, in één
   leeslijn van boven naar beneden:

     1  het beeld     één brede foto van Luca aan het werk, met de kop
                      erop. De kop zegt "die je site zelf bouwt", de foto
                      laat dat zien. Luca kijkt naar links, naar de kop.
     2  het verhaal   links, breed. De slotzin staat groter: dat is de
                      belofte waar het verhaal op uitkomt.
     3  de kantlijn   rechts, smal: de drie zekerheden, als notities bij
                      het verhaal en niet als tegels.
     4  het slot      Bomenbuurt en Den Haag, met de Haagse case in
                      dezelfde alinea, en daarnaast de knop.

   Vervallen ten opzichte van de vorige versie: de vrijstaande portretfoto
   met gloed, de tweede foto met citaat en handtekening, het naamkaartje
   en het kaartje "Gevestigd in Den Haag". Naam en functie staan nu als
   onderschrift onder de foto.

   Deze component is alleen voor de homepage. Founder.tsx blijft
   zoals hij was voor /diensten/website-laten-maken. */

const ZONDER_SCRIPT = `#over [style]{opacity:1!important;transform:none!important}`;

export function FounderHome() {
  const [alinea1, alinea2, slotzin] = founder.body;

  return (
    <section id="over" className="on-light relative py-20 md:py-28">
      <noscript>
        <style>{ZONDER_SCRIPT}</style>
      </noscript>

      {/* breder dan de container: het beeld krijgt de ruimte */}
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-7">
        {/* ── 1 · het beeld, met de kop erop ── */}
        <div className="relative overflow-hidden chamf chamf-lg bg-s0">
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[2.2/1]">
            <Image
              src="/images/hero-luca.jpg"
              alt={`${site.founder}, oprichter van Brandlift, aan het werk op kantoor in Den Haag`}
              fill
              sizes="(min-width: 1320px) 1264px, (min-width: 640px) 100vw, 170vw"
              className="object-cover object-[64%_28%] lg:object-[50%_24%]"
            />
            {/* links is de wand donker; dit maakt hem egaal genoeg voor de kop */}
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-gradient-to-r from-s0/90 via-s0/55 via-40% to-transparent to-65% lg:block"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-s0 via-s0/85 via-48% to-transparent lg:hidden"
            />
          </div>

          {/* onder lg staat de kop onder in het beeld, vanaf lg links in de wand */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:inset-y-0 lg:left-0 lg:right-auto lg:flex lg:w-[58%] lg:flex-col lg:justify-center lg:p-14 xl:pl-[4.5rem]">
            <Eyebrow className="!text-blue-text">{founder.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[1.85rem] font-extrabold leading-[1.05] tracking-tight text-paper sm:text-4xl lg:mt-5 lg:text-[2.3rem] xl:text-[3.1rem]">
              <span className="block sm:whitespace-nowrap">Geen anoniem bureau.</span>
              <span className="block text-g300 sm:whitespace-nowrap">Gewoon Luca, die je</span>
              <span className="block text-g300 sm:whitespace-nowrap">site zelf bouwt.</span>
            </h2>
          </div>
        </div>

        {/* onderschrift onder de foto: op de foto haalde het geen AA-contrast */}
        <p className="mt-3 px-1 text-right font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-g700 sm:px-2">
          {site.founder}, oprichter
        </p>

        {/* ── 2 en 3 · het verhaal, met de zekerheden in de kantlijn ── */}
        <div className="mt-9 grid gap-x-24 gap-y-12 px-1 sm:px-2 md:mt-11 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:px-14 xl:px-[4.5rem]">
          <Reveal>
            <div className="max-w-[40rem]">
              <p className="text-[1.08rem] leading-[1.75] text-g800">{alinea1}</p>
              <p className="mt-5 text-[1.08rem] leading-[1.75] text-g800">{alinea2}</p>
              <p className="mt-8 max-w-[34rem] font-display text-[1.45rem] font-bold leading-[1.22] tracking-tight text-ink [text-wrap:balance] sm:text-[1.7rem]">
                {slotzin}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul>
              {founderZekerheden.map((z) => (
                <li key={z.titel} className="border-t border-ink/15 py-5 last:pb-0">
                  <p className="font-display text-[1.15rem] font-extrabold leading-snug tracking-tight text-ink">
                    {z.titel}
                  </p>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-g700">{z.tekst}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── 4 · het slot: Bomenbuurt, de Haagse case en de knop ── */}
        <div className="mx-1 mt-12 grid gap-x-24 gap-y-9 border-t border-ink/15 pt-10 sm:mx-2 md:mt-16 md:pt-12 lg:mx-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start xl:mx-[4.5rem]">
          <Reveal>
            {/* Bomenbuurt: verhuisd van de vervallen stadspagina (SEO ronde 2) */}
            <div className="max-w-[40rem]">
              <h3 className="font-display text-[1.45rem] font-extrabold leading-[1.15] tracking-tight text-ink [text-wrap:balance] sm:text-[1.7rem]">
                {founder.lokaal.kop}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-g700">
                {founder.lokaal.tekst} Zo bouwden we onder meer de nieuwe site voor{" "}
                <Link
                  href="/cases/hovenier-eykelenboom"
                  className="whitespace-nowrap font-semibold text-blue underline decoration-blue/30 underline-offset-4 transition-colors hover:decoration-blue"
                >
                  Hovenier Eykelenboom
                </Link>{" "}
                in Den Haag.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <HoofdKnop tone="light" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
