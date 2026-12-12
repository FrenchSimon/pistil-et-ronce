import { defineField } from 'sanity';

/* Champs communs. Les limites de longueur protègent la mise en page :
   au-delà, le texte déborderait de sa carte ou de sa ligne. */

export const AIDE_TYPO =
  'Tapez des espaces normales : les espaces insécables (avant « ? », « : », « € »…) sont ajoutées sur le site.';

/** Texte d'une ligne, obligatoire, limité à `max` caractères. */
export const ligne = (name: string, title: string, max: number, description?: string) =>
  defineField({
    name,
    title,
    type: 'string',
    description,
    validation: (regle) => regle.required().max(max).error(`${max} caractères au plus.`),
  });

/** Paragraphe court, obligatoire, limité à `max` caractères. */
export const paragraphe = (name: string, title: string, max: number, description?: string) =>
  defineField({
    name,
    title,
    type: 'text',
    rows: 3,
    description,
    validation: (regle) => regle.required().max(max).error(`${max} caractères au plus.`),
  });

/** Titre de section (h2). */
export const titreSection = (max = 60, description?: string) =>
  ligne('titre', 'Titre de la section', max, description);

export const AIDE_SEO = 'Google lit ce titre : gardez le nom de vos prestations.';
