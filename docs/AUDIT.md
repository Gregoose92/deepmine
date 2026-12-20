# Audit DeepMine : sécurité et bugs

Date : 2026-12-20 · Périmètre : `app/` (copie de travail), workflow et dépôt `gregoose92/deepmine`, docs.
Mode : lecture seule. Aucun fichier de code modifié. Seul ce rapport est écrit.

## 1. Résumé

Le jeu n'a pas de backend, pas de compte, pas de paiement : la surface d'attaque est quasi nulle. Les risques réels sont **la robustesse de la sauvegarde** (une valeur invalide peut être sauvegardée et ne jamais être récupérée) et **la fiabilité de la PWA** (pas de manifeste, pas de service worker, pas de CSP).

Tests : `node --test` → **31/31 passent**. Simulation (seed 1234) : P1 30,5 min, P2 56,5 min, P3 1,70 h, premier prestige 1,75 h. `npm audit` sur le dépôt → **0 vulnérabilité**. Aucun secret dans le dépôt.

### Top 5 des risques

| # | Gravité | Risque | Où |
|---|---|---|---|
| 1 | Haute | Une sauvegarde JSON valide mais avec des valeurs `null`/`NaN` est acceptée et écrase la bonne donnée | `save/save.js:139-156`, `:169` |
| 2 | Haute | La copie de secours est réécrite toutes les 5 s : elle ne protège que d'une seule étape et peut contenir la même corruption | `save/save.js:159-170`, `app/main.js:394-398` |
| 3 | Haute | Une exception dans `frame()` arrête la boucle `requestAnimationFrame` pour toujours : écran figé sans recovery | `app/main.js:390`, `:442-444` |
| 4 | Haute | `buyUpgrade` accepte l'achat si le portefeuille vaut `NaN` (comparaison toujours fausse) | `core/game.js:344` |
| 5 | Moyenne | PWA incomplète : aucun `manifest`, aucun service worker, donc ni installation hors-ligne ni mise à jour contrôlée du cache. La doc parle pourtant de « cache de la PWA » | `app/index.html`, `app/public/` |

## 2. Sécurité

| # | Gravité | Point | Preuve | Correctif proposé |
|---|---|---|---|---|
| S1 | Moyenne | Pas de validation du schéma de sauvegarde : tout JSON à `saveVersion` correct est accepté. `JSON.stringify(NaN)` produit `null`, qui passe la lecture | `save.js:139-141` (`deserialize`), `:146-156` | Valider après migration : chaque nombre `Number.isFinite` et ≥ 0, `wallet`/`up`/`relics` présents, types contrôlés. Si invalide, passer à la copie suivante |
| S2 | Basse | Triche triviale : éditer `localStorage` (portefeuille, `up`, diamants). Sans classement ni cloud, l'impact se limite au joueur lui-même | `save.js:146` | Ne rien faire pour l'instant. Revoir si D4 (sync cloud) ou un classement arrivent : là, la validation serveur devient nécessaire |
| S3 | Basse | Pas de CSP ni de `<meta http-equiv="Content-Security-Policy">` dans `index.html`. Le jeu ne charge que des ressources locales, donc risque faible | `app/index.html` | Ajouter une CSP stricte : `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'` |
| S4 | Basse | `innerHTML` avec des données statiques (noms, effets de la boutique). Pas d'entrée utilisateur dans le HTML aujourd'hui. Risque si un jour un nom vient de la sauvegarde | `app/src/app/main.js:296` (`setIfChanged`), `:282-292` | Garder ; si des données de la sauvegarde sont un jour affichées, passer par `textContent` |
| S5 | Basse | Chargement des assets : tous en chemins relatifs (`assets/...`), aucune URL externe. Repli sur SVG si PNG absent | `render/theme.js:24-27`, `main.js:31-35` | Rien à faire. Bien |
| S6 | Basse | Workflow Pages : `permissions` minimales (`contents: read`, `pages: write`, `id-token: write`), `npm ci` avec lock. Actions épinglées par tag majeur, pas par SHA | `.github/workflows/pages.yml` | Épingler `actions/*` par SHA (optionnel) |
| S7 | Info | `npm audit` : 0 vulnérabilité. Seule dépendance : `vite ^6.0.0` en devDependency | `package.json`, lock | Relancer `npm audit` à chaque montée de version |
| S8 | Info | Aucun secret, `.env` ou clé dans l'arborescence du dépôt. `.gitignore` couvre `node_modules/` et `dist/` | arbre du dépôt | Rien |
| S9 | Moyenne | Service worker et cache : absents. Le « vider le cache » de la doc ne correspond qu'au cache HTTP. Une ancienne version peut rester affichée | `index.html`, `docs/HANDOFF.md` §10 | Ajouter un manifest et un SW (cache versionné, `skipWaiting` contrôlé) avant la phase 4 |

## 3. Bugs et robustesse (core, save, rendu, saisie)

| # | Gravité | Point | Preuve | Correctif proposé |
|---|---|---|---|---|
| B1 | Haute | Boucle de rendu sans garde : une exception dans `frame()` coupe le `requestAnimationFrame` (il est appelé en fin de fonction) | `main.js:390` | `try/catch` autour du corps, log, et rappel de `requestAnimationFrame` dans un `finally` |
| B2 | Haute | Portefeuille `NaN` : `wallet < cost` est faux, l'achat passe, et le portefeuille reste `NaN` | `game.js:344-345` | Garde `Number.isFinite(state.wallet[u.cur])` ; corrigé avec S1 |
| B3 | Haute | Sauvegarde qui survit à une corruption : `NaN` → `null` → migration v11 calcule `rowsCleared * 5` = `NaN` → profondeur `NaN` | `save.js:12`, `:18-19`, `:139-141` | Valider dans `deserialize` (S1) ; ne pas migrer un document invalide |
| B4 | Moyenne | Saisie : un seul `holdTimer` et une seule `holdCell`. Un deuxième doigt arrête le premier : pas de pioches simultanées en multi-touch | `main.js:55-90` | Suivre les `pointerId` dans une `Map`, un timer par pointeur |
| B5 | Moyenne | Saisie : `pointerdown` sans `setPointerCapture`. Si le doigt sort du canevas, `pointerleave` coupe l'autoclic | `main.js:62-90` | `canvas.setPointerCapture(e.pointerId)` au `pointerdown` |
| B6 | Moyenne | `queue` : vidée à chaque image (`while (queue.length)`). Si la boucle s'arrête (B1), elle grossit sans limite pendant un appui long | `main.js:307-308`, `:70-72` | Plafonner la file (ex. 64 actions, les taps en trop sont jetés) |
| B7 | Moyenne | Hors-ligne : `Math.max(0, elapsedMs)` et plafond 8 h/12 h sont corrects. Mais l'horloge du téléphone peut avancer et donner 8 h d'un coup. Accepté par design | `game.js:819-820` | Documenter ; pas de correctif |
| B8 | Moyenne | Tests manquants : sauvegarde avec `null`/`NaN`, achat avec portefeuille invalide, fichier tronqué, `saveVersion` absent, `prestigePreview` avec `gain` négatif, multi-touch (non testable en node) | `tests/game.test.js` | Ajouter 6 tests de corruption (S1, B2, B3) |
| B9 | Basse | `fmt(NaN)` affiche `NaN`. `fmt` ne gère pas les valeurs non finies | `core/bignum.js:4-11` | Retourner `0` pour non fini (et loguer) |
| B10 | Basse | Précision `number` au-delà de ~9e15 : déjà connu (HANDOFF §7 point 4) | `bignum.js:1-2` | break_infinity avant la phase 2 |
| B11 | Basse | Rendu : `maxHp = layerHp(state.rowsCleared)` est le même pour toutes les lignes, alors que la ligne a son propre `absRow`. Effet visuel seulement, à vérifier | `render/view.js:44` | Utiliser `layerHp(absRow)` si la jauge par case est affichée |
| B12 | Basse | Fuite mémoire : `fx.floaters`, `fx.hits`, `fx.shards`, `fx.picks` sont filtrés ou bornés. OK | `main.js:336`, `:352`, `hud-fx.js:89-100`, `:228` | Rien |
| B13 | Info | Images : `loadImage` renvoie `null` en cas d'échec, avec repli SVG ou dessin sans image (`view.js:68`). OK | `main.js:25-35`, `:330-345` | Rien |
| B14 | Info | Doc et code divergent : `SAVE_VERSION` est **12** dans le code (HANDOFF dit 9). Le rythme mesuré est 1,75 h pour le premier prestige (HANDOFF dit ≈ 1 h 55) | `save.js:4`, `docs/HANDOFF.md` §5-6 | Mettre à jour HANDOFF §5 (version, migrations v10 à v12) et §6 (mesure) |

## 4. Tests et simulation

| Commande | Résultat |
|---|---|
| `node --test tests/game.test.js` | 31/31 OK |
| `node tests/sim-fast.mjs 1234` | P1 30,5 min · P2 56,5 min · P3 1,70 h · prestige 1,75 h |
| `npm audit` (dépôt) | 0 vulnérabilité |

Manquants (voir B8) : corruption de sauvegarde, portefeuille invalide, gestion multi-touch, chargement d'images en échec total, boucle de rendu qui lève une exception.

## 5. Plan de correction priorisé

| Ordre | Action | Gravités traitées | Effort |
|---|---|---|---|
| 1 | Valider la sauvegarde (S1) et refuser `null`/`NaN` (B2, B3) + tests B8 | Haute ×3 | Faible |
| 2 | Garde d'exception dans `frame()` (B1) | Haute | Faible |
| 3 | Rotation de sauvegarde : garder une copie datée (ex. 1 par heure, 3 au total) au lieu d'une seule | Haute | Moyen |
| 4 | Multi-touch avec `pointerId` et `setPointerCapture` (B4, B5) | Moyenne | Moyen |
| 5 | Plafond de la file d'actions (B6) et `fmt` non fini (B9) | Moyenne / basse | Faible |
| 6 | Manifest + service worker versionné (S9) | Moyenne | Moyen |
| 7 | CSP dans `index.html` (S3) | Basse | Faible |
| 8 | Mettre à jour HANDOFF (B14) et la doc de cache | Info | Faible |
| 9 | Grands nombres (B10), épingler les actions par SHA (S6) | Basse | Moyen |

## 6. Méthode et limites

- Lecture de `save.js`, `game.js` (sections dégâts, achats, prestige, hors-ligne), `main.js` (saisie, boucle, démarrage), `view.js`, `hud-fx.js`, `theme.js`, `index.html`.
- Recherche de motifs (`innerHTML`, `NaN`, divisions, `setInterval`, `requestAnimationFrame`).
- Workflow et arborescence lus sur `gregoose92/deepmine` via `gh api` (lecture).
- **Non fait** : test sur iPhone réel, test de quota `localStorage` (non simulé), exécution du jeu dans un navigateur, profilage canevas. Les points marqués « à vérifier » (B11) demandent ce test.
