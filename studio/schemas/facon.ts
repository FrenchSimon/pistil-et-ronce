import { defineArrayMember, defineField, defineType } from 'sanity';
import { AIDE_TYPO, ligne, paragraphe, titreSection } from './champs';

const MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
].map((nom, index) => ({ title: nom, value: index + 1 }));

export const facon = defineType({
  name: 'facon',
  title: 'Notre façon de faire',
  type: 'document',
  fields: [
    titreSection(40),
    defineField({
      name: 'points',
      title: 'Engagements',
      type: 'array',
      validation: (regle) => regle.required().min(1).max(5).error('Entre 1 et 5 engagements.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'point',
          fields: [
            ligne('titre', 'En gras', 24, 'Les deux-points sont ajoutés sur le site.'),
            paragraphe('texte', 'Suite de la phrase', 120, AIDE_TYPO),
          ],
          preview: { select: { title: 'titre', subtitle: 'texte' } },
        }),
      ],
    }),
    defineField({
      name: 'fleurs',
      title: 'Calendrier des saisons',
      type: 'array',
      description: 'Une ligne par fleur, avec ses mois de saison.',
      validation: (regle) => regle.required().min(1).max(12).error('Entre 1 et 12 fleurs.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'fleur',
          fields: [
            ligne('nom', 'Fleur', 20),
            defineField({
              name: 'mois',
              title: 'Mois de saison',
              type: 'array',
              of: [{ type: 'number' }],
              options: { list: MOIS, layout: 'grid' },
              validation: (regle) => regle.required().min(1).error('Au moins un mois.'),
            }),
          ],
          preview: { select: { title: 'nom' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Notre façon de faire' }) },
});
