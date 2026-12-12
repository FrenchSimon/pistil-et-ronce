# Pistil & Ronce

Site vitrine one page d'une fleuriste **fictive** à Nantes : démo de portfolio de Simon Dabin.

**Démo :** https://pistil-et-ronce.vercel.app

- Boutique, adresse, téléphone et avis : **fictifs**.
- Suivi du projet et étude de cas : `~/Local Sites/portfolio/docs/demo-fleuriste.md`.

## Stack

- [Astro](https://astro.build) 7, en sortie 100 % statique, hébergé sur Vercel.
- Contenus (textes, horaires, prix, photos, avis) modifiables dans [Sanity](https://www.sanity.io) : lus une seule fois à la construction, les visiteurs n'appellent jamais Sanity. Chaque publication reconstruit le site.
- CSS natif : les variables de la direction artistique sont dans `src/styles/global.css`.
- Polices Cormorant Garamond et Karla auto-hébergées (WOFF2, sous-ensemble latin, licence OFL).
- Aucun script tiers ; aucun style ni script en ligne, pour une CSP stricte.
- Versions figées (`package-lock.json`, `save-exact`), Node 24 (`.nvmrc`).

Choix détaillés : `docs/stack.md`.

## Commandes

```sh
nvm use          # Node 24
npm install
npm run dev      # serveur de développement : http://localhost:4321
npm run build    # site statique dans dist/
npm run preview  # aperçu du build
npm run check    # contrôle des types et des composants Astro
npm run controler # contrôles qualité et sécurité de dist/ et src/, après le build
npm run photos   # étalonne les photos de contenu/photos/ vers src/assets/photos/
```

Espace d'édition (Sanity Studio), dans `studio/` :

```sh
cd studio
npm install
npx sanity login # connexion au compte Sanity du projet
npm run dev      # espace d'édition en local : http://localhost:3333
npm run deploy   # mise en ligne sur https://pistil-et-ronce.sanity.studio
npm run importer # remet le contenu de départ (remplace les contenus en ligne)
```

## Organisation du code

- `src/pages/` : la page d'accueil (one page), puis les mentions légales.
- `src/layouts/Base.astro` : structure commune (`head`, lien d'évitement, en-tête, pied de page).
- `src/components/` : un composant par bloc de la page.
- `src/scripts/sanity.ts` : lecture des contenus dans Sanity ; `src/scripts/typo.ts` : espaces insécables.
- `studio/` : espace d'édition (schémas en français dans `studio/schemas/`, contenu de départ dans `studio/scripts/importer.ts`).
- `src/styles/` : variables de la direction artistique, base typographique, polices.
- `src/assets/` : polices et éléments de décor, traités au build.

## Documentation (`docs/`)

- `docs/ROADMAP.md` : étapes du projet, livrables et décisions ouvertes.
- `docs/textes.md` : textes de chaque section (version de départ ; ceux des sections sont modifiés dans Sanity).
- `docs/photos.md` : sélection des photos, auteurs et sources (validée pour avancer, définitive plus tard).
- `docs/direction-artistique.md` : direction artistique retenue (palette, typographies, logo, composants), avec le lien de la planche de style.
- `docs/stack.md` : stack retenue et vérification sécurité, accessibilité, performance, SEO.
- `docs/pistes.html` : pistes d'ambiance de la direction artistique (à ouvrir via un serveur local, par exemple `python3 -m http.server`).

## Contenu

- `contenu/photos/` : originaux des 12 photos retenues (3000 px) et planche contact des candidats (`planche.html`). Le site utilise leurs versions étalonnées (`src/assets/photos/`, générées par `npm run photos`).
- `contenu/logo/` : logo et favicon vectorisés, utilisés directement par le site.

## Droits d'utilisation

© 2026 Simon Dabin. Tous droits réservés, sauf :

- photos : [licence Unsplash](https://unsplash.com/license), auteurs et sources dans `docs/photos.md` ;
- polices Cormorant Garamond et Karla : licence SIL Open Font License, textes dans `src/assets/fonts/`.
