# DeepMine

Jeu mobile idle/incrémental de minage, pour iPhone. On casse des cailloux, on recrute des mineurs, on descend de couche en couche, puis on **remonte en surface** pour gagner des diamants et des bonus permanents.

| | |
|---|---|
| Jouer | https://gregoose92.github.io/deepmine/ |
| Dépôt | https://github.com/gregoose92/deepmine |
| Reprendre le projet | [docs/HANDOFF.md](docs/HANDOFF.md) |

## Statut (2026-12-20)

| Élément | État |
|---|---|
| Phase | 1 terminée, phase 2 bien avancée (voir [ROADMAP](docs/ROADMAP.md)) |
| Version | Sauvegarde v13 · options de pioche et de mineurs · types de mineurs · trésors · profondeur et événements · 15 skins · PWA installable |
| Stack | Vite + JavaScript (modules ES) + Canvas 2D, publié sur GitHub Pages |
| Plateforme | iPhone via Safari. App native (Capacitor) plus tard |
| Monétisation | Aucune |
| À faire en premier | 2 bugs à corriger ([HANDOFF §5](docs/HANDOFF.md)), test sur vrai iPhone |

## Lancer en local

Depuis le dépôt GitHub (qui contient `package.json` et `vite.config.js` à la racine) :

```bash
git clone https://github.com/gregoose92/deepmine.git
cd deepmine
npm install
npm run dev        # http://localhost:5173/deepmine/
npm test           # tests de la logique (node --test)
npm run build      # tests + build dans dist/
npm run preview    # sert dist/
```

Sur iPhone en réseau local : `npm run dev -- --host`, puis ouvrir l'adresse affichée.

## Le jeu en un coup d'œil

```
  Tap ──► dégâts ──► minerais (cuivre, fer, or, cristal selon la couche)
   │                       │
   │        mineurs ◄──────┤ achats (chaque amélioration a sa monnaie)
   ▼                       ▼
 tableau 6 × 8 cassé ──► +5 m ──► couches, jalons, trésors, événements
                                        │
                               520 m ──► remontée : diamants, arbre de surface
```

## Documents

| Fichier | Contenu |
|---|---|
| [HANDOFF](docs/HANDOFF.md) | État, arborescence, bugs, prochaines étapes, publication |
| [GDD](docs/GDD.md) | Règles du jeu |
| [BALANCE](docs/BALANCE.md) | Toutes les valeurs chiffrées |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Logique pure, boucle, sauvegarde |
| [ROADMAP](docs/ROADMAP.md) | Phases et avancement |
| [UI-UX](docs/UI-UX.md) | Écran, boutique, retours visuels |
| [ART](docs/ART.md) | Style v4, assets en service |
| [CONVENTIONS](docs/CONVENTIONS.md) | Code, tests, sauvegarde, Git |
| [DECISIONS](docs/DECISIONS.md) | Décisions en vigueur |
| `docs/archive/` | Anciennes specs complètes, pour mémoire |

## Règles de travail

1. Français, technique et visuel. Plan avant de coder, puis expliquer quoi et pourquoi.
2. Un fil par métier (dev, game designer, DA, UI), chacun dans son périmètre.
3. Économie modifiée : mettre à jour BALANCE et remesurer avec `sim-fast.mjs`.
4. Format de sauvegarde modifié : `SAVE_VERSION` + migration + test.
5. Après chaque version : resynchroniser le dépôt ([HANDOFF §8](docs/HANDOFF.md)).
