"use client";

import { useId, useState, type ReactNode } from "react";

/* "Toon meer reviews" op de homepage. De overige reviews worden pas na de
   klik in de pagina gezet, net als in de oude Reviews-sectie: zo groeit de
   tekst van de homepage niet met vijftien reviews (seo-ronde-2
   ARCHITECTUUR, lengte blijft; review homepage-herbouw 11 dec, MOET 2). */
export function MeerReviews({ meer, minder, children }: { meer: string; minder: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="mt-12 md:mt-14">
      <div className="flex items-center gap-5">
        <span aria-hidden className="h-px flex-1 bg-white/12" />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="group inline-flex shrink-0 items-center gap-2.5 chamf-sm border border-white/15 bg-s1 px-5 py-3 text-sm font-semibold text-paper transition-colors duration-150 hover:border-blue hover:bg-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        >
          {open ? minder : meer}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <span aria-hidden className="h-px flex-1 bg-white/12" />
      </div>
      <div id={id}>{open ? children : null}</div>
    </div>
  );
}
