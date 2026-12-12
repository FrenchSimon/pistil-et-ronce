import { defineArrayMember, defineField, defineType } from 'sanity';
import { AIDE_SEO, AIDE_TYPO, ligne, paragraphe, titreSection } from './champs';

/* Mêmes valeurs que la liste « Objet » du formulaire (src/components/Contact.astro) */
const OBJETS = ['Bouquet', 'Mariage ou événement', 'Abonnement entreprise', 'Autre'];

export const prestations = defineType({
  name: 'prestations',
  title: 'Prestations',
  type: 'document',
  fields: [
    titreSection(60, AIDE_SEO),
    defineField({
      name: 'liste',
      title: 'Prestations',
      type: 'array',
      description: 'Glissez une carte pour changer l’ordre. Quatre cartes tiennent sur une ligne en grand écran.',
      validation: (regle) => regle.required().min(1).max(8).error('Entre 1 et 8 prestations.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'prestation',
          fields: [
            ligne('titre', 'Titre', 40),
            paragraphe('texte', 'Description', 160, AIDE_TYPO),
            ligne('prix', 'Prix', 40, 'Par exemple « à partir de 30 € » ou « sur devis ».'),
            defineField({
              name: 'photo',
              title: 'Photo (facultative)',
              type: 'image',
              description: 'Recadrée au format 16 × 10. Sans photo, la carte affiche un dessin.',
            }),
            ligne('action', 'Texte du lien', 40, 'Le lien mène au formulaire de contact.'),
            defineField({
              name: 'objet',
              title: 'Objet présélectionné dans le formulaire',
              type: 'string',
              options: { list: OBJETS, layout: 'radio' },
              validation: (regle) => regle.required(),
            }),
          ],
          preview: { select: { title: 'titre', subtitle: 'prix', media: 'photo' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Prestations' }) },
});
