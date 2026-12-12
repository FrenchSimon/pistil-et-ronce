import { defineField, defineType } from 'sanity';
import { AIDE_TYPO, paragraphe } from './champs';

export const fermeture = defineType({
  name: 'fermeture',
  title: 'Fermeture exceptionnelle',
  type: 'document',
  fields: [
    defineField({
      name: 'active',
      title: 'Afficher le bandeau',
      type: 'boolean',
      description:
        'Un bandeau en haut du site, pour des congés ou un jour férié. Il apparaît à la date de début et disparaît tout seul après la date de fin.',
      initialValue: false,
    }),
    paragraphe('message', 'Message', 140, AIDE_TYPO),
    defineField({
      name: 'debut',
      title: 'Afficher à partir du',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (regle) => regle.required(),
    }),
    defineField({
      name: 'fin',
      title: 'Jusqu’au (inclus)',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (regle) =>
        regle.required().min(regle.valueOfField('debut')).error('La fin doit venir après le début.'),
    }),
  ],
  preview: {
    select: { active: 'active', debut: 'debut', fin: 'fin' },
    prepare: ({ active, debut, fin }) => ({
      title: 'Fermeture exceptionnelle',
      subtitle: active ? `Du ${debut} au ${fin}` : 'Bandeau masqué',
    }),
  },
});
