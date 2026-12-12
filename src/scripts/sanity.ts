/* Contenus du site, lus dans Sanity une seule fois, à la construction.
   Les visiteurs n'appellent jamais Sanity : tout est écrit dans le HTML,
   et les photos sont téléchargées puis optimisées par Astro.
   Jeu de données public : aucun jeton n'est nécessaire. */
import { createClient } from '@sanity/client';

export const PROJET_SANITY = 'ffjqkraa';

const client = createClient({
  projectId: PROJET_SANITY,
  dataset: 'production',
  apiVersion: '2026-12-01',
  // Données fraîches : le site est reconstruit juste après une publication.
  useCdn: false,
  perspective: 'published',
});

export interface Photo {
  url: string;
  largeur: number;
  hauteur: number;
}

export interface Plage {
  ouverture: string;
  fermeture: string;
}

export interface Contenus {
  boutique: {
    rue: string;
    codePostal: string;
    ville: string;
    telephone: string;
    email: string;
    instagram: string;
    acces: string;
    horaires: { libelle: string; jours: string[]; plages: Plage[] | null }[];
  };
  fermeture: { active: boolean; message: string; debut: string; fin: string };
  accroche: {
    titre: string;
    titreSuite: string;
    chapeau: string;
    photo: Photo;
    infos: { etiquette: string; texte: string }[];
  };
  prestations: {
    titre: string;
    liste: { titre: string; texte: string; prix: string; photo: Photo | null; action: string; objet: string }[];
  };
  facon: {
    titre: string;
    points: { titre: string; texte: string }[];
    fleurs: { nom: string; mois: number[] }[];
  };
  realisations: {
    titre: string;
    photos: { photo: Photo; legende: string; large: boolean | null }[];
    appel: string;
  };
  avis: { titre: string; liste: { citation: string; auteur: string; contexte: string }[] };
  contact: { titre: string; texte: string };
}

const PHOTO = `{ "url": asset->url, "largeur": asset->metadata.dimensions.width, "hauteur": asset->metadata.dimensions.height }`;

const REQUETE = `{
  "boutique": *[_id == "boutique"][0]{ rue, codePostal, ville, telephone, email, instagram, acces,
    horaires[]{ libelle, jours, plages[]{ ouverture, fermeture } } },
  "fermeture": *[_id == "fermeture"][0]{ active, message, debut, fin },
  "accroche": *[_id == "accroche"][0]{ titre, titreSuite, chapeau, photo${PHOTO}, infos[]{ etiquette, texte } },
  "prestations": *[_id == "prestations"][0]{ titre,
    liste[]{ titre, texte, prix, photo${PHOTO}, action, objet } },
  "facon": *[_id == "facon"][0]{ titre, points[]{ titre, texte }, fleurs[]{ nom, mois } },
  "realisations": *[_id == "realisations"][0]{ titre, photos[]{ photo${PHOTO}, legende, large }, appel },
  "avis": *[_id == "avis"][0]{ titre, liste[]{ citation, auteur, contexte } },
  "contact": *[_id == "contact"][0]{ titre, texte }
}`;

let requete: Promise<Contenus> | undefined;

/** Contenus du site. Si Sanity ne répond pas ou qu'une section manque, la construction
    échoue : le site en ligne reste alors dans sa version précédente. */
export function contenus(): Promise<Contenus> {
  requete ??= client.fetch<Contenus>(REQUETE).then((resultat) => {
    const manquantes = Object.entries(resultat)
      .filter(([, valeur]) => !valeur)
      .map(([section]) => section);
    if (manquantes.length) {
      throw new Error(`Sections absentes de Sanity (non publiées ?) : ${manquantes.join(', ')}`);
    }
    return resultat;
  });
  return requete;
}

/* Téléphone saisi « 02 61 91 24 07 » : affichage, lien tel: et format international */
export const telephone = {
  affiche: (numero: string) => numero.replace(/ /g, ' '),
  lien: (numero: string) => `tel:+33${numero.replace(/\D/g, '').slice(1)}`,
  international: (numero: string) => `+33 ${numero.slice(1)}`,
};

/* « 09:30 » devient « 9 h 30 », « 13:00 » devient « 13 h » */
export const heure = (valeur: string) => {
  const [h, min] = valeur.split(':');
  return `${Number(h)} h${min === '00' ? '' : ` ${min}`}`;
};
