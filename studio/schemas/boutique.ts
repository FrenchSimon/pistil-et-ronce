import { defineArrayMember, defineField, defineType } from 'sanity';
import { AIDE_TYPO, ligne, paragraphe } from './champs';

const HEURE = /^([01]\d|2[0-3]):[0-5]\d$/;

const JOURS = [
  { title: 'Lundi', value: 'Monday' },
  { title: 'Mardi', value: 'Tuesday' },
  { title: 'Mercredi', value: 'Wednesday' },
  { title: 'Jeudi', value: 'Thursday' },
  { title: 'Vendredi', value: 'Friday' },
  { title: 'Samedi', value: 'Saturday' },
  { title: 'Dimanche', value: 'Sunday' },
];

const heure = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'string',
    description: 'Sur 24 heures, par exemple 09:30 ou 19:00.',
    validation: (regle) => regle.required().regex(HEURE).error('Format attendu : 09:30.'),
  });

/* Coordonnées et horaires : affichés dans plusieurs sections et transmis à Google. */
export const boutique = defineType({
  name: 'boutique',
  title: 'Coordonnées et horaires',
  type: 'document',
  groups: [
    { name: 'coordonnees', title: 'Coordonnées', default: true },
    { name: 'horaires', title: 'Horaires' },
  ],
  fields: [
    ligne('rue', 'Rue', 60, 'Numéro et rue.'),
    ligne('codePostal', 'Code postal', 5),
    ligne('ville', 'Ville', 40),
    defineField({
      name: 'telephone',
      title: 'Téléphone',
      type: 'string',
      description: 'Dix chiffres groupés par deux : 02 61 91 24 07.',
      validation: (regle) =>
        regle.required().regex(/^0\d( \d\d){4}$/).error('Format attendu : 02 61 91 24 07.'),
    }),
    defineField({
      name: 'email',
      title: 'E-mail',
      type: 'string',
      validation: (regle) => regle.required().email().error('Adresse e-mail invalide.'),
    }),
    ligne('instagram', 'Compte Instagram', 30, 'Avec le @.'),
    paragraphe('acces', 'Accès', 120, `Transports ou stationnement. ${AIDE_TYPO}`),
    defineField({
      name: 'horaires',
      title: 'Horaires',
      type: 'array',
      group: 'horaires',
      description: 'Une ligne par jour ou groupe de jours. Sans plage horaire, la ligne affiche « Fermé ».',
      validation: (regle) => regle.required().min(1).max(7),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'ligneHoraires',
          title: 'Ligne',
          fields: [
            ligne('libelle', 'Jours affichés', 24, 'Par exemple « Mardi – vendredi ».'),
            defineField({
              name: 'jours',
              title: 'Jours concernés',
              type: 'array',
              description: 'Cochez chaque jour : Google en a besoin pour afficher vos horaires.',
              of: [{ type: 'string' }],
              options: { list: JOURS, layout: 'grid' },
              validation: (regle) => regle.required().min(1).error('Cochez au moins un jour.'),
            }),
            defineField({
              name: 'plages',
              title: 'Plages d’ouverture',
              type: 'array',
              description: 'Deux plages pour une pause à midi. Aucune plage : fermé.',
              validation: (regle) => regle.max(3),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'plage',
                  fields: [heure('ouverture', 'Ouverture'), heure('fermeture', 'Fermeture')],
                  validation: (regle) =>
                    regle.custom((plage?: { ouverture?: string; fermeture?: string }) =>
                      !plage?.ouverture || !plage.fermeture || plage.ouverture < plage.fermeture
                        ? true
                        : 'La fermeture doit venir après l’ouverture.',
                    ),
                  preview: {
                    select: { ouverture: 'ouverture', fermeture: 'fermeture' },
                    prepare: ({ ouverture, fermeture }) => ({ title: `${ouverture} – ${fermeture}` }),
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'libelle', plages: 'plages' },
            prepare: ({ title, plages }) => ({
              title,
              subtitle: plages?.length
                ? plages.map((p: { ouverture: string; fermeture: string }) => `${p.ouverture} – ${p.fermeture}`).join(' · ')
                : 'Fermé',
            }),
          },
        }),
      ],
    }),
  ].map((champ) => ('group' in champ && champ.group ? champ : { ...champ, group: 'coordonnees' })),
  preview: { prepare: () => ({ title: 'Coordonnées et horaires' }) },
});
