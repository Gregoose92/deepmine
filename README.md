# DeepMine

Jeu mobile idle/incrémental de minage (cible iPhone). Creuser une roche, recruter des mineurs, améliorer ses outils, descendre de palier en palier, puis **remonter en surface** pour gagner des diamants et un arbre de bonus permanents.

| Lien | Adresse |
|---|---|
| Jeu en ligne | https://gregoose92.github.io/deepmine/ |
| Dépôt | https://github.com/gregoose92/deepmine |

## Statut (2026-12-20)

| Élément | État |
|---|---|
| Phase en cours | 1 · Prototype jouable (quasi finie) |
| Stack | PWA : Vite + JavaScript (modules ES) + Canvas 2D. Pas de TypeScript pour l'instant |
| Sauvegarde | Version 9, copie de secours, migrations en chaîne |
| Plateforme | iPhone (Safari, PWA). App native Capacitor en phase 4 |
| Monétisation | Aucune |
| Moteur | Canvas 2D (Phaser reporté, voir [DECISIONS](docs/DECISIONS.md) D1) |

Reste à faire avant la phase 2 : vérifier l'affichage sur un vrai iPhone, valider l'équilibrage, passer aux grands nombres. Détail dans [HANDOFF](docs/HANDOFF.md).

## Lancer en local

Le code vit dans `app/`. Le dépôt GitHub a un `package.json` et un `vite.config.js` à la racine (root = `app/`, base = `/deepmine/`).

```bash
git clone https://github.com/gregoose92/deepmine.git
cd deepmine
npm install
npm run dev        # serveur Vite → http://localhost:5173/deepmine/
npm test           # tests de la logique pure (node --test)
npm run build      # tests + build de production dans dist/
npm run preview    # sert dist/ pour vérifier le build
```

Sur iPhone, tester la version en ligne après le déploiement, ou l'ouvrir en réseau local avec `npm run dev -- --host`.

## Arborescence

```
deepmine/
├── README.md              ← ce fichier
├── docs/                  ← source de vérité (voir index ci-dessous)
├── app/                   ← code du jeu (source)
│   ├── index.html
│   ├── src/
│   │   ├── core/          ← logique pure : état, tick, économie, prestige, hors-ligne
│   │   ├── render/        ← Canvas 2D : grille, effets, thème, jauge
│   │   ├── save/          ← sauvegarde versionnée et migrations
│   │   └── app/main.js    ← boucle 10 Hz, interface, boutique, événements
│   └── tests/             ← tests de core/ et simulation d'équilibrage
├── assets/                ← SVG (v4-etalon/ = style actuel)
└── design/wireframes/     ← maquettes d'écran (SVG)
```

## Index des documents

| Fichier | Contenu | Quand le lire |
|---|---|---|
| [`docs/HANDOFF.md`](docs/HANDOFF.md) | État, code, mécaniques, équilibrage, bugs, prochaines étapes, publication | **Pour reprendre le projet** |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Journal des décisions. Tableau récapitulatif en tête | Quand un choix change la direction |
| [`docs/GDD.md`](docs/GDD.md) | Game design : boucle, minerais, mineurs, paliers, prestige | Avant toute mécanique |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Logique pure / rendu, tick, sauvegarde, hors-ligne | Avant d'écrire du code |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Phases 1 à 4, critères de sortie | Pour savoir où on en est |
| [`docs/UI-UX.md`](docs/UI-UX.md) | Pouce, écran, boutique, accessibilité | Avant tout écran |
| [`docs/ART.md`](docs/ART.md) | Style v4 « lampe frontale », palette, volume | Avant tout asset |
| [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) | Code, nommage, tests, Git, langue | Avant chaque modification |
| [`docs/PLAN-PHASE1.md`](docs/PLAN-PHASE1.md) | Plan initial de la phase 1 (historique) | Pour le contexte |

## Règles de travail (résumé)

1. Réponses en français, techniques et visuelles (schémas, tableaux, arborescences).
2. Plan avant de coder, puis explication de ce qui a été fait et pourquoi.
3. Phase par phase : prototype, automatisation, contenu et prestige, mise en store.
4. Toute modification d'économie : relancer `node app/tests/sim-fast.mjs` et noter le rythme mesuré.
5. Tout changement de format de sauvegarde : incrémenter `SAVE_VERSION` et ajouter une migration avec son test.
