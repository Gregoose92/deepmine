# Architecture : DeepMine

> Réécrit le 2026-12-20 à partir du code (sauvegarde v13).

## 1. Principe

La logique de jeu est **pure** (`core/game.js`) : aucun DOM, aucun canevas, aucun `Math.random` (graine dans l'état), aucun `Date.now`. Le rendu, l'interface et la sauvegarde dépendent d'elle, jamais l'inverse. Changer de moteur ne doit pas réécrire les équations.

## 2. Couches

```
┌────────────────────────────────────────────────────┐
│ INTERFACE     app/index.html + app/src/app/main.js │ HUD, boutique (4 onglets), bannières,
│                                                    │ modale hors-ligne, entrées tactiles
├────────────────────────────────────────────────────┤
│ RENDU         app/src/render/                      │ view.js (grille, hit-test),
│                                                    │ hud-fx.js (jauge, effets), theme.js
├────────────────────────────────────────────────────┤
│ BOUCLE        main.js : requestAnimationFrame      │ accumulateur → tick() tous les 0,1 s
│                                                    │ file d'actions bornée (64)
├────────────────────────────────────────────────────┤
│ LOGIQUE PURE  app/src/core/game.js                 │ état, dégâts, tirages, achats, trésors,
│                                                    │ événements, succès, remontée, hors-ligne
├────────────────────────────────────────────────────┤
│ SAUVEGARDE    app/src/save/save.js                 │ version, migrations, validation, copies
└────────────────────────────────────────────────────┘
```

| De | Vers | Autorisé |
|---|---|---|
| `app/` | `core/`, `save/`, `render/` | Oui |
| `render/` | `core/` | Oui |
| `save/` | `core/` (`rebuildRows`) | Oui |
| `core/` | rien | Aucune dépendance |

## 3. Boucle de temps

- `TICK_SEC = 0,1 s`. Le rendu tourne à la fréquence de l'écran, la logique avance par pas fixes.
- Entrées (tap, achats, boosts) : mises en file puis appliquées via `applyAction(state, action)`.
- `tick(state)` renvoie ce qui s'est passé (coups des mineurs, tableaux cassés, pépites, trésors, jalons, objectifs) pour que le rendu l'anime.
- Mineurs : leurs dégâts s'accumulent dans `minerAcc` et partent **par paquets** (un coup prend tout le dégât disponible, plafonné aux PV de la case). Sans ça, la simulation et les téléphones ralentissaient avec des centaines de mineurs.
- Une erreur dans une image est journalisée et la boucle continue.

## 4. État et aléatoire

- Tout l'état est un objet JSON sérialisable (`createState`). Aucune donnée dérivée n'est sauvegardée (skins, couche, stade, capacités se recalculent).
- Aléatoire : `nextRandom(state)` (mulberry32 sur `state.seed`). Une même graine rejoue la même partie, ce qui rend les tests et la simulation déterministes.

## 5. Nombres

- Valeurs en `number` (précis jusqu'à ~9e15). `core/bignum.js` fournit `fmt()` : K, M, B, T puis `1,2e15`, et `0` pour une valeur non finie.
- Avant que les nombres dépassent 1e15 (phase 2) : passer à break_infinity.js.

## 6. Sauvegarde

```json
{ "saveVersion": 13, "savedAt": "2026-12-20T07:00:00.000Z", "state": { "...": "..." } }
```

| Élément | Règle |
|---|---|
| Stockage | `localStorage` |
| Clé principale | `deepmine` |
| Copie de secours | `deepmine.backup` : la sauvegarde lisible précédente |
| Copies horaires | `deepmine.bak.0` à `.2` (une par heure, 3 en rotation), horodatage `deepmine.bak.t` |
| Écriture | Toutes les 5 s et quand l'app passe en arrière-plan (`visibilitychange`) |
| Validation | Un nombre non fini ou `null` est refusé, avant et après migration. Un état invalide n'est pas écrit |
| Chargement | Essaie la principale, puis la copie de secours, puis les copies horaires |
| Migrations | `migrations[v]` transforme v en v+1, en chaîne depuis v1. Version future : refusée |

| Version | Ajout |
|---|---|
| 2 | Grille de cailloux |
| 3 | Pioche, cristaux, objectifs, `lastSeen` |
| 6 | Brut → cuivre, foreuses → mineurs (fin de l'argent) |
| 8 | Grille 6 × 8 (tableau régénéré) |
| 9 | Améliorations E1 à E4 |
| 10 | Trésors, musée, gemmes, reliques, rune |
| 11 | Options v4/v5, boosts, succès, autoclick, tunnelier |
| 12 | Profondeur : jalons, bonus 100 m, événements, taupe (pas de récompense rétroactive) |
| 13 | Types de mineurs : T1 à T8, `capT` (recharges du Forage et du Coup d'équipe) |

## 7. Hors-ligne

Au lancement, si la dernière visite date de plus d'une minute : `offline(state, écart)` ajoute `dégâts/s des mineurs × min(écart, plafond) × multiplicateur` en minerais, sans casser de cailloux (donc sans profondeur, trésors ni filons). Plafond : 8 h, 12 h avec le nœud 6. Une modale affiche le gain.

## 8. Build et déploiement

| Où | Quoi |
|---|---|
| Copie de travail (`/mnt/project-files/deepmine/app/`) | Site statique + `package.json` minimal (`npm test`, `build` = vérification de syntaxe + tests) |
| Dépôt `gregoose92/deepmine` | `package.json` racine (Vite 6), `vite.config.js` (`root: 'app'`, `base: '/deepmine/'`, `publicDir: 'public'`, sortie `dist/`), workflow `.github/workflows/pages.yml` |
| Assets | Chargés par URL (`assets/...`) : ils doivent être dans `app/public/assets/` du dépôt pour être copiés dans `dist/` |

## 9. Choix techniques

| Sujet | Choix | Raison |
|---|---|---|
| Moteur | Canvas 2D nu | Suffisant, léger. Phaser seulement si besoin plus tard |
| Langage | JavaScript, modules ES | Pas de compilation. TypeScript possible plus tard |
| Tests | `node --test` | Aucune dépendance |
| PWA | `manifest.webmanifest` + `sw.js` (cache de l'app versionné par `VERSION`, ne touche jamais la sauvegarde) + CSP dans `index.html` | Installable, fonctionne hors connexion, mise à jour contrôlée |
| Native | Capacitor en phase 4 | Même code web |
