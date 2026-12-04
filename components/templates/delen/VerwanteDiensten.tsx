import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { VerwantData } from "@/lib/sjablonen/types";
import { heel } from "./heel";

/* VERWANTE DIENSTEN · interne links als grote regels: de naam van de dienst
   is de link, één zin zegt waarom je daar verder leest. Geen kaarten. */
export function VerwanteDiensten({ verwant }: { verwant: VerwantData }) {
  return (
    <section className="relative bg-s1 py-16 md:py-24">
      <Container className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-14">
        <Reveal>
          <Eyebrow>{heel(verwant.eyebrow)}</Eyebrow>
          <h2 className="mt-4 max-w-xs font-display text-2xl font-extrabold leading-tight tracking-tight text-paper">{heel(verwant.kop)}</h2>
        </Reveal>
        <ul className="border-t border-[var(--color-line-strong)]">
          {verwant.items.map((item, i) => (
            <Reveal as="li" key={item.href} delay={i * 0.05}>
              <Link
                href={item.href}
                className="group relative grid gap-x-8 gap-y-1.5 border-b border-[var(--color-line-strong)] py-6 pr-10 transition-colors md:grid-cols-[1fr_1.1fr] md:items-baseline md:py-7"
              >
                <span aria-hidden className="absolute inset-y-0 left-0 w-0 bg-blue transition-[width] duration-300 ease-[var(--ease-brand)] group-hover:w-1" />
                <span className="font-display text-2xl font-extrabold leading-tight tracking-tight text-paper transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-4 md:text-[1.75rem]">
                  {heel(item.titel)}
                </span>
                <span className="text-base leading-relaxed text-g400 transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-4 md:group-hover:translate-x-0">
                  {heel(item.zin)}
                </span>
                <span aria-hidden className="absolute right-1 top-1/2 -translate-y-1/2 text-xl text-blue-text transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
