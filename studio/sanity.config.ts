import { frFRLocale } from '@sanity/locale-fr-fr';
import { defineConfig } from 'sanity';
import { structureTool, type StructureBuilder } from 'sanity/structure';
import { pages, reglages, schemaTypes, typesUniques } from './schemas';

/* Chaque section a un seul document : pas de création, de duplication ni de suppression. */
const ACTIONS_PERMISES = new Set(['publish', 'discardChanges', 'restore']);

const entree = (S: StructureBuilder, type: { name: string; title?: string }) =>
  S.listItem()
    .title(type.title ?? type.name)
    .id(type.name)
    .child(S.document().schemaType(type.name).documentId(type.name).title(type.title ?? type.name));

export default defineConfig({
  name: 'pistil-et-ronce',
  title: 'Pistil & Ronce',
  projectId: 'ffjqkraa',
  dataset: 'production',
  plugins: [
    structureTool({
      title: 'Contenus',
      structure: (S) =>
        S.list()
          .title('Contenus du site')
          .items([
            ...reglages.map((type) => entree(S, type)),
            S.divider(),
            ...pages.map((type) => entree(S, type)),
          ]),
    }),
    frFRLocale(),
  ],
  schema: {
    types: schemaTypes,
    templates: (modeles) => modeles.filter(({ schemaType }) => !typesUniques.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      typesUniques.has(schemaType)
        ? actions.filter(({ action }) => action && ACTIONS_PERMISES.has(action))
        : actions,
    newDocumentOptions: (options) => options.filter(({ templateId }) => !typesUniques.has(templateId)),
  },
});
