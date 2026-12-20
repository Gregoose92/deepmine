# Reprise du projet : DeepMine

Document pour une nouvelle personne ou un nouveau fil qui reprend DeepMine sans l'historique. Il décrit l'état **réel** du code au 2026-12-20. Quand il diverge d'un autre document, c'est le code qui fait foi, puis ce document.

## 1. État actuel

```
Phase 1 · Prototype      ████████████████████░  quasi finie
Phase 2 · Automatisation ██████████░░░░░░░░░░░  partielle (mineurs, améliorations, hors-ligne)
Phase 3 · Contenu/prestige ████████░░░░░░░░░░░  paliers, prestige, objectifs faits
Phase 4 · Mise en store  ░░░░░░░░░░░░░░░░░░░░░  non commencée
```

| Domaine | État |
|---|---|
| Boucle tap → minerais → mineurs → paliers → remontée | ✅ En place |
| Économie 4 minerais (cuivre, fer, or, cristal) | ✅ Monnaie fixe à vie par amélioration |
| Mineurs (achat, amélioration, formation, spécialisations) | ✅ |
| Améliorations des mineurs E1 à E4 | ✅ Valeurs à valider |
| Filon doré, Ferveur, régénération, objectifs | ✅ Valeurs proposées |
| Remontée (prestige) et arbre de surface | ✅ 11 nœuds branchés sur 12, sonar à vérifier |
| Hors-ligne plafonné 8 h (12 h avec nœud 6) | ✅ |
| Sauvegarde v9 + copie de secours | ✅ |
| Tests et simulation d'équilibrage | ✅ |
| Vérification sur vrai iPhone | ⏳ À faire |
| Grands nombres (break_infinity) | ⏳ Phase 2, actuellement `number` |
| Vibration, audio, app native | ⏳ Phase 3-4 |

## 2. Arborescence du code

```
app/
├── index.html                 Page, canevas, boutique (3 onglets), styles
├── package.json               Scripts de test et de build (version de travail)
├── src/
│   ├── core/game.js           LOGIQUE PURE (≈ 430 lignes). Aucun DOM, aucun canevas.
│   │                          État, dégâts, tirages, mineurs, achats, prestige, hors-ligne
│   ├── core/bignum.js         fmt() : affichage K, M, B, T puis 1,2e15 (number)
│   ├── save/save.js           SAVE_VERSION, migrations 2 → 9, backup, chargement
│   ├── render/view.js         Dessin de la grille, positions, hit-test
│   ├── render/hud-fx.js       Jauge de profondeur, éclats, texte flottant, pioches, mineurs visiteurs
│   ├── render/theme.js        Couleurs par palier, chemins des assets, seuils 0/50/200/500 m
│   └── app/main.js            Boucle 10 Hz (accumulateur), file d'actions, UI, boutique
└── tests/
    ├── game.test.js           Tests unitaires de core/ et save/ (node --test)
    ├── sim.mjs                Simulation de progression (pas de 0,1 s)
    └── sim-fast.mjs           Simulation rapide (pas de 1 s, joueur de référence)
```

Règle de dépendance : `render/` et `app/` dépendent de `core/`, jamais l'inverse.

## 3. Mécaniques en place

| Mécanique | Règle | Fichier |
|---|---|---|
| Tap | Dégâts = `tapPower` (1 + A1 + 5·B1 + 25·C1 + 100·D2, ×1,1 nœud 1, ×1,5 ferveur) | `core/game.js` |
| Grille | 6 colonnes × 8 lignes visibles. Une case détruite fait descendre la grille | `game.js`, `view.js` |
| Roches | PV = `PV_BASE × 1,09^(m/10)` (PV_BASE = 2150). Pas de barre : les PV s'affichent au clic | `pvMax` |
| Minerais | Chaque point de dégât dépose des minerais selon la table du palier (valeur espérée) | `TABLE`, `deposit` |
| Pépite | Caillou détruit : PV max × 0,5 de minerais | `dig` |
| Filon | 2 % de base par coup, +1 % par D1, +5 % nœud 2, plafond 50 % | `filonChance` |
| Filon doré (★) | Une case ★ par tableau, ×5 pendant 60 s | `dig` |
| Sonar (◉) | Nœud 11 : une case à filon garantie, ×10. Code : `live: false`, étiqueté « bientôt » | Non branché, voir §7 |
| Ferveur | +50 % dégâts pendant 30 s, recharge 300 s, gratuite | `FERVEUR`, `activateFerveur` |
| Régénération | 5 % des PV max par seconde après 10 s sans coup | `regen` |
| Mineurs | 1 dégât/s chacun, frappe une case vivante au hasard | `minerDps`, `tick` |
| Formation | Mineur niveau 5 (A2) + B3 (800 fer) + palier P2 : une spécialisation par mineur | `buySpec` |
| Spécialisations | Foreur ×1,5 dégâts/s · Prospecteur ×0,8 et filon doublé pour sa part | `M.spec` |
| Paliers | Profondeur = tableaux cassés × 5 m. P1 50 m, P2 200 m, P3 500 m | `depthM`, `palierOf` |
| Objectifs | 3 objectifs, récompense = 60 s de production (min 10) | `GOALS`, `checkGoals` |
| Remontée | Seuil 520 m. Diamants = plancher(√(profondeur / 50)) × bonus nœud 10 | `prestige`, `prestigePreview` |
| Hors-ligne | Mineurs seulement, plafond 8 h (12 h avec nœud 6), sans rattrapage | `offline` |

## 4. Valeurs d'équilibrage (valeurs en vigueur)

### Minerais par palier

| Palier | Profondeur | Cuivre | Fer | Or | Cristal |
|---|---|---|---|---|---|
| P0 | 0 à 50 m | 100 % | · | · | · |
| P1 | 50 à 200 m | 60 % | 40 % | · | · |
| P2 | 200 à 500 m | 40 % | 30 % | 30 % | · |
| P3 | 500 m + | 25 % | 25 % | 25 % | 25 % |

### Améliorations (monnaie fixe)

| Code | Nom | Monnaie | Base | Croissance | Max | Déblocage |
|---|---|---|---|---|---|---|
| A1 | Pioche I | cuivre | 20 | ×1,5 | 10 | P0 |
| A2 | Mineur I | cuivre | 30 | ×1,3 | 10 | P0 |
| A3 | Achat de mineur | cuivre | 100 | ×1,25 | ∞ | P0 |
| E1 | Cadence | cuivre | 40 | ×1,4 | 10 | P0 |
| B1 | Pioche II | fer | 400 | ×1,6 | 10 | P1 |
| B2 | Mineur II | fer | 300 | ×1,4 | 10 | P1 |
| B3 | Formation | fer | 800 | ×1 | 1 | P1 |
| E2 | Flair | fer | 120 | ×1,4 | 10 | P1 |
| C1 | Pioche III | or | 600 | ×1,6 | 10 | P2 |
| C2 | Mineur III | or | 500 | ×1,4 | 10 | P2 |
| E3 | Équipe | or | 300 | ×1,5 | 10 | P2 |
| D1 | Filon | cristal | 40 | ×1,5 | 10 | P3 |
| D2 | Pioche IV | cristal | 100 | ×1,6 | 10 | P3 |
| E4 | Expérience | cristal | 20 | ×1,6 | 10 | P3 |
| — | Spécialisation | or | 800 | — | 1 par mineur | P2 (code : 800) |

### Constantes

| Constante | Valeur | Où |
|---|---|---|
| Tick | 0,1 s (10 Hz) | `TICK_SEC` |
| Colonnes / lignes visibles | 6 / 8 | `COLS`, `VISIBLE_ROWS` |
| Mètres par tableau cassé | 5 | `ROW_M` |
| PV de base / croissance | 2150 / ×1,09 tous les 10 m | `PV_BASE` |
| Seuil de remontée | 520 m | `PRESTIGE_MIN_M` |
| Hors-ligne | 8 h (12 h avec nœud 6) | `M.offlineCapSec` |
| Ferveur | 30 s actifs, 300 s de recharge | `FERVEUR` |

### Arbre de surface (diamants)

| # | Nœud | Effet | Coût | Req | Statut |
|---|---|---|---|---|---|
| 1 | Pioche solide | +10 % dégâts du tap | 1 | — | ✅ |
| 2 | Vision profonde | +5 % chance de filon | 2 | 1 | ✅ |
| 3 | Veine riche | +10 % de minerais, tous types | 1 | — | ✅ |
| 4 | Démarrage rapide | Départ avec 500 cuivre | 2 | — | ✅ |
| 5 | Cuivre abondant | +20 % de cuivre tiré | 3 | 4 | ✅ |
| 6 | Réserve | Hors-ligne 12 h | 3 | — | ✅ |
| 7 | Mineurs efficaces | +10 % dégâts/s des mineurs | 1 | — | ✅ |
| 8 | Formation accélérée | −20 % coût de formation | 3 | 7 | ✅ |
| 9 | Tunnels | +20 % de profondeur gagnée | 4 | — | ✅ |
| 10 | Diamant veineux | +10 % de diamants gagnés | 5 | 9 | ✅ |
| 11 | Sonar | Filon garanti sur une case | 4 | 2 | ⚠️ `live: false` dans le code |
| 12 | Cœur de mine | +5 % sur toutes les branches | 8 | 10 | ✅ |

## 5. Sauvegarde

| Élément | Valeur |
|---|---|
| Clé principale | `deepmine` |
| Copie de secours | `deepmine.backup` |
| Version courante | `SAVE_VERSION = 9` |
| Enveloppe | `{ saveVersion, savedAt, state }` |

| Migration | Changement |
|---|---|
| 2 → 3 | Pioche, convoyeurs, cristaux, objectifs, `lastSeen` |
| 5 → 6 | Brut → cuivre, foreuses → mineurs, argent supprimé |
| 7 → 8 | Grille 6 × 8 : tableau en cours régénéré, profondeur et ressources gardées |
| 8 → 9 | Ajout des améliorations E1 à E4 à zéro |

Une sauvegarde corrompue se replie sur la copie de secours. Une version future est refusée.

## 6. Tests et simulation

| Commande | Ce qu'elle fait |
|---|---|
| `npm test` | Tests unitaires : tables, prestige, migrations, feedback, hors-ligne, corruption |
| `node app/tests/sim-fast.mjs [seed]` | Joueur de référence : 3 taps/s, achats chaque seconde |
| `node app/tests/sim.mjs` | Simulation plus fine (pas de 0,1 s) |

Dernière mesure (seeds 1234 et 42, balance v2) :

| Jalon | Temps |
|---|---|
| P1 (50 m) | 29 min |
| P2 (200 m) | 58 min |
| P3 (500 m) | 1 h 51 |
| Premier prestige possible (520 m) | ≈ 1 h 55 |

Cible : P1 ≈ 30 min, premier prestige ≈ 2 h. Tenu. La simulation ne remplace pas un test de jeu réel.

## 7. Bugs connus et points à vérifier

| # | Point | Action |
|---|---|---|
| 1 | Sonar (nœud 11) : `live: false`, affiché « bientôt ». Un test de sonar existe et DECISIONS D16 le donne comme fait | Décider : brancher ou retirer le test |
| 2 | Affichage iPhone réel non validé : angle de la pioche, cadrage du canevas | Test sur iPhone, Safari et PWA installée |
| 3 | Dans le code, les diamants s'appellent `crystals` | Renommer en `diamonds` en phase 2 (sans changer la sauvegarde sans migration) |
| 4 | `bignum.js` est un `number` (précis jusqu'à ~9e15) | break_infinity avant P2 long |
| 5 | Prospecteur « approximatif » | Vérifier la formule de filon doublé |
| 6 | Ferveur (coût gratuit) et régénération non validés par le game designer | Valider avec Greg |
| 7 | Documents : ARCHITECTURE cite TypeScript et `core/tick.ts` ; le code est en JavaScript | Corrigé dans ARCHITECTURE |
| 8 | Haptique (vibration Capacitor) non faite | Phase 3-4 |

## 8. Points ouverts (décisions de Greg)

| Sujet | Options | Reco |
|---|---|---|
| Sync cloud (D4) | Aucune · Firebase | Reporter après la phase 2 |
| Sonar | Brancher · garder « bientôt » | Brancher : la logique de filon garanti est déjà testée |
| Fonderie, raffiné, collection | Phase 3 · abandon | Reporter : les 4 minerais suffisent pour la phase 2 |
| Deuxième niveau de prestige | Oui · plus tard | Plus tard |
| Monétisation | Aucune | Aucune pour l'instant |

## 9. Prochaines étapes (priorisées)

| Ordre | Étape | Responsable |
|---|---|---|
| 1 | Test iPhone réel : pioche, cadrage, boutique à 6 × 8 | Greg + dev |
| 2 | Trancher le sonar (nœud 11) | Game designer |
| 3 | Valider Ferveur, régénération, E1 à E4 | Game designer |
| 4 | Renommer `crystals` → `diamonds` (migration v10) | Dev |
| 5 | Grands nombres : break_infinity | Dev |
| 6 | Audio et vibrations (Capacitor) | Dev + DA |
| 7 | Mise en store : icônes, splash, Capacitor, fiches | Phase 4 |

## 10. Procédure de publication

Le jeu en ligne se construit depuis le dépôt `gregoose92/deepmine` (le dossier `/mnt/project-files/deepmine/` est la copie de travail).

```
Copie de travail                    Dépôt GitHub                      En ligne
/mnt/project-files/deepmine/app ─┐
                                 ├─► app/ (resynchroniser)  ─► PR ─► main ─► Pages
docs, assets, README ────────────┘                                  │
                                                                    ▼
                                         .github/workflows/pages.yml
                                         1. npm ci
                                         2. npm run build   (npm test puis vite build → dist/)
                                         3. upload-pages-artifact (dist/)
                                         4. deploy-pages
                                                                    ▼
                                         https://gregoose92.github.io/deepmine/
```

Étapes :

1. Finir les changements dans `app/`. Lancer `npm test` (dépôt) ou `node --test app/tests/game.test.js`.
2. Si l'économie a changé, lancer `node app/tests/sim-fast.mjs` et noter le rythme dans §6.
3. Resynchroniser `app/` vers le dépôt (`src/`, `tests/`, `index.html`), puis `docs/` et `README.md` si besoin.
4. Ouvrir une PR sur `main` (règle CONVENTIONS). Le workflow « Deploy Pages » se lance à la fusion.
5. Vérifier https://gregoose92.github.io/deepmine/. Sur iPhone, recharger ou vider le cache de la PWA si l'ancienne version reste affichée.

Limite : les sessions Claude ne peuvent pas modifier les réglages du dépôt ni ouvrir github.io. Greg a configuré Pages à la main.
