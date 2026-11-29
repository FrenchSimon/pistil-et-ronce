---
name: fusionner-pr
description: Fusionne une pull request de Pistil & Ronce dans main quand l'utilisateur le demande explicitement pour cette PR (« fusionne la PR 34 », « tu peux merger ») - vérifie l'état de la PR et les checks Vercel, fusionne en commit de fusion, met main à jour, contrôle le déploiement de production, puis propose le nettoyage des branches fusionnées seulement quand elles sont 10, sans l'exécuter. Pas pour ouvrir une PR ou y pousser (controles-pr), ni pour un accord de push ou une validation de livrable.
---

# Fusionner une PR

La règle qui décide entre commit direct et PR est dans `AGENTS.md` (« Commit direct ou pull request »). Ce skill ne couvre que la fusion et le nettoyage.

## 1. Accord

- Ne fusionner que sur une demande explicite pour **cette** PR. « ok pour pousser », « je valide » (livrable) ou un accord donné pour une autre PR ne suffisent pas : demander.
- Plusieurs PR ouvertes (`gh pr list`) : demander laquelle.

## 2. Vérifier avant de fusionner

```bash
gh pr view <N> --json state,isDraft,baseRefName,headRefName,mergeable,mergeStateStatus
gh pr checks <N>
```

Attendu : `OPEN`, pas en brouillon, base `main`, `MERGEABLE`, `CLEAN`, check `Vercel` en `pass`. Si la PR porte une étape, le livrable a été validé (commit `docs:` de `cloturer-etape` présent).

Sinon : s'arrêter et dire ce qui bloque. En cas de conflit, proposer de mettre la branche à jour avec `main` ; ne pousser qu'avec accord. Jamais `--admin`, jamais de check contourné.

## 3. Fusionner

`gh pr merge <N> --merge` : commit de fusion, comme le reste de l'historique. Jamais `--delete-branch`, ni `--squash` ou `--rebase` sans demande.

## 4. Après la fusion

- `git switch main && git pull --ff-only`.
- Déploiement de production : `gh api repos/FrenchSimon/pistil-et-ronce/commits/main/status --jq .state` doit valoir `success` (si `pending`, revérifier plus tard). Si la PR touche le site, contrôler https://pistil-et-ronce.vercel.app.
- Journal du portfolio : si la PR porte une décision importante hors étape (outillage, règle de travail, choix technique), et que `cloturer-etape` ne l'a pas déjà notée, ajouter une ligne au tableau « Journal des décisions » de `~/Local Sites/portfolio/ROADMAP.md` :
  `| AAAA-MM-JJ | Pistil & Ronce : <décision> (PR #N) | <raison, ce qui a été écarté> |`.
  Ce dossier est hors du dépôt : rien à commiter ici.

## 5. Nettoyage : seulement à partir de 10 branches fusionnées

Compter les branches encore présentes, en local ou sur GitHub (un même nom compte une fois), dont la PR a été fusionnée. Pas `git branch --merged` : une branche tout juste créée depuis `main` y passerait pour fusionnée.

```bash
git fetch --prune
{ gh pr list --state merged --limit 500 --json headRefName --jq '.[].headRefName' | sort -u; { git branch --format='%(refname:short)'; git branch -r --format='%(refname:lstrip=3)'; } | grep -vx 'main\|HEAD' | sort -u; } | sort | uniq -d
```

- **Moins de 10** : ne rien proposer, ne rien supprimer. Les garder telles quelles.
- **10 ou plus** : lister ces branches et demander : « 10 branches fusionnées attendent : je les supprime en local et sur GitHub ? ». Seulement après un oui explicite, pour chacune :

```bash
git branch -d <branche>             # -d refuse une branche non fusionnée : ne jamais passer à -D sans accord
git push origin --delete <branche>  # seulement si elle existe encore sur GitHub
```

Une branche **non** fusionnée n'entre jamais dans le compte et n'est jamais supprimée sans demande qui la nomme.

## 6. Compte rendu

Deux lignes : PR fusionnée et état du déploiement, puis le nombre de branches fusionnées en attente (« N/10 ») ou la question du nettoyage.
