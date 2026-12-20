# Reprise du projet : DeepMine

Pour une personne ou un fil qui reprend le projet sans l'historique. Audit du code fait le 2026-12-20 vers 18 h (heure de Melbourne) : sauvegarde v13, 39 tests. Le dépôt en ligne est au commit « Publie la version v5 » (PR #2, sauvegarde v11) : les versions v12 et v13 ne sont pas encore publiées. **Le code fait foi**, puis ce document, puis les autres.

## 1. Où on en est

| Domaine | État |
|---|---|
| Boucle tap → minerais → mineurs → paliers → remontée | ✅ Jouable de bout en bout |
| Économie 4 minerais, monnaie fixe par amélioration | ✅ |
| Pioche : 4 niveaux, critique, autoclick, voisins, explosifs, tunnelier | ✅ |
| Mineurs : achat, 3 niveaux, formation, foreur et prospecteur, options | ✅ |
| Types de mineurs : arbres T1 à T8, passif Équipe, Forage et Coup d'équipe automatiques, synergies, effets monde | ✅ sauf Détecteur (T8 sans effet) et éclat du Forage stade 4 |
| Trésors, musée, gemmes, reliques, rune | ✅ |
| Profondeur : couches nommées, jalons, records, 6 événements | ✅ |
| Boosts (Ferveur, Surchauffe, Ruée), succès, objectifs | ✅ (bug de durée, §5) |
| Remontée et arbre de surface | ✅ 11 nœuds sur 12 (sonar non branché) |
| Skins des mineurs : 5 stades × 3 variantes | ✅ PNG Gemini |
| Hors-ligne plafonné, sauvegarde v13 validée (refus de null/NaN), copie de secours + 3 copies horaires | ✅ |
| Vérification sur vrai iPhone | ⏳ |
| Manifeste PWA, service worker (cache versionné), CSP | ✅ (`VERSION` de `sw.js` à changer à chaque publication) |
| Audio, vibrations, réglages | ❌ Absents |
| Grands nombres | ⏳ `number` (précis jusqu'à ~9e15) |

## 2. Arborescence

```
/mnt/project-files/deepmine/          ← copie de travail (source de vérité des docs)
├── README.md
├── docs/
│   ├── HANDOFF.md        ← ce fichier
│   ├── AUDIT.md          audit sécurité et bugs (fil dédié)
│   ├── GDD.md            règles du jeu
│   ├── BALANCE.md        toutes les valeurs chiffrées
│   ├── ARCHITECTURE.md   structure technique
│   ├── ROADMAP.md        phases et avancement
│   ├── UI-UX.md          écran, boutique, retours
│   ├── ART.md            style et assets
│   ├── CONVENTIONS.md    règles de code
│   ├── DECISIONS.md      décisions en vigueur + historique court
│   └── archive/          anciennes versions complètes (specs, plan phase 1)
├── app/
│   ├── index.html        HUD, canevas, boutique (4 onglets), modale hors-ligne, CSP
│   ├── manifest.webmanifest  PWA installable
│   ├── sw.js             service worker : cache versionné (VERSION)
│   ├── src/core/game.js  LOGIQUE PURE (~850 lignes) : état, dégâts, tirages, achats,
│   │                     trésors, événements, succès, remontée, hors-ligne, skins
│   ├── src/core/bignum.js  fmt() : K, M, B, T puis 1,2e15
│   ├── src/save/save.js  SAVE_VERSION = 13, migrations 1 → 13, validation, copies
│   ├── src/render/view.js    grille, positions, hit-test
│   ├── src/render/hud-fx.js  jauge, éclats, nombres, pioches, visites des mineurs
│   ├── src/render/theme.js   couleurs, chemins des assets
│   ├── src/app/main.js   boucle 10 Hz, entrées, HUD, boutique, bannières
│   ├── public/assets/    assets servis par Vite (ici : v5-ui seulement)
│   └── tests/            game.test.js (31), save.test.js (8), sim.mjs, sim-fast.mjs
└── assets/               v4-etalon/ (SVG), v5-gemini/ (PNG), v5-ui/, essais Recraft

github.com/gregoose92/deepmine        ← dépôt publié
├── package.json, vite.config.js, .github/workflows/pages.yml
├── app/                  copie de app/
├── app/public/assets/    copie COMPLÈTE de assets/ (sinon images manquantes)
└── docs/, README.md
```

## 3. Lancer et tester

```bash
# Dans le dépôt cloné
npm install
npm run dev          # http://localhost:5173/deepmine/
npm test             # tests de la logique et de la sauvegarde
npm run build        # tests puis vite build → dist/
node app/tests/sim-fast.mjs 1234   # rythme de progression (voir §6)
```

Dans la copie de travail seule : `cd app && node --test tests/game.test.js`. Elle n'a ni Vite ni tous les assets, donc le jeu ne s'y lance pas tel quel.

## 4. Mécaniques en place (résumé)

Détail des règles : [GDD](GDD.md). Chiffres : [BALANCE](BALANCE.md).

```
Tap / autoclick ──► dégâts (critique, voisins, explosifs) ──► minerais du palier
Mineurs ──────────► dégâts/s sur cases au hasard ───────────┘     │
                                                                  ▼
Caillou détruit ──► pépite + trésor (8 types) ──► tableau vide ──► +5 m
                                                                  │
         jalons 50 m · événements · records ◄─────────────────────┘
                                                                  ▼
                           520 m ──► Remontée : diamants → arbre de surface
```

## 5. Bugs et écarts trouvés à l'audit

| # | Gravité | Constat | Où | Correction proposée |
|---|---|---|---|---|
| 1 | 🔴 | Les compteurs de Surchauffe et Ruée baissent **deux fois par tick** (lignes dupliquées). Durées réelles 5 s et 10 s, recharges 90 s et 120 s au lieu de 10/20 s et 180/240 s | `tick()` | Supprimer les 2 lignes en double |
| 2 | 🔴 | À la remontée, `crystals = total` : les diamants dépensés dans l'arbre sont rendus, une remontée répétée à la même profondeur redonne les mêmes diamants, et les 3 diamants des reliques sont écrasés | `prestige()` | Ajouter le gain seulement (`crystals + gain`, gain basé sur un cumul de diamants gagnés). À valider avec le game designer |
| 3 | 🟠 | Zone mineur (M2) : la spec dit « chance de frapper une case voisine », le code applique +2 % de dégâts par niveau | `minerDps()` | Garder (même effet moyen) ou coder la frappe voisine |
| 4 | 🟠 | Sonar (nœud 11) : `live: false`, non achetable, mais un test et `rebuildRows` le gèrent | `SURFACE` | Passer `live: true` ou retirer |
| 5 | 🟠 | Tests : titres périmés (Ferveur « 120 s », régénération « 5 s ») et aucun test des options v4/v5, trésors, événements, jalons, migrations 8 → 12 | `tests/` | Ajouter ces tests |
| 6 | 🟡 | Le texte hors-ligne dit « plafond 8 h » même avec le nœud 6 (12 h) | `main.js` | Afficher le vrai plafond |
| 7 | 🟡 | `boomCount` déclaré deux fois dans `createState` | `game.js` | Nettoyage |
| 8 | 🟡 | Relique : catégorie choisie automatiquement (la moins fournie). Spec : « au choix » | `applyTreasure()` | À trancher |
| 9 | 🟡 | Les diamants s'appellent `crystals` dans le code | partout | Renommer avec une migration |
| 10 | ✅ | `sim-fast.mjs` était trop lent : corrigé par les dégâts groupés des mineurs | `tick()` | Fait |
| 11 | ✅ | Audit sécurité ([AUDIT.md](AUDIT.md)) : points 1 à 6 corrigés (validation, garde de boucle, copies datées, multi-touch, file bornée, manifeste + service worker + CSP) | | |
| 12 | 🟡 | Détecteur du prospecteur (T8, stade 2) sans effet ; éclat du Forage stade 4 et jalons de la jauge en image pas faits | `game.js`, `hud-fx.js` | File du dev |

## 6. Points ouverts (décisions de Greg)

| Sujet | Recommandation |
|---|---|
| Bug 2 : diamants à la remontée | Corriger : les diamants se cumulent, la remontée ne rend que le gain |
| Sonar | Le brancher (code presque prêt) |
| Relique au choix ou automatique | Automatique (pas d'écran en plus) |
| Détecteur du prospecteur | Le coder (ou retirer T8 de la boutique en attendant) |
| Sync cloud | Après la phase 2 |

## 7. Prochaines étapes (ordre conseillé)

| # | Étape | Rôle |
|---|---|---|
| 1 | Corriger les bugs 1 et 2, puis les tests manquants (bug 5) | Dev |
| 2 | Remesurer le rythme (P1 ≈ 30 min, 1ʳᵉ remontée ≈ 2 h) | Dev |
| 3 | Test sur vrai iPhone : cadrage, pioche, boutique, lisibilité | Greg |
| 4 | Publier la v13 sur le dépôt (changer `VERSION` dans `sw.js`) | Publication |
| 5 | Trancher sonar, relique, types de mineurs avancés | Game designer + Greg |
| 6 | Audio, vibrations, écran Réglages (son, vibrations, remise à zéro) | Dev + DA |
| 7 | Grands nombres (break_infinity), puis Capacitor et store | Dev |

## 8. Publication

```
copie de travail                     dépôt gregoose92/deepmine            en ligne
app/            ──── copier ───►     app/
assets/         ──── copier ───►     app/public/assets/
docs/, README   ──── copier ───►     docs/, README.md
                                     branche → PR → fusion sur main
                                              │
                                     pages.yml : npm ci → npm run build
                                     (tests + vite build → dist/) → deploy-pages
                                              ▼
                                     https://gregoose92.github.io/deepmine/
```

1. Faire passer `npm test` (le build échoue si un test casse). Changer `VERSION` dans `app/sw.js`, sinon les iPhone gardent l'ancienne version en cache.
2. Copier `app/` et `assets/` (vers `app/public/assets/`) dans le dépôt. Le dépôt sert les images depuis `app/public/assets/` (`publicDir: 'public'` dans `vite.config.js`). Ne pas écraser `package.json`, `vite.config.js` ni `.github/` du dépôt.
3. Branche, PR, fusion sur `main` : le déploiement Pages part tout seul (2 à 3 min).
4. Vérifier sur iPhone. Si l'ancienne version reste affichée, recharger la page.

Les sessions Claude ne peuvent pas changer les réglages du dépôt ni ouvrir github.io : Greg vérifie lui-même.

## 9. Liens, équipe et travaux en cours

| Quoi | Où |
|---|---|
| Jeu en ligne | https://gregoose92.github.io/deepmine/ |
| Dépôt | https://github.com/gregoose92/deepmine (public, Pages en « GitHub Actions ») |
| Version de test rapide (artefact du dev) | https://claude.ai/artifact/YPxkh5fcVpRWq8EdJFtHF9 |
| Ancien prototype | https://claude.ai/artifact/3vsRgfuVdEh63887VR94WT |
| Style Recraft | `DeepMine v4 lampe frontale`, ID `97ec8191-3df4-42fd-93f5-6443750e9911`, modèle `recraftv4_1_vector` |
| Audit sécurité et bugs | [AUDIT.md](AUDIT.md) |

| Fil | Rôle |
|---|---|
| Planifier la phase 1 en PWA | Développeur (code de `app/`) |
| Affiner le game design de DeepMine | Game designer (specs chiffrées) |
| Diriger l'art de DeepMine / Générer l'art avec Recraft | Directeur artistique (assets, Recraft, traitement Gemini) |
| Concevoir l'interface iPhone | UI (maquettes, terminé) |
| Pousser DeepMine sur GitHub | Publication (synchro du dépôt) |
| Auditer sécurité et bugs | Audit (terminé, voir AUDIT.md) |
| Mettre à jour les docs de reprise | Documentation |

Travaux en cours au 2026-12-20 (fin de journée) :
- Dev : intégrer les cailloux Gemini `pebble-pX-a.png`, habiller la jauge (fill, curseur, jalons, record), Détecteur, puis corriger les bugs 1 et 2.
- DA : en attente de Greg (cailloux Gemini P1 à valider, un seul dossier à garder pour `pebble-pX-a`, poses de frappe des autres stades).
- Publication : la v13 reste à pousser sur le dépôt.

Limites des sessions : elles ne peuvent pas changer les réglages GitHub, ouvrir github.io, ni envoyer d'images vers Recraft. Greg teste sur iPhone, sans ordinateur.

## 11. Publication en une commande

Script : `scripts/publish.sh` (dans le dépôt). Il remplace les étapes 3 à 5 de la §10.

```
scripts/publish.sh [SOURCE] [LIBELLÉ]
  SOURCE  défaut : /mnt/project-files/deepmine
  LIBELLÉ texte court pour la PR (ex. « boutique v14 »)
```

Ce que fait le script, dans l'ordre :

1. Synchronise `app/`, `assets/`, `docs/`, `design/`, `README.md` depuis SOURCE. `sw.js`, `manifest.webmanifest` et `guard.js` vont dans `app/public/` (Vite ne copie que `public/`).
2. Incrémente la lettre de `VERSION` dans `sw.js` (à partir de celle de `main`) et limite `SHELL` aux fichiers présents dans `dist/`.
3. Vérifie que chaque import relatif de `src/` existe.
4. `npm ci`, `npm test`, `npm run build`, puis vérifie `dist/index.html`, `sw.js`, `manifest.webmanifest`, `guard.js`.
5. Commit sur une branche `claude/publish-<date>`, push, ouvre la PR, l'assigne à Gregoose92.
6. Attend la CI de la PR (workflow `ci.yml`, 10 min max), puis fusionne en squash si elle est verte. Sinon, la PR reste ouverte.

Options : `DRY_RUN=1` s'arrête après le build ; `NO_MERGE=1` ouvre la PR sans la fusionner.

Gain : une commande au lieu d'une douzaine d'appels. Le déploiement Pages part à la fusion sur `main` (workflow `pages.yml`, environ 1 à 2 min).
