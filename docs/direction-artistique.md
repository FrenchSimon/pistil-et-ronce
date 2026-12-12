# Direction artistique et maquette · Pistil & Ronce

> Version 1 · 2026-11-24 · Statut : **validé le 24/11** (remplace la version 0 : accent rouille → pivoine, boutons « feuille », décor ronce ; décisions ouvertes tranchées le 24/11)
> **Ce fichier est la seule référence** : toutes les valeurs, la structure de la page et les tracés SVG sont ici. Les maquettes de travail ne servent pas de référence ; leurs écarts seront corrigés pendant la réalisation.

## Pour l'agent qui réalise le site

- Respecter `AGENTS.md` (étapes, validation, Git, sécurité, qualité). L'étape suivante de `docs/ROADMAP.md` est la **4. Stack** : proposer la stack avant d'écrire le site.
- Textes : **uniquement** `docs/textes.md`, mot pour mot. Photos : `contenu/photos/` et `docs/photos.md` (auteurs, textes alternatifs).
- Ne rien ajouter de fictif qui ressemble à du vrai : liens e-mail et Instagram désactivés, avis marqués « Avis fictifs (démo). », formulaire sans envoi.
- Toutes les couleurs, tailles et rayons ci-dessous sont à déclarer en variables CSS (noms proposés entre parenthèses) ; aucune autre couleur dans le site.

## Ambiance

Planches botaniques, papier vergé, encre vert sapin. Une seule couleur vive, **la pivoine**, qui signale l'action. Le végétal (la ronce) habille les marges, toujours dessiné une seule fois, jamais en motif répété, jamais sous un texte.

## Palette

Contrastes WCAG 2.2 (luminance relative).

| Nom (variable) | Hex | Rôle | Contraste sur papier |
|---|---|---|---|
| Papier (`--papier`) | `#F4EFE6` | Fond de page | – |
| Papier clair (`--papier-clair`) | `#FBF8F2` | Cartes, champs, passe-partout, bandes « façon de faire » et « avis » | – |
| Lin (`--lin`) | `#E6DECF` | Filets, séparateurs, feuilles des ronces, fond du plan | 1,2:1 · décor |
| Sapin (`--sapin`) | `#1F3A2E` | Texte, titres, menu, bandeau démo, pied de page, focus clavier | 10,8:1 ✔ AAA |
| Sapin doux (`--sapin-doux`) | `#4A5F53` | Surtitre, étiquettes, légendes, bords de champ | 6,0:1 ✔ |
| Pivoine (`--pivoine`) | `#A3404F` | Bouton principal, bouton « Commander », liens d'action, esperluette du logo, repère du plan | 5,4:1 ✔ |
| Sauge (`--sauge`) | `#8A9A7B` | Décor : tiges et épines des ronces, puces feuille | 2,6:1 · jamais en texte |
| Pivoine pâle (`--pivoine-pale`) | `#D0A0A2` | Décor : mûres, cœur des fleurs, guillemet des avis | 2,0:1 · jamais en texte |
| Brique (`--brique`) | `#A33A12` | Erreurs de formulaire uniquement (texte, icône, bord du champ en erreur) | 5,8:1 ✔ |

Associations texte / fond permises (ratio) :

| Texte \ fond | papier | papier clair | lin | sapin | pivoine |
|---|---|---|---|---|---|
| sapin | 10,8 ✔ | 11,6 ✔ | 9,2 ✔ | – | 2,0 ✗ |
| sapin doux | 6,0 ✔ | 6,5 ✔ | 5,1 ✔ | ✗ | ✗ |
| pivoine | 5,4 ✔ | 5,8 ✔ | 4,6 ✔ | 2,0 ✗ | – |
| brique | 5,8 ✔ | 6,3 ✔ | 5,0 ✔ | ✗ | ✗ |
| papier | – | – | – | 10,8 ✔ | 5,4 ✔ |

Règles :
1. **Jamais pivoine et sapin superposés.** Sur fond sapin, l'esperluette du logo passe en papier.
2. **Un seul aplat pivoine visible par écran** : le bouton principal de la section (accroche : « Commander un bouquet » ; contact : « Envoyer »).
3. **Erreurs de formulaire** : en brique, jamais en pivoine (la pivoine reste la couleur de l'action), toujours avec icône et message relié au champ (`aria-describedby`) : la couleur n'est jamais le seul indice. Champ en erreur : bord brique 2 px.
4. Ombre unique (`--ombre-cadre`) : `0 18px 40px -24px rgba(31, 58, 46, .35)`, sous le passe-partout des photos de la galerie.
5. **Photos étalonnées** : les 12 photos reçoivent le même étalonnage léger (saturation 92 %, bleus atténués, noirs levés ; `scripts/etalonner-photos.mjs`) et les photos encadrées partagent le même passe-partout papier clair (12 px pour la galerie, 8 px sous 900 px). La photo de fond de l'accroche n'a pas de passe-partout (modifié le 08/12). Les cartes de prestation gardent leur cadre de carte.

## Typographies (OFL, WOFF2 auto-hébergées, sous-ensemble latin, `font-display: swap`)

| Rôle | Police | Graisses |
|---|---|---|
| Titres, surtitre, logo, légendes, citations | Cormorant Garamond | 500, 600, romain et italique |
| Texte, interface, boutons, étiquettes | Karla | 400, 600 (500 inutilisé) |

| Style | Police · taille / interligne | Remarque |
|---|---|---|
| Titre d'accroche (h1) | Cormorant 500 · `clamp(42px, min(5.4vw, 7svh), 76px)` / 1,02 | seconde moitié en italique ; centré, 11 em de large au plus (trois lignes en bureau) ; `text-wrap: balance` (modifié le 08/12) |
| Titre de section (h2) | Cormorant 500 · `clamp(32px, 3vw, 40px)` / 1,1 | |
| Titre de carte (h3) | Cormorant 600 · 26 / 32 | |
| Surtitre | Cormorant italique 500 · 22 | sapin doux |
| Logo | Cormorant 600 · 30 / 30, +0,01 em | |
| Chapeau d'accroche | Karla 400 · 18 / 1,6 | 34 em de large au plus |
| Texte | Karla 400 · 16–17 / 1,6 | |
| Bouton | Karla 600 · 16 | |
| Étiquette | Karla 600 · 13, capitales, +0,12 em | 11 px +0,14 em pour les petites étiquettes |
| Légende de photo | Cormorant italique 500 · 17–19 / 1,35 | |
| Citation d'avis | Cormorant italique 500 · 23 / 1,4 | |

## Espacements et grille

- Conteneur : `max-width: 1440px`, marges latérales `clamp(20px, 5.5vw, 80px)`.
- Pas : 8 · 16 · 24 · 32 · 56 · 80 px. Sections : `padding-block: clamp(72px, 8.5vw, 120px)` (agrandi le 25/11).
- Grilles de cartes : `repeat(auto-fit, minmax(250px, 1fr))`, gouttière 24 px. Exception, les 4 cartes de prestation : 1 colonne, 2 dès 600 px, 4 dès 1 150 px (`auto-fit` laissait une carte seule sur sa ligne vers 1 000 px).
- Point de rupture principal : **900 px** (menu replié, photo d'accroche en bande, galerie en 2 colonnes). Un second, propre à l'accroche : 684 px, sous lequel le texte remonte dans le fondu de la photo (ajouté le 08/12).

## Logo et favicon

- **Logo** : « Pistil & Ronce » en Cormorant 600 30 px, esperluette italique pivoine ; dessous la branche de ronce (SVG A, 176 × 23 px, trait sapin) ; dessous « Fleuriste · Nantes » en Karla 600 10 px, capitales, +0,32 em, sapin doux, centré sur la largeur du logo. Sur fond sapin, tout en papier.
- **Favicon** : l'esperluette italique, papier sur un carré sapin aux coins arrondis (12 px à 64 px, 6 px à 32 px, 3 px à 16 px).
- **Fichiers vectorisés** dans `contenu/logo/` (tracés tirés des polices OFL, aucune police à charger) : `logo.svg` (complet), `logo-papier.svg` (sur fond sapin), `mot-symbole.svg` (le nom seul), `favicon.svg`. Dans le site, le logo est un SVG en ligne avec `role="img"` et `aria-label="Pistil & Ronce, fleuriste à Nantes"`.

## Composants

### Boutons « feuille »
Deux coins arrondis en diagonale (haut-droit et bas-gauche), les deux autres droits.

| | Principal | Secondaire (« Commander » de l'en-tête, « Calendrier des saisons », « Demander un devis ») |
|---|---|---|
| Taille | 52 px de haut, padding 0 26 px | 44 px, padding 0 20 px |
| Rayon | `border-radius: 0 26px 0 26px` | `border-radius: 0 22px 0 22px` |
| Repos | fond pivoine, texte papier, petite feuille (SVG B) après le texte, `gap: 10px` | bord 1 px et texte pivoine, fond transparent |
| Survol | fond sapin | fond pivoine, texte papier |
| Focus clavier | contour sapin 2 px, décalé de 4 px | idem |

### Liens
- **Menu** : sapin, sans soulignement, cible de 44 px ; survol pivoine souligné (décalage 6 px).
- **Lien d'action** (« Voir nos réalisations ») : pivoine, souligné 1 px, décalage 6 px ; survol sapin souligné 2 px.
- **Sur fond sapin** (bandeau, pied de page) : papier souligné ; survol soulignement 2 px.
- Focus : contour sapin 2 px décalé de 4 px, partout (`:focus-visible`).

### Champs
48 px de haut, fond papier clair, bord sapin doux 1 px, angles droits ; au focus bord sapin 2 px + contour de focus ; libellé Karla 600 15 px au-dessus. Textarea : 160 px de haut au moins, redimensionnable en hauteur.

### Carte de prestation
Fond papier clair, filet lin, angles droits ; photo 240 px de haut en `object-fit: cover`, `alt=""` (le titre suit) ; corps padding 22 / 24 / 26 px : h3, texte, puis l'indication de prix en étiquette sapin sous un filet lin. La carte « Livraison locale » n'a pas de photo : à la place, un bloc papier de 240 px avec l'illustration du vélo fleuri (`src/assets/deco/velo-livraison.svg`, 300 × 240, couleurs de la palette, décorative), réduite sans déformation sur les cartes étroites. La branche C n'est plus utilisée.

### Éléments de décor (tous `aria-hidden="true"`)
- **Séparateur** : branche fleurie D (224 × 40) centrée entre deux filets lin qui prennent la largeur restante. Deux sur la page : avant « Nos bouquets et décors de mariage » et avant « Une envie de fleurs ? ».
- **Puces feuille** : SVG B en sauge, 18 × 12, décalé de 7 px vers le bas, `gap: 14px`.
- **Cartel** (légendes de la galerie) : « N° 01 » en étiquette 13 px sapin doux, puis la légende en Cormorant italique 500 (20 px, 23 px dès 900 px).
- **Guillemet d'avis** : « en Cormorant italique 600 64 px, pivoine pâle.

## La page, section par section

1. **Lien d'évitement** « Aller au contenu » (masqué, visible au focus) → `#contenu`.
2. **Bandeau démo** : fond sapin, Karla 13 px papier, centré, padding 9 / 16 px ; texte de `textes.md` § 0, lien « Voir le code » vers https://github.com/FrenchSimon/pistil-et-ronce (`rel="noopener noreferrer"`, nouvel onglet annoncé aux lecteurs d'écran), suivi d'une petite flèche oblique ↗ de 10 px (`aria-hidden`) qui signale que le lien sort du site. Sur mobile, sur deux lignes.
2 bis. **Bandeau de fermeture exceptionnelle** (ajouté le 12/12) : sous le bandeau démo, dans l'en-tête, sur toutes les pages, seulement quand il est activé dans Sanity et entre ses deux dates (heure de Paris). Fond lin, texte sapin (contraste AAA), Karla 15 px, interligne 1,5, centré, équilibré (`text-wrap: balance`), padding 10 px / marges latérales du site ; étiquette « Fermeture exceptionnelle : » en gras 700, puis le message (`textes.md` § 0 bis). Distinct du bandeau démo (sapin) et sans pivoine : ce n'est pas une action. Sur mobile, sur trois lignes environ. Aucun lien, aucune animation.
3. **En-tête** : filet lin en bas, hauteur 92 px (barre seule, sous le bandeau démo) ; logo à gauche (lien vers le haut de page) ; à droite le menu (Prestations, Réalisations, Avis, Nous trouver ; `gap: 32px`) puis le bouton secondaire « Commander » → `#contact` ; même bouton dans le menu mobile ouvert. **Sur l'accueil, l'en-tête est posé sur la photo de l'accroche** (modifié le 08/12) : la barre perd son filet (bord transparent, la hauteur reste 93 px) et passe au-dessus de l'accroche (`position: relative; z-index: 1`), ciblée par `.en-tete:has(~ #contenu #accroche)` ; les autres pages gardent l'en-tête papier et son filet. Sous 900 px : liens et bouton masqués, bouton menu 48 × 48 (bord sapin, rayon feuille 24 px, trois traits) qui doit ouvrir un vrai menu (`aria-expanded`) ; le bandeau démo reste visible en haut du menu ouvert.
4. **Accroche** (`#accroche`) (modifiée le 08/12) : **photo de fond plein cadre**, `accroche-fond-feuillage-bois.jpg` (guirlande d'églantier, de sureau et de graminées sur une table en bois, `docs/photos.md`), décorative (`alt=""`), image LCP non différée, AVIF/WebP de 640 à 2000 px. Texte centré (`textes.md` § 3) : h1, chapeau, boutons (principal « Commander un bouquet » → `#contact`, lien d'action « Voir nos réalisations » → `#realisations`), puis les 3 infos rapides en grille (`auto-fit, minmax(180px, 1fr)`, 760 px au plus) sous un filet lin, chacune avec une petite étiquette (Horaires, Livraison, Boutique). Hauteur `max(640px, min(92svh, 900px))` au moins. L'accroche remonte sous la barre de l'en-tête (`margin-top: -93px`, variable `--haut-barre`) ; un voile papier en dégradé couvre le haut pour garder le logo, le menu et le bouton « Commander » lisibles : papier 97 % en haut, 92 % au bas de la barre, transparent 167 px plus bas en bureau, 90 px plus bas sous 900 px (modifié le 08/12).
   - **Bureau (900 px et plus)** : la photo prend toute la largeur, au format de l'original (pas de `object-fit`), son bas se fond dans le papier par un masque (`#000 55 %` → transparent à 85 %), si bien que les infos rapides restent sur un fond uni. Le texte commence sous la guirlande, à la « couronne » : `clamp(236px, 24vw, 346px)` idéalement, bornée par la hauteur d'écran (`clamp(170px, min(24vw, 31svh), 346px)`) pour que le titre et le bouton restent visibles sur les portables peu hauts ; la photo remonte alors de la différence pour garder la guirlande au-dessus du titre. Voile papier derrière le texte : `radial-gradient(ellipse 56% 420px at 50% calc(couronne + 220px), papier 90 % jusqu'à 40 %, puis transparent)`.
   - **Sous 900 px** : la photo devient une bande en haut de section, `clamp(200px, min(72vw, 42svh), 520px)` de haut plus la barre de l'en-tête (93 px), recadrée en haut (`object-fit: cover`, `object-position: 50% 0`), dont les 140 derniers pixels se fondent dans le papier ; pas de voile. Le texte commence 64 px au-dessus du bas de la bande (88 px sous 684 px, valeur la plus haute qui garde le titre au-dessus de 3:1).
   - Contrastes AA mesurés de 320 × 640 à 1920 × 1080 (titre 3,60:1 au pire, chapeau, lien d'action et étiquettes au-dessus de 4,5:1 ; sur le voile de l'en-tête, logo et menu 8,2:1, bouton « Commander » 4,73:1). Seule limite : sous 600 px de haut environ, le bouton « Commander un bouquet » passe sous la ligne de flottaison.
   - Ancienne version (24/11 au 08/12) : deux colonnes, texte à gauche, photo `accroche-bouquet-kraft.jpg` dans un passe-partout papier clair avec sa légende ; cette photo ne sert plus qu'à l'image de partage.
5. **Bouquets, mariages et abonnements** (`#prestations`) : h2, puis 4 cartes (bouquets du jour, mariages et événements, abonnements entreprises, livraison locale) avec les photos `prestation-*.jpg`. Section pleine largeur sur fond papier opaque. Sous le prix de chaque carte, un lien d'action pivoine (`textes.md` § 4) vers `#contact`, qui présélectionne l'« Objet » du formulaire (`data-objet`) ; pas de bouton plein, pour respecter la règle d'un seul aplat pivoine par écran.
6. **Notre façon de faire** : bande papier clair entre deux filets lin ; h2 ; 3 points en puces feuille sur 3 colonnes (`auto-fit, minmax(240px, 1fr)`), le début en gras en Cormorant 600 22 px sur sa propre ligne (« De saison : »), la suite en Karla 17. Section conservée. Sous les 3 points, bouton secondaire « Calendrier des saisons » (`textes.md` § 5) qui ouvre au clic un popover natif, sans script : fenêtre centrée de 440 px au plus, fond papier clair, filet lin, ombre cadre ; titre h3 et bouton ✕ (44 × 44, rayon feuille) ; vrai `<table>` (mois en en-têtes `th scope="col"` avec leur nom complet pour les lecteurs d'écran, fleurs en `th scope="row"` Cormorant 600 18) ; pastilles de 12 px, pivoine pleine = en saison, filet lin = hors saison (10 px et cases de 15 px sous 400 px) ; légende Karla 14 sapin doux. Au survol d'une case (souris uniquement, `@media (hover: hover)`), la ligne et la colonne se teintent de lin, la fleur et le mois passent en pivoine (4,6:1 sur lin), les pastilles vides de la croix en sauge. Repris de la piste 07 « Calendrier des saisons » du canevas.
7. Séparateur.
8. **Nos bouquets et décors de mariage** (`#realisations`) : grille de 3 colonnes (2 sous 900 px), `gap: 40px 24px` ; ordre 1, 2, 3 / 4, 6 (sur 2 colonnes, seule photo en paysage) / 5, 7, 8 ; photos 440 px de haut (260 px sous 900 px), filet lin ; légende cartel, numérotée dans l'ordre d'affichage (N° 01 à N° 08). Sous 900 px, la photo en paysage n'occupe qu'une colonne (4 rangées de 2), recadrée sur le bouquet (`object-position: 66% 50%`). Texte alternatif = légende de `textes.md` § 6. Images différées. Sous la grille, centrés : une phrase en Cormorant italique 500 (23 à 28 px) et le bouton secondaire « Demander un devis » → `#contact`, Objet « Mariage ou événement » présélectionné.
9. **Ils nous ont fait confiance** (`#avis`) : bande papier clair entre deux filets lin ; 3 cartes (`figure` > `blockquote` + `figcaption` « **Claire M.**, bouquet d'anniversaire ») sur fond papier, filet lin, padding 26 px, en grille `auto-fit, minmax(250px, 1fr)` ; guillemet décoratif (`aria-hidden`) au-dessus de la citation (21 px sous 900 px), signature sous un filet lin en Karla 15 sapin doux, le nom en 600 sapin ; puis « Avis fictifs (démo). » en Karla italique 15 sapin doux ; dessous, « Lire tous nos avis sur Google » en Karla 600 avec la flèche ↗ des liens sortants, en texte simple suivi de l'étiquette « fictif » (sur un vrai site : lien vers la fiche Google en nouvel onglet, jamais de widget d'avis, qui chargerait un script tiers et des traceurs).
10. **Nous trouver** (`#nous-trouver`) : deux colonnes en `flex-wrap`. Gauche : h2, adresse (étiquette + texte), horaires dans un vrai `<table>` (`th scope="row"`, filets lin), accès, puis le lien d'action « Appeler la boutique » (`tel:+33261912407`, numéro ajouté pour les lecteurs d'écran). Droite : **plan statique** (aucune carte interactive, donc aucun piège clavier ni script tiers), 420 px de haut au moins, filet lin. Rendu depuis les données OpenStreetMap d'un quartier de Nantes, dans un style sur mesure en **niveaux de gris teintés de la palette** (sauf l'eau et la végétation, voir plus bas) : fond papier, îlots lin, rues papier clair, noms de rues en sapin doux ; seul élément de couleur, le repère pivoine (SVG G), posé en superposition. L'adresse étant fictive, le repère n'est posé sur aucune rue nommée et une légende l'indique : « Plan illustratif, adresse fictive. ». Attribution obligatoire « © contributeurs OpenStreetMap » (licence ODbL) en étiquette sous le plan. Export AVIF/WebP en plusieurs tailles, `alt` = l'adresse en clair, image différée. Réalisé avec `scripts/plan/` (voir `docs/stack.md`) : quartier de l'arrêt Commerce, îlots lin, rues papier clair, pelouses, parcs et bois en vert tendre `#C8D7B0` et eau en bleu-gris pâle `#BFD3DA` pour se repérer (seules couleurs hors palette, réservées au décor du plan, jamais en texte ; demandées le 24/11), ligne de tram en tirets sauge, noms de rues en Karla 600 21 px (16 px environ à l'affichage en bureau), arrêt « Tram Commerce » en sapin ; repère au cœur d'un îlot, à ~350 m de l'arrêt (5 min à pied). Cadre au format 6:5, 420 px de haut au moins : sur mobile, l'image est rognée (`object-fit: cover`) autour du repère, qui reste en place. Horaires : les plages ne se coupent jamais en fin de ligne. L'attribution est un lien vers openstreetmap.org/copyright (nouvel onglet annoncé, flèche ↗).
11. Séparateur.
12. **Une envie de fleurs ?** (`#contact`) : gauche (max 460 px) : h2, texte, coordonnées sous un filet lin (étiquette + valeur) : téléphone en lien `tel:+33261912407`, e-mail et Instagram en texte simple suivis d'une étiquette « fictif ». Droite : formulaire en grille de 2 colonnes au plus (`auto-fit, minmax(max(220px, 50% - 24px), 1fr)` ; en 3 colonnes, la date restait seule sur sa ligne) : Nom, E-mail ou téléphone, Objet (liste, chevron SVG ; dessinée dans la page avec `appearance: base-select` quand le navigateur le permet, fond papier clair, bord sapin doux, ombre cadre, coche pivoine), Date souhaitée (facultatif, pas avant aujourd'hui ; saisie jj/mm/aaaa et **calendrier sur mesure** ouvert par un bouton 44 × 44 dans le champ : fenêtre de 356 px au plus sous le champ, papier clair, bord sapin doux, ombre cadre ; mois en Cormorant 600 23 px entre deux boutons « feuille » ‹ › ; jours de la semaine en étiquette ; jours de 44 px, aujourd'hui en filet pivoine, jour choisi en aplat sapin à coins « feuille », jours passés estompés et non sélectionnables ; clavier : flèches, Début/Fin, Page préc./suiv. (Maj : année), Échap ; sans script, champ date natif), Message (pleine largeur), bouton principal « Envoyer ». Validation au clic sur « Envoyer » : message sous chaque champ en erreur (icône ! + texte brique, `aria-invalid`, `aria-describedby`), focus sur le premier champ en erreur, message mis à jour pendant la saisie. À l'envoi valide : `preventDefault`, aucun envoi, formulaire vidé, message de démo de `textes.md` § 9 dans une zone `role="status"` / `aria-live="polite"` (fond papier clair, bord sapin doux). Sans script, `method="dialog"` garantit qu'aucune donnée ne part.
13. **Pied de page** : posé dessus, une lisière fleurie (`champ-fleuri-lisiere-footer.svg`, 1440 × 76, traits sauge, pivoine pâle et lin), pleine largeur, 76 px de haut au moins, recadrée au centre sur mobile ; fond sapin, texte papier ; à gauche « Pistil & Ronce » (Cormorant 600 30, esperluette papier) et « Fleuriste à Nantes » ; à droite Mentions légales · Confidentialité ; en bas, sous un filet sapin doux, « Site réalisé par Simon Dabin, boutique fictive. ».

Repères pour la mise en page : la page fait environ 6 400 px de haut en 1 440 px de large, et 10 400 px en 390 px.

## Tracés SVG à réutiliser

Couleurs en dur = valeurs de la palette ; à remplacer par `currentColor` ou des variables si besoin.

### A · Branche du logo (176 × 23, trait sapin via `currentColor`)
```html
<svg width="176" height="23" viewBox="0 0 360 46" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display: block; margin: 1px 0 1px"><path d="M26 24 C90 10 140 36 180 24 C220 12 272 36 334 20"></path><path d="M0 0 Q7.5 -5.5 15 0 Q7.5 5.5 0 0 Z M2 0 L12 0" transform="translate(66.2 19.7) rotate(-48.2)"></path><path d="M0 0 Q7.5 -5.5 15 0 Q7.5 5.5 0 0 Z M2 0 L12 0" transform="translate(112.0 23.2) rotate(55.3)"></path><path d="M0 0 Q7.5 -5.5 15 0 Q7.5 5.5 0 0 Z M2 0 L12 0" transform="translate(154.8 27.3) rotate(-47.9)"></path><path d="M0 0 Q7.5 -5.5 15 0 Q7.5 5.5 0 0 Z M2 0 L12 0" transform="translate(205.4 20.5) rotate(47.2)"></path><path d="M0 0 Q7.5 -5.5 15 0 Q7.5 5.5 0 0 Z M2 0 L12 0" transform="translate(248.8 23.5) rotate(-42.5)"></path><path d="M0 0 Q7.5 -5.5 15 0 Q7.5 5.5 0 0 Z M2 0 L12 0" transform="translate(294.6 25.6) rotate(45.9)"></path><path d="M89.9 20.8 l-2.3 -3.9"></path><path d="M135.6 26.1 l-2.9 3.4"></path><path d="M189.8 21.8 l-2.0 4.0"></path><path d="M227.8 21.5 l-2.3 -3.9"></path><path d="M271.0 25.3 l-2.8 3.5"></path><path d="M315.7 23.7 l-2.0 4.0"></path></svg>
```

### B · Petite feuille (bouton principal, puces)
```html
<svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M1 6 Q9 -1 17 6 Q9 13 1 6 Z M3 6 H14"></path></svg>
```

### C · Branche de la carte « Livraison locale » (260 × 200)
```html
<svg width="260" height="200" viewBox="0 0 260 200" fill="none" stroke="#8A9A7B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M14 186 C40 150 70 128 110 112 C150 96 182 70 204 40 C214 26 226 16 244 10"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(24.8 172.2) rotate(-97.9)" fill="#E6DECF"></path><path d="M34.8 161.1 l1.4 4.8"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(45.7 150.6) rotate(6.5)" fill="#E6DECF"></path><path d="M57.2 141.1 l-4.6 -2.0"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(69.9 132.3) rotate(-80.5)" fill="#E6DECF"></path><path d="M82.3 125.0 l-0.1 5.0"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(96.0 118.0) rotate(23.1)" fill="#E6DECF"></path><path d="M109.4 112.2 l-4.0 -3.1"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(123.5 106.1) rotate(-73.6)" fill="#E6DECF"></path><path d="M136.8 99.1 l-0.0 5.0"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(149.5 91.4) rotate(14.7)" fill="#E6DECF"></path><path d="M161.8 82.7 l-4.7 -1.9"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(173.4 73.3) rotate(-89.3)" fill="#E6DECF"></path><path d="M184.4 62.9 l1.3 4.9"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(194.5 51.9) rotate(-1.5)" fill="#E6DECF"></path><path d="M204.0 40.0 l-5.0 -0.5"></path><path d="M0 0 Q9.0 -7 18 0 Q9.0 7 0 0 Z M2 0 L15 0" transform="translate(213.6 28.5) rotate(-93.0)" fill="#E6DECF"></path><path d="M225.2 19.0 l0.3 5.0"></path><g fill="#D0A0A2" stroke="none"><circle cx="240.7" cy="6.1" r="3.4"></circle><circle cx="246.3" cy="6.1" r="3.4"></circle><circle cx="243.5" cy="1.3" r="3.4"></circle><circle cx="243.5" cy="10.9" r="3.4"></circle><circle cx="237.9" cy="10.9" r="3.4"></circle><circle cx="249.1" cy="10.9" r="3.4"></circle><circle cx="246.3" cy="15.7" r="3.4"></circle></g></svg>
```

### D · Séparateur (224 × 40, élargi de 4 px pour ne pas rogner la fleur)
```html
<svg width="224" height="40" viewBox="0 0 224 40" fill="none" stroke="#8A9A7B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M10 22 C60 12 110 30 160 20 C180 16 196 18 210 22"></path><path d="M0 0 Q8.0 -6 16 0 Q8.0 6 0 0 Z M2 0 L13 0" transform="translate(29.5 19.4) rotate(-52.1)" fill="#E6DECF"></path><path d="M46.8 18.9 l-2.3 3.9"></path><path d="M0 0 Q8.0 -6 16 0 Q8.0 6 0 0 Z M2 0 L13 0" transform="translate(63.2 19.4) rotate(51.3)" fill="#E6DECF"></path><path d="M80.5 20.6 l-1.9 -4.0"></path><path d="M0 0 Q8.0 -6 16 0 Q8.0 6 0 0 Z M2 0 L13 0" transform="translate(97.0 21.9) rotate(-43.9)" fill="#E6DECF"></path><path d="M114.2 22.9 l-2.4 3.8"></path><path d="M0 0 Q8.0 -6 16 0 Q8.0 6 0 0 Z M2 0 L13 0" transform="translate(131.5 23.1) rotate(46.3)" fill="#E6DECF"></path><path d="M148.0 21.9 l-2.7 -3.6"></path><path d="M0 0 Q8.0 -6 16 0 Q8.0 6 0 0 Z M2 0 L13 0" transform="translate(165.3 19.1) rotate(-56.6)" fill="#E6DECF"></path><path d="M182.2 17.8 l-2.3 3.9"></path><path d="M0 0 Q8.0 -6 16 0 Q8.0 6 0 0 Z M2 0 L13 0" transform="translate(199.1 19.4) rotate(58.4)" fill="#E6DECF"></path><path d="M210.0 22.0 l-1.1 -4.3"></path><circle cx="209.8" cy="14.9" r="5.2" fill="#FBF8F2"></circle><circle cx="216.4" cy="19.8" r="5.2" fill="#FBF8F2"></circle><circle cx="213.9" cy="27.6" r="5.2" fill="#FBF8F2"></circle><circle cx="205.7" cy="27.6" r="5.2" fill="#FBF8F2"></circle><circle cx="203.1" cy="19.8" r="5.2" fill="#FBF8F2"></circle><circle cx="209.78984975" cy="21.9401505" r="2.2" fill="#D0A0A2" stroke="none"></circle></svg>
```

### E · Branche gravée du pied de page
Retirée le 25/11, remplacée par la lisière fleurie posée sur le pied de page (voir § Pied de page).

### F · Ronces de l'accroche
Retirées le 25/11, remplacées par un champ fleuri, lui-même retiré le 29/11 (voir § Accroche).

### G · Repère du plan (40 × 52)
```html
<svg width="40" height="52" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 50 C20 50 4 30 4 19 A16 16 0 0 1 36 19 C36 30 20 50 20 50 Z" fill="#A3404F"></path><circle cx="20" cy="19" r="6" fill="#F4EFE6"></circle></svg>
```

## Décisions prises (24/11)

- Erreurs de formulaire : rouge brique distinct de la pivoine.
- Plan : image statique, style sur mesure en niveaux de gris.
- Section « Notre façon de faire » : conservée.
- Surtitre « Fleuriste à Nantes » et légende de la photo d'accroche : ajoutés à `textes.md` (v1.2).
- Mot-symbole du logo : vectorisé (`contenu/logo/`).

## Décisions prises (08/12)

- Accroche plus impactante : photo de fond plein cadre, choisie parmi 240 photos Unsplash (14 mises en situation avec le titre). Retenue : la guirlande d'églantier et de sureau, dont le bois libre accueille le texte ; l'églantier est une rose sauvage, cousine de la ronce. Écartées : champs de cosmos, pivoines et roses sur fond clair, très réussis mais moins liés au nom.
- Légende de la photo d'accroche retirée (`textes.md` v1.13).
- En-tête posé sur la photo de l'accroche (piste A), choisi parmi 3 pistes comparées sur une page locale : B, la photo qui naît du papier sous un en-tête inchangé, plus sobre ; C, un en-tête en verre dépoli, plus « application » qu'herbier. La guirlande n'est plus coupée net, et l'accroche remonte de 93 px.
- Bouton « Commander » de l'en-tête : essayé en aplat pivoine, puis revenu en secondaire (contour pivoine). La règle d'un seul aplat pivoine par écran reste sans exception.
