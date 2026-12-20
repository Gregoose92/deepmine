# Plan · Phase 1 en PWA (iPhone d'abord)

Date : 2026-12-19 · Statut : **validé par Greg le 2026-12-20 (D1, D5, D6 comme recommandé)**

Décisions D7 à D11 (jauge de profondeur, bonus du tap, deux monnaies, aperçu du prestige, hors-ligne à 8 h) : elles sont dans `DECISIONS.md`, on les applique ici sans les recopier.

## 1. Ce que dit le prototype (artefact « Deep Mine — prototype », maj 2026-11-15)

Le prototype est un fichier HTML unique (~560 lignes), canvas 2D, sans moteur.

### 1.1 Réutilisable

| Élément du prototype | Valeur pour la suite |
|---|---|
| Grille 12×18 + profondeur par case | Mécanique « démineur » : le sonar (distance au diamant) est une idée forte |
| Foreuse, convoyeur, fonderie, ascenseur | Boucle d'automatisation déjà pensée (phase 2) |
| Drones mineurs + IA qui vise les cases possibles | Bonne base d'idle, à rééquilibrer |
| Lueur, particules, obscurité en carte lissée | Répond à « minerais lumineux » de UI-UX.md |
| RNG seedable (`mulberry`) | Utile pour les tests, à injecter |
| Prestige = gemme trouvée, ×(1 + 0,5·gemmes) | Mécanique de prestige déjà jouable |
| Sauvegarde localStorage toutes les 5 s | Base de la sauvegarde versionnée |

### 1.2 Écarts avec l'architecture visée

| Règle (ARCHITECTURE / CONVENTIONS) | Prototype | Écart |
|---|---|---|
| Logique pure sans DOM ni moteur | Logique mélangée à `draw()`, `$()` et aux particules | **Fort** : tout à reprendre en `core/` |
| Tick fixe 10 Hz | `update(dt)` à dt variable (max 0,1 s) | **Fort** |
| Aléatoire injecté, jamais `Math.random()` | Utilisé partout (rendu compris) | Moyen |
| Grands nombres dès le départ (`bignum.ts`) | `number` brut + `fmt()` | Moyen (pas encore de bug, mais dette) |
| Sauvegarde `saveVersion` + migrations | Clé `deepmine_v2`, pas de version, JSON brut de `S` | **Fort** |
| Hors-ligne plafonné | Absent | Phase 2 |
| Cibles tactiles ≥ 44 px | Cases ≈ 30 px sur iPhone (390 pt / 12 colonnes) ; chips et boutons de l'en-tête petits | **Fort** pour la phase 1 |
| Palette sombre, minerais lumineux | Conforme | OK |

### 1.3 Écarts avec la roadmap et le GDD

| Sujet | GDD / ROADMAP | Prototype | Question |
|---|---|---|---|
| Périmètre phase 1 | Tap + **une** foreuse + achat + sauvegarde | Toutes les machines, drones, 10 upgrades | Le prototype dépasse la phase 1. On le garde en référence, on n'en reprend que le tap et la foreuse. |
| Prestige | Volontaire, reset contre bonus (GDD §6) | Déclenché en trouvant la gemme | **D6** : à trancher |
| Unité de profondeur | Mètres, paliers 0 / 50 / 200 / 500 m (GDD §5) | Case = profondeur de roche (entiers) | Compatible, mais à décider |
| Surface de jeu | Coupe verticale avec tap (UI-UX §3) | Grille 2D 12×18 | **D5** : à trancher |

## 2. Décisions proposées pour la phase 1

| # | Sujet | Proposition | Pourquoi |
|---|---|---|---|
| P1 | Plateforme | PWA iPhone (Safari, ajout à l'écran d'accueil) | Greg veut iPhone, HTML d'abord |
| P2 | Stack | TypeScript + Vite + vite-plugin-pwa + Vitest | Tests de `core/` dès le départ |
| P3 | Rendu phase 1 | Canvas 2D nu, sans Phaser | Le prototype marche déjà en canvas. Phaser reste possible en phase 2 car `core/` ne dépend de rien. |
| P4 | Grands nombres | `break_infinity.js` derrière `core/bignum.ts` | Conforme à ARCHITECTURE §6 |
| P5 | Sauvegarde | `{ saveVersion: 1, savedAt, state }` dans localStorage, migrations en chaîne | Conforme à ARCHITECTURE §7 |
| P6 | Boucle | Accumulateur, pas fixe de 100 ms, actions mises en file | Conforme à ARCHITECTURE §5 |

## 3. Arborescence cible phase 1

```
deepmine/
├── index.html              # viewport, meta apple-mobile-web-app
├── public/                 # icônes, manifest
├── src/
│   ├── core/               # PUR : aucun DOM, aucun canvas
│   │   ├── bignum.ts
│   │   ├── state.ts        # état initial
│   │   ├── tick.ts         # 1 pas = 100 ms
│   │   ├── costs.ts        # coût = base × 1,15^n
│   │   ├── production.ts   # débit de la foreuse
│   │   └── actions.ts      # digTap, buyDrill
│   ├── save/
│   │   ├── serialize.ts
│   │   ├── migrations.ts   # v1 seulement
│   │   └── storage.ts      # localStorage
│   ├── app/loop.ts         # accumulateur 10 Hz + rendu à fps écran
│   └── render/             # canvas, HUD, feedback tactile
└── tests/
    ├── core/               # coûts, production, tick
    └── save/               # round-trip + migration
```

## 4. Découpage en tâches (ordre de travail)

| Ordre | Tâche | Sortie vérifiable |
|---|---|---|
| 1 | Squelette Vite + TS + Vitest + PWA | `npm test` vert, app installable sur iPhone |
| 2 | `bignum.ts`, `costs.ts`, `production.ts` | Tests : coût ×1,15, débit foreuse |
| 3 | `tick.ts` + `actions.ts` (tap, achat) | Tests : 10 ticks = 1 s, action appliquée au tick suivant |
| 4 | Sauvegarde v1 + migrations (vide) | Test round-trip |
| 5 | Rendu : mine, roche, tap, HUD | Tap sur iPhone réel, cibles ≥ 44 px |
| 6 | Foreuse achetable, animation | Minerai qui monte sans tap |
| 7 | Test manuel : fermer l'app, rouvrir | Progression retrouvée (critère de sortie) |

## 4 bis. Intégration UI (wireframes 01 à 05, 390 × 844 pt)

| Écran phase 1 | Wireframe | Contraintes à coder |
|---|---|---|
| Mine | `01-mine.svg` | Zone de tap 200 × 120 pt minimum, dans la moitié basse de la colonne |
| Machines | `02-machines.svg` | Feuille qui monte depuis la nav basse, une seule ligne en phase 1 (foreuse) |
| Prestige | `03-prestige.svg` | Gain prévu (D10) : présent en structure, activé en phase 3 |
| Hors-ligne | `04-offline.svg` | Hors phase 1 (phase 2) |
| Réglages | `05-settings.svg` | Engrenage seul en phase 1, contenu en phase 3 |

Règles de pouce : nav basse à 3 onglets, boutons principaux 56 pt, autres cibles 44 pt minimum.
Palette cartoon (UI-UX §2) : tokens de couleur centralisés dans `src/render/theme.ts`, pour que le graphiste puisse les remplacer sans toucher au code.
Formes distinctes par minerai (losange, cercle, triangle, carré incliné) : à prévoir dès la phase 1 pour le cuivre et le fer, sans attendre la phase 2.

Décisions D7 à D11 : appliquées ici, sans duplication.

## 5. Critère de sortie (ROADMAP)

On creuse, on achète une foreuse, on ferme l'app, on la rouvre et la progression est là.

## 6. Questions pour Greg

| # | Question | Ma recommandation |
|---|---|---|
| D5 | Surface de jeu : grille 12×18 du prototype, ou coupe verticale d'une seule colonne (UI-UX §3) ? | Coupe verticale en phase 1 : cibles 44 px faciles. La grille revient en phase 2 avec le sonar. |
| D6 | Prestige : volontaire (GDD) ou en trouvant la gemme (prototype) ? | Volontaire (GDD), la gemme reste un événement de palier. |
| D1 | Moteur : Canvas 2D maintenant, Phaser plus tard ? | Oui, Canvas 2D, `core/` reste indépendant. |
