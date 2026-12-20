# Conventions : DeepMine

## 1. Langue (et langage du code)

| Élément | Langue |
|---|---|
| Échanges, documentation, commentaires de revue | Français |
| Code, identifiants, noms de fichiers | Anglais |
| Textes affichés au joueur | Français d'abord, i18n prévue |

## 2. Nommage

| Type | Convention | Exemple |
|---|---|---|
| Fichiers | camelCase ou kebab-case | `game.js`, `hud-fx.js` (code réel : JavaScript) |
| Types | PascalCase | `GameState` |
| Fonctions et variables | camelCase | `computeProduction` |
| Constantes | SCREAMING_SNAKE | `TICK_RATE_HZ` |
| Champ de sauvegarde | camelCase, versionné | `saveVersion` |

## 3. Règles de la logique pure (`core/`)

- Aucun import du moteur, du DOM ou d'une API système.
- Fonctions sans effet de bord : `(état, entrée) → nouvel état`.
- Aléatoire injecté (graine), jamais `Math.random()` direct.
- Temps injecté, jamais `Date.now()` direct dans `core/`.

## 4. Tests

| Niveau | Cible | Obligatoire |
|---|---|---|
| Unitaire | `core/` : production, coûts, prestige, hors-ligne | Oui |
| Migration | `save/` : chaque `saveVersion` | Oui dès qu'un format change |
| Manuel | Rendu sur appareil réel | Avant chaque fin de phase |

## 5. Sauvegarde

- Tout changement de format incrémente `saveVersion`.
- Une migration par version, jamais de modification silencieuse.
- Test de migration ajouté dans la même PR.

## 6. Git et livraison

| Règle | Détail |
|---|---|
| Branche principale | `main`, protégée |
| Branches | `feat/…`, `fix/…`, `docs/…` |
| Commits | Messages courts, impératif, en anglais |
| Pull request | Toute publication passe par une PR sur `main` du dépôt (la fusion déclenche le déploiement Pages) |
| Revue | Liste de contrôle : tests verts, `saveVersion` à jour, cibles 44 px |

## 7. Méthode de travail

```
1. Plan proposé et validé
2. Code et tests
3. Explication : ce qui a été fait et pourquoi
4. Mise à jour de ROADMAP.md
```

## 8. Règles propres au projet (2026-12-20)

| Règle | Détail |
|---|---|
| Code en JavaScript | Modules ES, pas de TypeScript pour l'instant |
| Économie | Toute modif : mettre à jour `docs/BALANCE.md` et remesurer avec `node app/tests/sim-fast.mjs` (cible P1 ≈ 30 min, remontée ≈ 2 h) |
| Sauvegarde | Nouveau champ ou format : `SAVE_VERSION` + migration + test dans `tests/save.test.js` |
| Assets | Ne jamais supprimer un asset : on archive. Nouveau rendu dans un nouveau dossier (`v5-…`), repli sur l'ancien si l'image manque |
| Rôles | Un fil par métier (dev, game designer, DA, UI, publication) ; chacun reste dans son périmètre |
| Docs | Le code fait foi. Après chaque version : mettre à jour HANDOFF, BALANCE et DECISIONS |
