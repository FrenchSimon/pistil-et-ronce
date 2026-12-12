import { defineArrayMember, defineField, defineType } from 'sanity';
import { AIDE_TYPO, ligne, paragraphe } from './champs';

export const accroche = defineType({
  name: 'accroche',
  title: 'Haut de page',
  type: 'document',
  fields: [
    ligne(
      'titre',
      'Titre, début',
      40,
      'Premier mot du site, lu en priorité par Google : gardez « Fleuriste à Nantes ».',
    ),
    ligne('titreSuite', 'Titre, suite (en italique)', 70),
    paragraphe('chapeau', 'Texte sous le titre', 200, AIDE_TYPO),
    defineField({
      name: 'photo',
      title: 'Photo de fond',
      type: 'image',
      description:
        "Photo en largeur, d'au moins 2 000 pixels de large. Le titre est posé dessus : préférez un feuillage clair ou un fond uni.",
      validation: (regle) => regle.required(),
    }),
    defineField({
      name: 'infos',
      title: 'Infos sous les boutons',
      type: 'array',
      description: 'Trois infos courtes.',
      validation: (regle) => regle.required().length(3).error('Exactement trois infos.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'info',
          fields: [
            ligne('etiquette', 'Étiquette', 14),
            ligne('texte', 'Texte', 40),
          ],
          preview: { select: { title: 'texte', subtitle: 'etiquette' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Haut de page' }) },
});
