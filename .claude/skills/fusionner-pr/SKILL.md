---
name: fusionner-pr
description: Fusionne une pull request de Pistil & Ronce dans main quand l'utilisateur le demande explicitement pour cette PR (« fusionne la PR 34 », « tu peux merger ») - vérifie l'état de la PR et les checks Vercel, fusionne en commit de fusion, met main à jour, contrôle le déploiement de production, puis propose le nettoyage de la branche sans l'exécuter. Pas pour ouvrir une PR ou y pousser (controles-pr), ni pour un accord de push ou une validation de livrable.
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

## 5. Proposer le nettoyage, sans l'exécuter

Lister la branche fusionnée, en local (`git branch --merged main`) et sur GitHub (`git ls-remote --heads origin`), puis demander : « Je supprime `<branche>` en local et sur GitHub ? ». Seulement après un oui explicite pour ces branches :

```bash
git branch -d <branche>             # -d refuse une branche non fusionnée : ne jamais passer à -D sans accord
git push origin --delete <branche>
```

## 6. Compte rendu

Deux lignes : PR fusionnée et état du déploiement, branches supprimées ou en attente de réponse.
