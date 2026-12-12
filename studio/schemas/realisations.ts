import { defineArrayMember, defineField, defineType } from 'sanity';
import { AIDE_SEO, AIDE_TYPO, ligne, titreSection } from './champs';

interface PhotoGalerie {
  large?: boolean;
  photo?: { asset?: { _ref?: string } };
}

/* Largeur et hauteur lues dans l'identifiant de l'image : image-<empreinte>-<L>x<H>-<format> */
const enLargeur = (ref?: string) => {
  const taille = ref?.match(/-(\d+)x(\d+)-/);
  return taille ? Number(taille[1]) > Number(taille[2]) : false;
};

export const realisations = defineType({
  name: 'realisations',
  title: 'Réalisations',
  type: 'document',
  fields: [
    titreSection(60, AIDE_SEO),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      description:
        'Trois photos par ligne en grand écran, un carrousel sur téléphone. Glissez une photo pour changer l’ordre.',
      validation: (regle) =>
        regle
          .required()
          .min(3)
          .max(12)
          .error('Entre 3 et 12 photos.')
          .custom((photos?: PhotoGalerie[]) => {
            const larges = (photos ?? []).filter((photo) => photo.large).length;
            return larges <= 1 || 'Une seule photo peut occuper deux colonnes.';
          }),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'realisation',
          fields: [
            defineField({
              name: 'photo',
              title: 'Photo',
              type: 'image',
              description: 'Photo en hauteur, sauf celle qui occupe deux colonnes.',
              validation: (regle) => regle.required(),
            }),
            ligne(
              'legende',
              'Légende',
              110,
              'Décrivez ce qu’on voit : la légende est aussi lue aux personnes aveugles.',
            ),
            defineField({
              name: 'large',
              title: 'Occupe deux colonnes',
              type: 'boolean',
              description: 'Pour une seule photo, prise en largeur.',
              initialValue: false,
              validation: (regle) =>
                regle.custom((large, contexte) => {
                  const parent = contexte.parent as PhotoGalerie | undefined;
                  if (!large || !parent?.photo?.asset?._ref) return true;
                  return enLargeur(parent.photo.asset._ref) || 'Cette photo est en hauteur : elle serait coupée.';
                }),
            }),
          ],
          preview: { select: { title: 'legende', media: 'photo' } },
        }),
      ],
    }),
    ligne('appel', 'Phrase au-dessus du bouton « Demander un devis »', 80, AIDE_TYPO),
  ],
  preview: { prepare: () => ({ title: 'Réalisations' }) },
});
