# Recette qualité — Pistil & Ronce

> Étape 6 de la roadmap. Recette du 25/11/2026 sur le site construit (`npm run build`), servi en local avec les en-têtes de `vercel.json` et la compression Brotli, comme sur Vercel.
> Outils : axe-core 4, Lighthouse 12, Playwright avec Google Chrome 150. Captures de 320 à 1920 px en local (`.playwright-mcp/recette/`, hors du dépôt).

## Synthèse

| Domaine | Critère | Résultat | Statut |
|---|---|---|---|
| Accessibilité | axe (WCAG 2.0, 2.1, 2.2 AA et bonnes pratiques), 3 pages + formulaire en erreur et envoyé | 0 violation (2 corrigées) | ✅ |
| Accessibilité | Lighthouse | 100 sur les 3 pages | ✅ |
| Accessibilité | Clavier : ordre, focus visible, élément focalisé à l'écran | 30 arrêts sur l'accueil, focus visible partout, aucun piège | ✅ |
| Accessibilité | Contrastes du texte posé sur image (accroche, navigation) | Mesurés au pixel : 5,4:1 au minimum | ✅ |
| Accessibilité | Formulaire | Erreurs reliées aux champs (`aria-describedby`, `aria-invalid`), focus sur le premier champ en erreur, message de démo annoncé (`aria-live="polite"`) | ✅ |
| Accessibilité | `prefers-reduced-motion` | Aucune animation ni transition, aucun contenu laissé invisible | ✅ |
| Accessibilité | VoiceOver (macOS, Safari) | Lien d'évitement, titres et repères au rotor, libellés, erreurs annoncées, calendrier, message de démo lu, photos annoncées une fois | ✅ |
| Performance | Lighthouse mobile, accueil (3 passes) | 96 · 98 · 97 ; LCP 2,1 à 2,4 s ; CLS 0 ; TBT 0 ms | ✅ |
| Performance | Lighthouse bureau, accueil (3 passes) | 99 · 100 · 99 ; LCP 0,6 s ; CLS 0 (0,109 avant correction) | ✅ |
| Performance | Lighthouse mobile, mentions légales | 99 ; LCP 1,7 s | ✅ |
| Performance | Poids de l'accueil | 236 Ko transférés en mobile | ✅ |
| SEO | Lighthouse | 66 : seul l'audit « page indexable » échoue, à cause du `noindex` voulu | ✅ |
| SEO | Un `h1` par page, titres hiérarchisés, `title`, `meta description`, `lang="fr"`, `noindex` | Conformes sur les 3 pages | ✅ |
| Responsive | 320, 375, 768, 1024, 1440, 1920 px, 3 pages | Aucun débordement horizontal | ✅ |
| Zoom | Chrome, 110 à 200 % (fenêtres de 1280 × 800 et 1440 × 900) et 400 % (1280 × 800), 3 pages | Aucun débordement, aucun texte coupé ; menu, calendriers et carrousel utilisables au clavier | ✅ |
| Zoom | Firefox (120, 133 %) et zoom du texte seul (jusqu'à 200 %) | Testés à la main par Simon Dabin, sans défaut | ✅ |
| Navigateurs | Chrome | Testé | ✅ |
| Navigateurs | Firefox, Safari, iOS, Android | Testés à la main (Playwright ne prend plus en charge Firefox ni WebKit sous macOS 12) | ✅ |
| Sécurité | `npm audit` | 0 faille | ✅ |
| Sécurité | CSP stricte | Aucune violation sur les 3 pages ni sur le formulaire ; un style injecté par test est bien bloqué | ✅ |
| Sécurité | Liens externes | Tous en `rel="noopener noreferrer"` | ✅ |
| Sécurité | Note securityheaders.com (production) | A+ | ✅ |
| Fiction | Données structurées, liens, coordonnées | Téléphone du bloc 02 61 91 réservé à la fiction, `pistil-et-ronce.fr` non enregistré, JSON-LD signalé comme fictif (`disambiguatingDescription`), aucun lien vers une vraie boutique | ✅ |

## Corrections faites pendant la recette

1. **Bouton « Revenir en haut » hors repère** (axe `region`) : déplacé dans le pied de page.
2. **Légendes de la galerie lues deux fois** (axe `image-redundant-alt`) : le texte alternatif reprend la légende, la légende est masquée aux lecteurs d'écran.
3. **Décalage au chargement des polices** (CLS 0,109 en bureau, au-dessus du seuil de 0,1) : polices de repli ajustées aux métriques de Cormorant Garamond et de Karla. CLS ramené à 0.

## Points relevés, sans correction

- **Feuilles de style bloquantes** (2 fichiers, ~170 ms estimés en mobile) : les intégrer dans la page imposerait `unsafe-inline` ou des empreintes dans la CSP. Le score mobile reste ≥ 95, on garde la CSP stricte.
- **Taille du DOM** (avertissement Lighthouse) : vient des illustrations SVG du champ fleuri. Sans effet mesurable (TBT 0 ms).
- **Liens de la page Mentions légales hauts de 20 px** : ce sont des liens dans le texte, exemptés par le critère 2.5.8 (taille des cibles), et axe ne relève rien.
- **Mesures locales** : elles sont plus favorables que le réseau réel. À confirmer sur l'URL de production (étape 7).

## Zoom du navigateur

Tests du 29/11/2026 dans Chrome 150 avec Playwright, puis dans Firefox à la main. Dans Chrome, un zoom de Z % sur une fenêtre L × H donne la même mise en page qu'une fenêtre de (L ÷ Z) × (H ÷ Z) : 200 % sur 1280 × 800 se teste donc à 640 × 400, et 400 % à 320 × 200.

| Zoom | Fenêtre 1280 × 800 | Fenêtre 1440 × 900 | Résultat |
|---|---|---|---|
| 110 % | 1164 × 727 | 1309 × 818 | ✅ |
| 125 % | 1024 × 640 | 1152 × 720 | ✅ |
| 150 % | 853 × 533 | 960 × 600 | ✅ |
| 175 % | 731 × 457 | 823 × 514 | ✅ |
| 200 % | 640 × 400 | 720 × 450 | ✅ |
| 400 % (WCAG 1.4.10) | 320 × 200 | — | ✅ |

- **Mise en page :** sur les 3 pages et à chaque niveau, aucun débordement horizontal, aucun élément qui dépasse, aucune image sans dimensions ; captures relues à 200 et 400 % sans texte coupé ni chevauché.
- **Ce qui s'ouvre :** à 175, 200 et 400 %, le menu mobile et le calendrier des saisons tiennent dans la fenêtre et défilent ; tous leurs liens s'atteignent au clavier ; Échap les ferme. Le calendrier de date, plus haut que la fenêtre à 400 %, suit le défilement de la page : mois, flèches et jours viennent à l'écran quand ils prennent le focus.
- **Point relevé, sans correction :** à 400 %, après Échap dans le calendrier de date, le bouton « Choisir une date » reprend le focus en n'étant visible que sur 13 px de ses 44. Le critère 2.4.11 (focus non masqué) n'interdit qu'un élément entièrement caché.
- **Firefox, à la main :** niveaux 120 et 133 % (absents de Chrome) et zoom du texte seul jusqu'à 200 % (WCAG 1.4.4) testés le 29/11 par Simon Dabin, sans défaut.

## En production

Mesures du 25/11/2026 sur https://pistil-et-ronce.vercel.app, avec PageSpeed Insights (Lighthouse 13.6, serveurs de Google) :

| Appareil | Performance | Accessibilité | Bonnes pratiques | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile (Moto G Power, 4G lente) | 100 | 100 | 100 | 66 (`noindex`) | 1,1 s | 1,1 s | 0 ms | 0 |
| Bureau | 100 | — | — | — | 0,3 s | 0,4 s | 0 ms | 0,003 |

- **securityheaders.com :** A+.
- **En-têtes HTTP :** identiques à `vercel.json`, `X-Robots-Tag: noindex` compris ; http redirigé vers https (308) ; fichiers `/_astro/` en cache un an (`immutable`).
- **Pages :** accueil et mentions légales en 200, adresse inconnue en 404 avec la page « fanée ».
- **Partage :** image Open Graph servie en 1200 × 630.
- **Données réelles (Chrome UX Report) :** aucune, faute de trafic suffisant.
