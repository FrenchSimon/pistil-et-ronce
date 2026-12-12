import { defineType } from 'sanity';
import { AIDE_TYPO, paragraphe, titreSection } from './champs';

export const contact = defineType({
  name: 'contact',
  title: 'Contact',
  type: 'document',
  fields: [
    titreSection(40),
    paragraphe('texte', 'Texte', 180, `Le téléphone, l’e-mail et Instagram se changent dans « Coordonnées et horaires ». ${AIDE_TYPO}`),
  ],
  preview: { prepare: () => ({ title: 'Contact' }) },
});
