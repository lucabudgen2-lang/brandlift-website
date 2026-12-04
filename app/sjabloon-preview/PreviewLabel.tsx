/* Vast label op de previewpagina's: wie hier per ongeluk terechtkomt, ziet
   meteen dat de tekst een voorbeeld is. Staat alleen op /sjabloon-preview. */
export function PreviewLabel({ sjabloon }: { sjabloon: string }) {
  return (
    <p className="fixed bottom-3 left-3 z-[80] max-w-[calc(100vw-6rem)] rounded-md bg-warn px-3 py-1.5 text-xs font-bold leading-snug text-ink shadow-lg">
      Voorbeeldtekst · sjabloon {sjabloon} · niet geïndexeerd
    </p>
  );
}
