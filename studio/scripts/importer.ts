/* Contenu de départ (docs/textes.md), envoyé dans Sanity avec ses photos.
   Lancement : npm run importer (dans studio/), avec la connexion de l'outil Sanity
   (npx sanity login) : aucun jeton à créer.
   Le script remplace les documents existants : à ne relancer que pour repartir de zéro. */
import { createReadStream } from 'node:fs';
import { basename, resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';

const client = getCliClient({ apiVersion: '2026-12-01' });
const PHOTOS = resolve(import.meta.dirname, '../../src/assets/photos');

const cles = new Map<string, number>();
/** Clé stable d'un élément de liste, exigée par Sanity. */
const cle = (prefixe: string) => {
  const n = (cles.get(prefixe) ?? 0) + 1;
  cles.set(prefixe, n);
  return `${prefixe}-${n}`;
};

async function photo(fichier: string) {
  const asset = await client.assets.upload('image', createReadStream(resolve(PHOTOS, fichier)), {
    filename: basename(fichier),
  });
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
}

const MARDI_VENDREDI = ['Tuesday', 'Wednesday', 'Thursday', 'Friday'];

/* Galerie, dans l'ordre de la direction artistique ; la seule photo en largeur occupe deux colonnes */
const galerie: [string, string, boolean?][] = [
  ['galerie-1-printemps.jpg', "Bouquet champêtre de printemps : tulipes et renoncules, noué d'un ruban blanc"],
  ['galerie-2-mariee.jpg', 'Bouquet de mariée aux tons pêche et crème : roses et gypsophile'],
  ['galerie-3-centre-de-table.jpg', 'Centre de table pour un mariage en Pays de Retz, posé sur un rondin de bois'],
  ['galerie-4-arche.jpg', "Arche de feuillages et de fleurs aux tons d'automne pour une cérémonie laïque en plein air"],
  ['galerie-6-diner-entreprise.jpg', "Composition de roses pour un dîner d'entreprise", true],
  ['galerie-5-automne.jpg', "Bouquet d'automne : dahlias orange et rouges"],
  ['galerie-7-couronne-avent.jpg', "Couronne de l'Avent en branches de sapin, avec ses bougies rouges"],
  ['galerie-8-atelier.jpg', "L'atelier, un matin d'arrivage"],
];
const photosGalerie = [];
for (const [fichier, legende, large = false] of galerie) {
  photosGalerie.push({ _key: cle('realisation'), _type: 'realisation', photo: await photo(fichier), legende, large });
}

const documents: { _id: string; _type: string; [champ: string]: unknown }[] = [
  {
    _id: 'boutique',
    _type: 'boutique',
    rue: '2 rue des Glaneuses',
    codePostal: '44000',
    ville: 'Nantes',
    telephone: '02 61 91 24 07',
    email: 'bonjour@pistil-et-ronce.fr',
    instagram: '@pistiletronce',
    acces: 'Tram ligne 1, arrêt Commerce, puis 5 min à pied.',
    horaires: [
      { libelle: 'Lundi', jours: ['Monday'], plages: [] },
      {
        libelle: 'Mardi – vendredi',
        jours: MARDI_VENDREDI,
        plages: [
          { ouverture: '09:30', fermeture: '13:00' },
          { ouverture: '14:30', fermeture: '19:00' },
        ],
      },
      { libelle: 'Samedi', jours: ['Saturday'], plages: [{ ouverture: '09:00', fermeture: '19:00' }] },
      { libelle: 'Dimanche', jours: ['Sunday'], plages: [{ ouverture: '09:00', fermeture: '13:00' }] },
    ].map((ligne) => ({
      _key: cle('horaires'),
      _type: 'ligneHoraires',
      ...ligne,
      plages: ligne.plages.map((plage) => ({ _key: cle('plage'), _type: 'plage', ...plage })),
    })),
  },
  {
    _id: 'fermeture',
    _type: 'fermeture',
    active: false,
    message: 'La boutique est fermée du 24 au 31 août. Les commandes reprennent le 1er septembre.',
    debut: '2027-08-17',
    fin: '2027-08-31',
  },
  {
    _id: 'accroche',
    _type: 'accroche',
    titre: 'Fleuriste à Nantes,',
    titreSuite: 'des fleurs de saison cueillies près de chez vous',
    chapeau:
      'Pistil & Ronce compose à Nantes des bouquets libres et champêtres, avec des fleurs choisies chaque semaine chez des producteurs de la région.',
    photo: await photo('accroche-fond-feuillage-bois.jpg'),
    infos: [
      { etiquette: 'Horaires', texte: 'Ouvert du mardi au dimanche matin' },
      { etiquette: 'Livraison', texte: 'Livraison dans Nantes et alentours' },
      { etiquette: 'Boutique', texte: '2 rue des Glaneuses, Nantes' },
    ].map((info) => ({ _key: cle('info'), _type: 'info', ...info })),
  },
  {
    _id: 'prestations',
    _type: 'prestations',
    titre: 'Bouquets, mariages et abonnements',
    liste: [
      {
        titre: 'Bouquets du jour',
        texte: 'Composés chaque matin selon les arrivages. À emporter en boutique ou à commander la veille.',
        prix: 'à partir de 30 €',
        action: 'Commander un bouquet',
        objet: 'Bouquet',
        photo: await photo('prestation-bouquets-du-jour.jpg'),
      },
      {
        titre: 'Mariages et événements',
        texte:
          'Bouquet de la mariée, boutonnières, centres de table, arche. On se rencontre pour imaginer ensemble votre décor.',
        prix: 'sur devis',
        action: 'Demander un devis',
        objet: 'Mariage ou événement',
        photo: await photo('prestation-mariages.jpg'),
      },
      {
        titre: 'Abonnements entreprises',
        texte:
          "Des fleurs fraîches à l'accueil ou en salle de réunion, renouvelées chaque semaine ou toutes les deux semaines.",
        prix: 'à partir de 25 € / semaine',
        action: 'Demander un devis',
        objet: 'Abonnement entreprise',
        photo: await photo('prestation-abonnements.jpg'),
      },
      {
        titre: 'Livraison locale',
        texte: 'Livraison du mardi au samedi dans Nantes et les communes voisines, avec un mot écrit à la main.',
        prix: 'à partir de 8 €',
        action: 'Faire livrer des fleurs',
        objet: 'Bouquet',
      },
    ].map((prestation) => ({ _key: cle('prestation'), _type: 'prestation', ...prestation })),
  },
  {
    _id: 'facon',
    _type: 'facon',
    titre: 'Notre façon de faire',
    points: [
      { titre: 'De saison', texte: 'pas de roses en janvier. Ce qui pousse en ce moment, au meilleur de sa forme.' },
      { titre: "D'ici", texte: "la plupart de nos fleurs viennent de producteurs de Loire-Atlantique et de l'Anjou." },
      { titre: 'Sans plastique', texte: 'emballage en papier kraft et raphia.' },
    ].map((point) => ({ _key: cle('point'), _type: 'point', ...point })),
    fleurs: [
      { nom: 'Tulipe', mois: [2, 3, 4] },
      { nom: 'Renoncule', mois: [2, 3, 4] },
      { nom: 'Pivoine', mois: [5, 6] },
      { nom: 'Dahlia', mois: [7, 8, 9, 10] },
      { nom: 'Cosmos', mois: [7, 8, 9] },
    ].map((fleur) => ({ _key: cle('fleur'), _type: 'fleur', ...fleur })),
  },
  {
    _id: 'realisations',
    _type: 'realisations',
    titre: 'Nos bouquets et décors de mariage',
    photos: photosGalerie,
    appel: 'Un mariage, un événement ? Imaginons votre décor ensemble.',
  },
  {
    _id: 'avis',
    _type: 'avis',
    titre: 'Ils nous ont fait confiance',
    liste: [
      {
        citation: "Le bouquet était encore plus beau qu'en photo, et il a tenu presque deux semaines.",
        auteur: 'Claire M.',
        contexte: "bouquet d'anniversaire",
      },
      {
        citation: 'Elle a compris notre idée dès le premier rendez-vous. Les fleurs du mariage étaient parfaites.',
        auteur: 'Julien et Sarah',
        contexte: 'mariage en juin',
      },
      {
        citation: "Nos clients nous parlent des fleurs de l'accueil chaque semaine.",
        auteur: "Cabinet d'architectes",
        contexte: 'abonnement entreprise',
      },
    ].map((unAvis) => ({ _key: cle('avis'), _type: 'unAvis', ...unAvis })),
  },
  {
    _id: 'contact',
    _type: 'contact',
    titre: 'Une envie de fleurs ?',
    texte:
      'Pour une commande, un mariage ou un abonnement, écrivez-nous ou appelez la boutique. Nous répondons sous 24 h.',
  },
];

const transaction = client.transaction();
for (const document of documents) transaction.createOrReplace(document);
await transaction.commit();

console.log(`${documents.length} documents publiés.`);
