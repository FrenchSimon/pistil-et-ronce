import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: { projectId: 'ffjqkraa', dataset: 'production' },
  // Espace d'édition en ligne : https://pistil-et-ronce.sanity.studio
  // Version figée (pas de mise à jour automatique) : mise à jour volontaire, testée en local.
  deployment: { appId: 'jwg9tsi80hoce7ul21s0izcu', autoUpdates: false },
});
