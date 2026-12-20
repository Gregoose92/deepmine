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
| Pull request | Créée uniquement sur demande explicite |
| Revue | Liste de contrôle : tests verts, `saveVersion` à jour, cibles 44 px |

## 7. Méthode de travail

```
1. Plan proposé et validé
2. Code et tests
3. Explication : ce qui a été fait et pourquoi
4. Mise à jour de ROADMAP.md
```
