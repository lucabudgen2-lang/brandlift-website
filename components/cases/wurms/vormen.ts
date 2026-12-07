/* ============================================================
   Wurms Uitvaartzorg · de vormen die wij opnieuw tekenden.

   Bron: wurmsuitvaartzorg/src/lib/vormen.ts (de live site), daar
   overgenomen uit het pitchconcept. De padfuncties hieronder zijn
   letterlijk gekopieerd; alleen wat de casepagina nodig heeft.

   Het logo zelf is van hun eigen ontwerpbureau en blijft heel: het
   brandbook verbiedt het uit elkaar te halen of om te zetten in een lijnontwerp. Deze
   vormen zijn daarom los getekend, in de geest van het logo.
   Drie regels, en meer niet:
     - de lijn is dun en loopt door, hij stopt nergens hard
     - vlinders zijn alleen omlijnd, nooit gevuld
     - ze stijgen op: van links onder naar rechts boven
   ============================================================ */

export const OUDROZE = "#CB96A0"; // Dusty pink, brandbook
export const LICHTBRUIN = "#AB988A"; // Light brown, brandbook
export const TAUPE = "#7A675B"; // Dark brown, brandbook
export const BEIGE = "#EEE6E2"; // Basic beige, brandbook
export const CREME = "#FDFAF8"; // de grond van de site
export const NACHT = "#3E2F28"; // nachtbruin
export const NACHT_DIEP = "#2E231E";
export const STERLICHT = "#F3E3D3"; // de sterren in de nachtsectie

const nr = (n: number) => Math.round(n * 100) / 100;

/* Eén kant van de vlinder: boven- en ondervleugel plus voelspriet.
   k = 1 is links, k = -1 is rechts. Getekend rond (0,0), raster van 100. */
export function vlinderVleugel(k: 1 | -1): string {
  const x = (v: number) => nr(v * k);
  return [
    `M 0 -4 C ${x(-10)} -30, ${x(-40)} -48, ${x(-54)} -42`,
    `C ${x(-64)} -36, ${x(-58)} -10, ${x(-40)} -2`,
    `C ${x(-24)} 4, ${x(-8)} 4, 0 2`,
    `M 0 6 C ${x(-10)} 10, ${x(-32)} 16, ${x(-36)} 30`,
    `C ${x(-40)} 44, ${x(-24)} 50, ${x(-15)} 41`,
    `C ${x(-7)} 33, ${x(-2)} 19, 0 11`,
    `M 0 -10 C ${x(-4)} -22, ${x(-10)} -30, ${x(-17)} -34`,
  ].join(" ");
}
export const vlinderLijf = () => "M 0 -10 C 1 5, 1 18, 0 26";
export function vlinderPad(): string {
  return `${vlinderVleugel(1)} ${vlinderVleugel(-1)} ${vlinderLijf()}`;
}

/* De fonkeling: vier punten. */
export function fonkelPad(r = 10): string {
  const k = nr(r * 0.12);
  return `M 0 ${-r} C ${k} ${-k}, ${k} ${-k}, ${r} 0 C ${k} ${k}, ${k} ${k}, 0 ${r} C ${-k} ${k}, ${-k} ${k}, ${-r} 0 C ${-k} ${-k}, ${-k} ${-k}, 0 ${-r} Z`;
}

/* De vluchtlijn: komt links binnen, krult één keer om en stijgt rechts op. */
export function vluchtlijnPad(B = 600, H = 160): string {
  const y = H * 0.78;
  return [
    `M 0 ${nr(y)}`,
    `C ${nr(B * 0.18)} ${nr(y - H * 0.02)}, ${nr(B * 0.34)} ${nr(y + H * 0.08)}, ${nr(B * 0.5)} ${nr(y)}`,
    `C ${nr(B * 0.6)} ${nr(y - H * 0.06)}, ${nr(B * 0.66)} ${nr(y - H * 0.42)}, ${nr(B * 0.6)} ${nr(y - H * 0.4)}`,
    `C ${nr(B * 0.54)} ${nr(y - H * 0.38)}, ${nr(B * 0.6)} ${nr(y + H * 0.02)}, ${nr(B * 0.72)} ${nr(y - H * 0.08)}`,
    `C ${nr(B * 0.82)} ${nr(y - H * 0.16)}, ${nr(B * 0.86)} ${nr(y - H * 0.38)}, ${nr(B * 0.88)} ${nr(H * 0.34)}`,
  ].join(" ");
}

/* De maansikkel uit de nachtsectie (de stand zonder JavaScript), straal 40 rond (0,0). */
export const MAANSIKKEL = "M0 -40A40 40 0 0 1 0 40A20 40 0 0 0 0 -40Z";
