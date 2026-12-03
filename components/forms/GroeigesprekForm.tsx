"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { bijAanraking, verstuur } from "@/lib/formulierdienst";

const schema = z.object({
  name: z.string().min(2, "Vul je naam in"),
  company: z.string().min(2, "Vul je bedrijfsnaam in"),
  email: z.string().email("Vul een geldig e-mailadres in"),
  phone: z.string().min(6, "Vul een telefoonnummer in"),
  focus: z.string().min(1, "Kies een focus"),
  website: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const focusOptions = [
  "Website laten maken",
  "Lokale SEO",
  "Branding",
  "Alles / weet ik nog niet",
];

const errCls = "mt-1 text-xs text-err";

/* Koppelt een veld aan zijn foutmelding. Zonder aria-describedby leest een
   schermlezer de melding niet voor bij het veld, en zonder aria-invalid
   weet hij niet dát er iets mis is. */
const a11y = (id: string, invalid: unknown) => ({
  "aria-invalid": invalid ? true : undefined,
  "aria-describedby": invalid ? `${id}-error` : undefined,
});

/* Een ander aanbod dan het groeigesprek (sjablonen ronde 2: de gratis
   groei-analyse). Met `aanbod` komen knoptekst, noot en bedankje uit data,
   vervalt de focus-keuze (het aanbod zelf is de focus) en vraagt het
   formulier naar de website, want die is nodig voor de analyse. */
export type FormulierAanbod = {
  naam: string;
  knop: string;
  noot: string;
  bedanktKop: string;
  bedanktTekst: string;
};

export function GroeigesprekForm({
  variant = "panel",
  tone = "dark",
  aanbod,
  idPrefix = "",
}: {
  variant?: "panel" | "bare";
  tone?: "dark" | "light";
  aanbod?: FormulierAanbod;
  /* Staan er twee formulieren op één pagina (hero en slot), geef ze dan elk
     een eigen voorvoegsel: een id mag maar één keer voorkomen. Zonder
     voorvoegsel blijven de id's zoals scripts/formtest.mjs ze verwacht. */
  idPrefix?: string;
}) {
  const id = (naam: string) => `${idPrefix}${naam}`;
  const bare = variant === "bare";
  const light = tone === "light";
  const field = light
    ? "w-full chamf-sm border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-g500 transition-colors focus:border-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    : "w-full chamf-sm border border-[var(--color-line-strong)] bg-s2 px-4 py-3 text-paper placeholder:text-g600 transition-colors focus:border-blue-text focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-text focus-visible:ring-offset-2 focus-visible:ring-offset-s1";
  const label = light
    ? "mb-1.5 block text-sm font-medium text-g700"
    : "mb-1.5 block text-sm font-medium text-g300";
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: aanbod ? { focus: aanbod.naam } : undefined,
  });

  async function onSubmit(values: FormValues) {
    try {
      /* Formulierdienst van Brandlift (14-11-2026, was Web3Forms): zie lib/formulierdienst.ts.
         Onderwerp in de dienst: "Nieuw groeigesprek: <naam> - <bedrijf>". */
      const gelukt = formRef.current
        ? await verstuur("brandlift", {
            naam: values.name,
            bedrijf: values.company,
            email: values.email,
            telefoon: values.phone,
            focus: values.focus,
            ...(aanbod ? { aanbod: aanbod.naam, website: values.website || "-" } : {}),
            bericht: values.message || "-",
          }, formRef.current)
        : false;
      if (!gelukt) throw new Error("failed");
      setSent(true);
    } catch {
      setError("root", {
        message:
          "Er ging iets mis bij het versturen. Mail gerust rechtstreeks naar luca@brandliftagency.nl.",
      });
    }
  }

  if (sent) {
    return (
      <div className={bare ? "py-10 text-center" : light ? "chamf chamf-lg border border-ink/10 bg-white p-8 text-center" : "chamf chamf-lg border border-[var(--color-line-strong)] bg-s2 p-8 text-center"}>
        <div className="mx-auto grid h-12 w-12 place-items-center chamf-sm bg-blue text-xl text-white">
          ✓
        </div>
        <h3 className={`mt-5 text-2xl font-bold ${light ? "text-ink" : "text-paper"}`}>{aanbod?.bedanktKop ?? "Bedankt - hij staat binnen."}</h3>
        <p className={`mx-auto mt-3 max-w-sm text-sm leading-relaxed ${light ? "text-g600" : "text-g500"}`}>
          {aanbod?.bedanktTekst ??
            "We nemen binnen één werkdag contact op om je gratis groeigesprek in te plannen. Geen salespitch, dat beloven we."}
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={(e) => { bijAanraking(e.currentTarget); }}
      noValidate
      className={bare ? "" : "chamf chamf-lg border border-[var(--color-line-strong)] bg-s1 p-7 md:p-8"}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor={id("name")}>
            Naam
          </label>
          <input id={id("name")} className={field} placeholder="Voor- en achternaam" autoComplete="name" {...a11y(id("name"), errors.name)} {...register("name")} />
          {errors.name && (
            <p id={`${id("name")}-error`} role="alert" className={errCls}>
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label className={label} htmlFor={id("company")}>
            Bedrijf
          </label>
          <input id={id("company")} className={field} placeholder="Bedrijfsnaam" autoComplete="organization" {...a11y(id("company"), errors.company)} {...register("company")} />
          {errors.company && (
            <p id={`${id("company")}-error`} role="alert" className={errCls}>
              {errors.company.message}
            </p>
          )}
        </div>
        <div>
          <label className={label} htmlFor={id("email")}>
            E-mail
          </label>
          <input id={id("email")} type="email" className={field} placeholder="jij@bedrijf.nl" autoComplete="email" {...a11y(id("email"), errors.email)} {...register("email")} />
          {errors.email && (
            <p id={`${id("email")}-error`} role="alert" className={errCls}>
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label className={label} htmlFor={id("phone")}>
            Telefoon
          </label>
          <input id={id("phone")} type="tel" className={field} placeholder="06 - " autoComplete="tel" {...a11y(id("phone"), errors.phone)} {...register("phone")} />
          {errors.phone && (
            <p id={`${id("phone")}-error`} role="alert" className={errCls}>
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {aanbod ? (
        <div className="mt-4">
          <input type="hidden" {...register("focus")} />
          <label className={label} htmlFor={id("website")}>
            Je website <span className="text-g600">(als je er een hebt)</span>
          </label>
          <input id={id("website")} inputMode="url" className={field} placeholder="jouwbedrijf.nl" autoComplete="url" {...register("website")} />
        </div>
      ) : (
        <div className="mt-4">
          <label className={label} htmlFor={id("focus")}>
            Waar wil je het over hebben?
          </label>
          <select id={id("focus")} className={field} defaultValue="" {...a11y(id("focus"), errors.focus)} {...register("focus")}>
            <option value="" disabled>
              Kies een focus
            </option>
            {focusOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errors.focus && (
            <p id={`${id("focus")}-error`} role="alert" className={errCls}>
              {errors.focus.message}
            </p>
          )}
        </div>
      )}

      <div className="mt-4">
        <label className={label} htmlFor={id("message")}>
          Kort iets erbij <span className="text-g600">(optioneel)</span>
        </label>
        <textarea
          id={id("message")}
          rows={3}
          className={field}
          placeholder="Waar loop je nu tegenaan?"
          {...register("message")}
        />
      </div>

      {/* lokveld voor bots: onzichtbaar en buiten de tabvolgorde; een mens laat het leeg */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {/* Turnstile (spamweer): meestal onzichtbaar; alleen bij twijfel verschijnt hier een vinkje */}
      <div data-turnstile className="mt-4 empty:hidden" />

      {errors.root && (
        <p role="alert" className="mt-4 text-sm text-err">
          {errors.root.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 chamf-sm bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-blue-press disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Versturen…" : (aanbod?.knop ?? "Plan mijn gratis groeigesprek")}
        {!isSubmitting && <span aria-hidden>→</span>}
      </button>
      <p className={`mt-4 text-sm ${light ? "text-g600" : "text-g500"}`}>
        {aanbod?.noot ?? "30 minuten · geen salespitch · eerst kijken of we waarde toevoegen"}
      </p>
    </form>
  );
}
