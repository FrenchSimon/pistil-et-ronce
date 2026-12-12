import { accroche } from './accroche';
import { avis } from './avis';
import { boutique } from './boutique';
import { contact } from './contact';
import { facon } from './facon';
import { fermeture } from './fermeture';
import { prestations } from './prestations';
import { realisations } from './realisations';

/* Un seul document par type, dans l'ordre de la page (identifiant = nom du type). */
export const pages = [accroche, prestations, facon, realisations, avis, contact];
export const reglages = [boutique, fermeture];
export const schemaTypes = [...pages, ...reglages];
export const typesUniques = new Set<string>(schemaTypes.map((type) => type.name));
