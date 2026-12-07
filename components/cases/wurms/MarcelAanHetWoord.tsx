import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { reviews } from "@/lib/site";
import { IMG, marcel } from "@/lib/cases/wurms";
import { CREME, NACHT, NACHT_DIEP, OUDROZE, STERLICHT, fonkelPad, vlinderPad } from "./vormen";

/* ============================================================
   Marcel aan het woord: zijn Google-review van 4 december, de dag
   van de livegang. De tekst komt letterlijk uit lib/site.ts (dezelfde
   bron als de reviewsecties elders); staat hij daar niet (meer), dan
   valt het blok stil weg. Geen portret: daar is nog geen toestemming
   voor vastgelegd, dus het logo staat bij de naam.
   ============================================================ */

/* een paar vaste sterren in de nachtgrond, geen toeval: elke render gelijk */
const STERREN = [
  [6, 14, 1.4], [14, 72, 1], [23, 38, 1.8], [31, 88, 1.1], [42, 9, 1.2],
  [55, 64, 1], [63, 22, 1.5], [71, 84, 1.2], [82, 44, 1], [91, 12, 1.6], [95, 70, 1.1],
] as const;

/* De videotestimonial komt nog (Luca 7 dec: "mag staan als komt binnenkort").
   Eerlijk leeg: geen nepspeler, geen poster met een gezicht, niets in het schema. */
function VideoKomt() {
  return (
    <div
      className="relative mt-10 aspect-video max-w-md overflow-hidden chamf chamf-lg border"
      style={{ background: NACHT_DIEP, borderColor: "rgba(243,227,211,0.14)" }}
    >
      <svg viewBox="-70 -60 140 120" className="absolute -right-4 bottom-2 h-[62%] w-auto opacity-25" aria-hidden>
        <path d={vlinderPad()} fill="none" stroke={OUDROZE} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="relative flex h-full flex-col justify-center p-6 sm:p-8">
        <span
          className="grid h-12 w-12 place-items-center chamf chamf-sm border"
          style={{ borderColor: "rgba(243,227,211,0.3)", color: "rgba(243,227,211,0.6)" }}
          aria-hidden
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7Z" />
          </svg>
        </span>
        <p className="mt-4 text-[0.66rem] font-bold uppercase tracking-[0.14em]" style={{ color: OUDROZE }}>
          Video · komt binnenkort
        </p>
        <p className="mt-2 max-w-xs font-display text-lg font-extrabold leading-tight" style={{ color: STERLICHT }}>
          Het traject, in hun eigen woorden.
        </p>
      </div>
    </div>
  );
}

export function MarcelAanHetWoord() {
  const r = reviews.items.find((x) => x.name === marcel.review.naam);
  if (!r) return null;
  return (
    <section
      id="marcel"
      className="relative scroll-mt-28 overflow-hidden py-20 md:py-28"
      style={{ background: `linear-gradient(180deg, ${NACHT_DIEP} 0%, ${NACHT} 100%)` }}
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {STERREN.map(([x, y, s], i) => (
          <circle key={i} cx={x} cy={y} r={s * 0.12} fill={STERLICHT} opacity={0.55} />
        ))}
      </svg>
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Marcel aan het woord</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              className="mt-5 text-3xl leading-[1.08] text-paper sm:text-4xl lg:text-[2.6rem]"
              lines={[
                { text: "“Alsof we zelf" },
                { text: "aan het woord zijn.”", className: "text-[#CB96A0]" },
              ]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-lg leading-relaxed" style={{ color: "#E4D8D1" }}>
                Dat schreef Marcel over de teksten, op {marcel.review.datum}, de dag dat de site live ging. Zijn hele
                review staat erbij, woord voor woord zoals hij op Google staat. Een video volgt binnenkort.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <VideoKomt />
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <figure className="relative chamf chamf-lg p-7 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.9)] md:p-9" style={{ background: CREME }}>
              {/* de vlinder uit hun logo-wereld, opnieuw getekend, in de hoek */}
              <svg viewBox="-70 -60 140 120" className="absolute -top-7 right-8 h-14 w-auto" aria-hidden>
                <path d={vlinderPad()} fill="none" stroke={OUDROZE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex items-center gap-3">
                <svg width="22" height="22" viewBox="0 0 24 24" role="img" aria-label="Google">
                  <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z" />
                  <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
                  <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8z" />
                  <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
                </svg>
                <span className="flex gap-0.5 text-[#FBBC05]" role="img" aria-label={`${r.stars} van 5 sterren`}>
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M12 2l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.2l1.2-6.6L2.5 9l6.6-.9L12 2z" />
                    </svg>
                  ))}
                </span>
              </div>
              <blockquote className="mt-5 whitespace-pre-line text-[1.05rem] leading-relaxed" style={{ color: NACHT }}>
                {r.text}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4 border-t pt-5" style={{ borderColor: "rgba(62,47,40,0.12)" }}>
                <span className="grid h-12 w-16 shrink-0 place-items-center chamf chamf-sm bg-white">
                  <Image src={`${IMG}/logo-kleur.png`} alt="" width={56} height={37} className="h-auto w-[52px]" />
                </span>
                <span>
                  <span className="block text-sm font-semibold" style={{ color: NACHT }}>{r.name}</span>
                  <span className="block text-xs" style={{ color: "#7A675B" }}>
                    {r.role} · Google-review, {marcel.review.datum}
                  </span>
                </span>
                <svg viewBox="-12 -12 24 24" className="ml-auto h-4 w-4 shrink-0" aria-hidden>
                  <path d={fonkelPad(11)} fill={OUDROZE} />
                </svg>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
