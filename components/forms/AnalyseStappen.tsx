"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { bijAanraking, verstuur } from "@/lib/formulierdienst";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { site } from "@/lib/site";
import type { FormulierAanbod } from "@/components/forms/GroeigesprekForm";

/* ============================================================
   AANVRAAG IN DRIE STAPPEN · de groei-analyse op de homepage.

   Onze standaard voor een aanvraagformulier (Luca 5 nov 2026, memory
   feedback-aanvraagformulier-stappen): een makkelijke eerste vraag, één
   keuzevraag als tegels waarbij een tik meteen doorgaat, en naam, e-mail
   en telefoon als laatste. "Liever bellen?" staat op elke stap. Geen
   keuzelijsten.

     1. welk bedrijf, welke website en welke plaats (plaats mag leeg)
     2. wat voor bedrijf het is (tegels, een tik gaat door)
     3. naam, e-mail en telefoon, plus "Nog iets kwijt?" (mag leeg)

   VERZENDEN gaat precies zoals components/forms/GroeigesprekForm.tsx het
   doet: dezelfde dienst (`verstuur("brandlift", …)`), dezelfde sleutels
   (naam, bedrijf, email, telefoon, focus, aanbod, website, bericht),
   hetzelfde lokveld `_gotcha` en hetzelfde Turnstile-vak. De keuze uit
   stap 2, de plaats en de toelichting hebben geen eigen sleutel: ze staan
   samen in `bericht`, het veld dat het oude formulier voor de vrije
   toelichting gebruikte. Aan de dienst
   zelf verandert niets.

   Het lokveld en het Turnstile-vak staan buiten de stappen, zodat ze bij
   het wisselen van stap blijven bestaan.

   Zonder JavaScript staat stap 1 er gewoon, met eronder een regel met
   telefoon en e-mail: versturen kan dan niet, net als bij het oude
   formulier.
   ============================================================ */

const schema = z.object({
  company: z.string().min(2, "Vul je bedrijfsnaam in"),
  website: z.string().optional(),
  plaats: z.string().optional(),
  branche: z.string().min(1, "Kies wat het beste past"),
  name: z.string().min(2, "Vul je naam in"),
  email: z.string().email("Vul een geldig e-mailadres in"),
  phone: z.string().min(6, "Vul een telefoonnummer in"),
  toelichting: z.string().optional(),
});

type Waarden = z.infer<typeof schema>;

/* Vakken uit lib/site.ts (voorWie, vakbedrijven), in het enkelvoud. */
const BRANCHES = [
  "Hovenier",
  "Schilder",
  "Aannemer of bouwbedrijf",
  "Installateur",
  "Dakdekker",
  "Ander bedrijf",
] as const;

const STAPPEN = 3;

const veld =
  "w-full chamf-sm border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-g500 transition-colors focus:border-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const etiket = "mb-1.5 block text-sm font-medium text-g700";
const fout = "mt-1 text-xs text-err";
const knop =
  "inline-flex items-center justify-center gap-2 chamf-sm bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-blue-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:opacity-60";

const a11y = (id: string, ongeldig: unknown) => ({
  "aria-invalid": ongeldig ? true : undefined,
  "aria-describedby": ongeldig ? `${id}-error` : undefined,
});

export function AnalyseStappen({ aanbod, idPrefix = "stap-" }: { aanbod: FormulierAanbod; idPrefix?: string }) {
  const id = (naam: string) => `${idPrefix}${naam}`;
  const [stap, setStap] = useState(1);
  const [verstuurd, setVerstuurd] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const kopRef = useRef<HTMLParagraphElement>(null);
  const eersteKeer = useRef(true);
  const bedanktRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Waarden>({ resolver: zodResolver(schema), defaultValues: { branche: "" } });

  const gekozen = watch("branche");

  /* Na een stapwissel gaat de focus naar de vraag van die stap: een
     schermlezer leest hem voor en het toetsenbord staat op de goede plek.
     Niet bij het laden, anders springt de pagina naar het formulier. */
  useEffect(() => {
    if (eersteKeer.current) {
      eersteKeer.current = false;
      return;
    }
    kopRef.current?.focus({ preventScroll: true });
  }, [stap]);

  /* Na versturen verdwijnt het formulier: zet de focus op de bedankmelding. */
  useEffect(() => {
    if (verstuurd) bedanktRef.current?.focus({ preventScroll: true });
  }, [verstuurd]);

  async function naarStap2() {
    if (await trigger(["company", "website", "plaats"])) setStap(2);
  }

  function kies(b: string) {
    setValue("branche", b, { shouldValidate: true });
    setStap(3);
  }

  async function onSubmit(w: Waarden) {
    try {
      const gelukt = formRef.current
        ? await verstuur(
            "brandlift",
            {
              naam: w.name,
              bedrijf: w.company,
              email: w.email,
              telefoon: w.phone,
              focus: aanbod.naam,
              aanbod: aanbod.naam,
              website: w.website || "-",
              bericht: [
                `Soort bedrijf: ${w.branche}`,
                w.plaats ? `Plaats: ${w.plaats}` : "",
                w.toelichting ? `Toelichting: ${w.toelichting}` : "",
              ]
                .filter(Boolean)
                .join("\n"),
            },
            formRef.current,
          )
        : false;
      if (!gelukt) throw new Error("failed");
      setVerstuurd(true);
    } catch {
      setError("root", {
        message: `Er ging iets mis bij het versturen. Mail gerust rechtstreeks naar ${site.email}.`,
      });
    }
  }

  if (verstuurd) {
    return (
      <div
        ref={bedanktRef}
        tabIndex={-1}
        style={{ outline: "none" }}
        className="on-light chamf chamf-lg p-8 text-center shadow-[0_50px_100px_-40px_rgba(1,48,253,0.55)]"
        role="status"
      >
        <div className="mx-auto grid h-12 w-12 place-items-center chamf-sm bg-blue text-xl text-white" aria-hidden>
          ✓
        </div>
        <p className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">{aanbod.bedanktKop}</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-g700">{aanbod.bedanktTekst}</p>
      </div>
    );
  }

  const vragen = ["Welk bedrijf mogen we bekijken?", "Wat voor bedrijf heb je?", "Waar mogen we je bereiken?"];

  return (
    <div className="on-light overflow-hidden chamf chamf-lg shadow-[0_50px_100px_-40px_rgba(1,48,253,0.55)]">
      {/* kop van het vel: het aanbod, en waar je bent */}
      <div className="border-b border-ink/10 bg-blue-50 px-6 py-5 sm:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink sm:text-2xl">{aanbod.naam}</p>
          <p className="shrink-0 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-g700" aria-live="polite">
            Stap {stap} van {STAPPEN}
          </p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1.5" aria-hidden>
          {Array.from({ length: STAPPEN }).map((_, i) => (
            <span key={i} className={`h-1 transition-colors duration-300 ${i < stap ? "bg-blue" : "bg-ink/15"}`} />
          ))}
        </div>
      </div>

      <form
        ref={formRef}
        noValidate
        onFocusCapture={(e) => {
          bijAanraking(e.currentTarget);
        }}
        onSubmit={(e) => {
          /* Enter in stap 1 gaat door naar stap 2; alleen stap 3 verstuurt. */
          if (stap === 1) {
            e.preventDefault();
            void naarStap2();
          } else if (stap === 2) {
            e.preventDefault();
          } else {
            void handleSubmit(onSubmit)(e);
          }
        }}
        className="px-6 py-6 sm:px-8 sm:py-7"
      >
        <p
          ref={kopRef}
          tabIndex={-1}
          /* De vraag krijgt de focus alleen vanuit het script (stapwissel) en is
             geen bedieningselement: geen focusrand. De globale :focus-visible in
             globals.css wint van een utility-klasse, vandaar de inline stijl. */
          style={{ outline: "none" }}
          className="font-display text-lg font-extrabold leading-snug tracking-tight text-ink sm:text-xl"
        >
          {vragen[stap - 1]}
        </p>

        {/* ── stap 1 · bedrijf en website ── */}
        {stap === 1 && (
          <div className="mt-5">
            <div className="grid gap-4">
              <div>
                <label className={etiket} htmlFor={id("company")}>
                  Bedrijfsnaam
                </label>
                <input
                  id={id("company")}
                  className={veld}
                  placeholder="Naam van je bedrijf"
                  autoComplete="organization"
                  {...a11y(id("company"), errors.company)}
                  {...register("company")}
                />
                {errors.company && (
                  <p id={`${id("company")}-error`} role="alert" className={fout}>
                    {errors.company.message}
                  </p>
                )}
              </div>
              <div>
                <label className={etiket} htmlFor={id("website")}>
                  Je website <span className="text-g600">(als je er een hebt)</span>
                </label>
                <input
                  id={id("website")}
                  inputMode="url"
                  className={veld}
                  placeholder="jouwbedrijf.nl"
                  autoComplete="url"
                  {...register("website")}
                />
              </div>
              <div>
                <label className={etiket} htmlFor={id("plaats")}>
                  Plaats <span className="text-g600">(waar je vooral werkt)</span>
                </label>
                <input
                  id={id("plaats")}
                  className={veld}
                  placeholder="Den Haag"
                  autoComplete="address-level2"
                  {...register("plaats")}
                />
              </div>
            </div>
            <button type="submit" className={`${knop} mt-6 w-full sm:w-auto`}>
              Volgende
              <span aria-hidden>→</span>
            </button>
            <noscript>
              <p className="mt-4 text-sm leading-relaxed text-g700">
                Dit formulier werkt alleen met JavaScript aan. Bel {site.phone} of mail naar {site.email}.
              </p>
            </noscript>
          </div>
        )}

        {/* ── stap 2 · één keuze, een tik gaat door ── */}
        {stap === 2 && (
          <div className="mt-5">
            <div role="group" aria-label={vragen[1]} className="grid grid-cols-2 gap-2.5">
              {BRANCHES.map((b) => (
                <button
                  key={b}
                  type="button"
                  aria-pressed={gekozen === b}
                  onClick={() => kies(b)}
                  className={`flex min-h-[4rem] items-center chamf-sm border px-4 py-3 text-left text-[0.95rem] font-semibold leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                    gekozen === b
                      ? "border-blue bg-blue text-white"
                      : "border-ink/15 bg-white text-ink hover:border-blue hover:bg-blue-50"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            {errors.branche && (
              <p role="alert" className={fout}>
                {errors.branche.message}
              </p>
            )}
          </div>
        )}

        {/* ── stap 3 · naam, e-mail, telefoon als laatste ── */}
        {stap === 3 && (
          <div className="mt-5">
            <div className="grid gap-4">
              <div>
                <label className={etiket} htmlFor={id("name")}>
                  Naam
                </label>
                <input
                  id={id("name")}
                  className={veld}
                  placeholder="Voor- en achternaam"
                  autoComplete="name"
                  {...a11y(id("name"), errors.name)}
                  {...register("name")}
                />
                {errors.name && (
                  <p id={`${id("name")}-error`} role="alert" className={fout}>
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label className={etiket} htmlFor={id("email")}>
                  E-mail
                </label>
                <input
                  id={id("email")}
                  type="email"
                  className={veld}
                  placeholder="jij@bedrijf.nl"
                  autoComplete="email"
                  {...a11y(id("email"), errors.email)}
                  {...register("email")}
                />
                {errors.email && (
                  <p id={`${id("email")}-error`} role="alert" className={fout}>
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label className={etiket} htmlFor={id("phone")}>
                  Telefoon
                </label>
                <input
                  id={id("phone")}
                  type="tel"
                  className={veld}
                  placeholder="06"
                  autoComplete="tel"
                  {...a11y(id("phone"), errors.phone)}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p id={`${id("phone")}-error`} role="alert" className={fout}>
                    {errors.phone.message}
                  </p>
                )}
              </div>
              <div>
                <label className={etiket} htmlFor={id("toelichting")}>
                  Nog iets kwijt? <span className="text-g600">(mag leeg)</span>
                </label>
                <textarea
                  id={id("toelichting")}
                  rows={3}
                  className={`${veld} resize-y`}
                  placeholder="Bijvoorbeeld welke diensten je meer wilt verkopen"
                  {...register("toelichting")}
                />
              </div>
            </div>

            {errors.root && (
              <p role="alert" className="mt-4 text-sm text-err">
                {errors.root.message}
              </p>
            )}

            <button type="submit" disabled={isSubmitting} className={`${knop} mt-6 w-full sm:w-auto`}>
              {isSubmitting ? "Versturen…" : aanbod.knop}
              {!isSubmitting && <span aria-hidden>→</span>}
            </button>
            <p className="mt-4 text-sm text-g700">{aanbod.noot}</p>
          </div>
        )}

        {/* lokveld voor bots: onzichtbaar en buiten de tabvolgorde; een mens laat het leeg */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {/* Turnstile (spamweer): meestal onzichtbaar; alleen bij twijfel verschijnt hier een vinkje */}
        <div data-turnstile className="mt-4 empty:hidden" />

        {/* onderrand: terug, en op elke stap het telefoonnummer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ink/10 pt-4">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-g700">
            Liever bellen?
            <PhoneLink className="inline-flex items-center gap-1.5 font-semibold text-blue hover:underline" iconSize={14} />
          </p>
          {stap > 1 && (
            <button
              type="button"
              onClick={() => setStap(stap - 1)}
              className="text-sm font-semibold text-g700 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              <span aria-hidden>← </span>Terug
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
