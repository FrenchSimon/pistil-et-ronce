import { defineArrayMember, defineField, defineType } from 'sanity';
import { AIDE_TYPO, ligne, paragraphe, titreSection } from './champs';

export const avis = defineType({
  name: 'avis',
  title: 'Avis',
  type: 'document',
  fields: [
    titreSection(40),
    defineField({
      name: 'liste',
      title: 'Avis',
      type: 'array',
      description: 'Reprenez de vrais avis, mot pour mot, avec l’accord de leur auteur.',
      validation: (regle) => regle.required().min(1).max(6).error('Entre 1 et 6 avis.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'unAvis',
          title: 'Avis',
          fields: [
            paragraphe('citation', 'Avis', 160, `Sans guillemets : ils sont ajoutés sur le site. ${AIDE_TYPO}`),
            ligne('auteur', 'Auteur', 30, 'Prénom et initiale, ou nom de l’entreprise.'),
            ligne('contexte', 'Occasion', 30, 'Par exemple « mariage en juin ».'),
          ],
          preview: { select: { title: 'auteur', subtitle: 'citation' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Avis' }) },
});
