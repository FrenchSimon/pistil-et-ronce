/* Typographie française des textes saisis dans Sanity : le client tape des espaces
   normales, le site pose les espaces insécables. */

const INSECABLE = ' ';

export function typo(texte: string): string {
  return (
    texte
      .trim()
      // Avant la ponctuation haute et le guillemet fermant ; après le guillemet ouvrant
      .replace(/[   ]+([?!;:»])/g, `${INSECABLE}$1`)
      .replace(/«[   ]+/g, `«${INSECABLE}`)
      // Entre un nombre et son unité : 30 €, 24 h, 5 min
      .replace(/(\d) (€|h|min|%|km)(?![\p{L}\d])/gu, `$1${INSECABLE}$2`)
      // « 25 € / semaine » : la barre reste avec le prix
      .replace(/€ \//g, `€${INSECABLE}/`)
  );
}
