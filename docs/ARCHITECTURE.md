# Architecture : DeepMine

## 1. Principe directeur

Séparer strictement **la logique de jeu** (pure, testable, sans dépendance au moteur) de **le rendu** (UI, animations, sons). Changer de moteur ne doit pas obliger à réécrire les équations.

## 2. Vue d'ensemble

```
┌──────────────────────────────────────────────┐
│                 RENDU (moteur)               │
│  Phaser / Godot : scènes, UI, animations     │
└───────────────▲──────────────────┬───────────┘
                │ état (lecture)   │ actions (intentions)
                │                  ▼
┌───────────────┴──────────────────────────────┐
│          COUCHE APPLICATION                  │
│  Boucle tick fixe (10 Hz) · file d'actions   │
└───────────────▲──────────────────┬───────────┘
                │                  │
┌───────────────┴──────────────────▼───────────┐
│          LOGIQUE DE JEU (pure)               │
│  État · production · coûts · paliers · prestige│
│  Aucun import du moteur                      │
└───────────────▲──────────────────┬───────────┘
                │                  │
┌───────────────┴──────────────────▼───────────┐
│          PERSISTANCE                         │
│  Sauvegarde versionnée (saveVersion)         │
│  Stockage : Preferences / IndexedDB          │
└──────────────────────────────────────────────┘
```

## 3. Arborescence cible (indicative)

```
deepmine/
├── docs/                    # Documentation (ce dossier)
├── src/
│   ├── core/                # LOGIQUE PURE, zéro dépendance moteur
│   │   ├── state.ts         # Structure de l'état
│   │   ├── tick.ts          # Avancer le jeu d'un pas fixe
│   │   ├── production.ts    # Calcul des débits
│   │   ├── costs.ts         # Coûts et montées de prix
│   │   ├── depth.ts         # Paliers de profondeur
│   │   ├── prestige.ts      # Reset et gain de cristaux
│   │   ├── offline.ts       # Calcul hors-ligne plafonné
│   │   └── bignum.ts        # Grands nombres (wrapper)
│   ├── save/
│   │   ├── serialize.ts     # État ↔ JSON
│   │   ├── migrations.ts    # Migrations par saveVersion
│   │   └── storage.ts       # Accès au stockage local
│   ├── app/
│   │   ├── loop.ts          # Boucle 10 Hz, file d'actions
│   │   └── actions.ts       # Intentions du joueur
│   ├── render/              # DÉPENDANT DU MOTEUR
│   │   ├── scenes/
│   │   ├── ui/
│   │   └── fx/
│   └── data/                # Définitions statiques (machines, paliers)
├── tests/
│   ├── core/                # Tests unitaires de la logique
│   └── save/                # Tests de migration
└── README.md
```

## 4. Règles de dépendance

| De | Vers | Autorisé |
|---|---|---|
| `render/` | `app/`, `core/`, `data/` | Oui |
| `app/` | `core/`, `save/` | Oui |
| `core/` | `data/` uniquement | Oui |
| `core/` | `render/`, moteur, DOM | **Non** |
| `save/` | `core/` | Oui |

## 5. Boucle de temps

- **Tick logique fixe** : 10 Hz (100 ms), indépendant du framerate.
- Accumulateur : le rendu avance à son rythme, la logique consomme le temps par pas de 100 ms.
- Les actions du joueur sont mises en file et appliquées au prochain tick.

## 6. Grands nombres

- Dès le départ, toutes les quantités passent par `bignum.ts`.
- Option : `break_infinity.js` ou format notation scientifique maison.
- Interdiction de stocker une quantité en `number` brut hors de ce wrapper.

## 7. Sauvegarde

```json
{
  "saveVersion": 1,
  "savedAt": "2026-12-19T00:00:00Z",
  "state": { "...": "..." }
}
```

- `saveVersion` incrémenté à chaque changement de format.
- `migrations.ts` : une fonction par version, appliquée en chaîne.
- Sauvegarde locale d'abord ; sync cloud (Firebase) reportée après le MVP.

## 8. Calcul hors-ligne

| Paramètre | Valeur proposée |
|---|---|
| Plafond de temps hors-ligne | 8 h (à valider) |
| Méthode | `production × min(Δt, plafond)`, pas de simulation tick par tick |
| Affichage | Écran de retour avec gains détaillés |

## 9. Décisions techniques ouvertes

| Sujet | Options | Reco |
|---|---|---|
| Moteur | Phaser 3 + Capacitor / Godot 4 / Unity 2D | Phaser + Capacitor |
| Langage | TypeScript | TypeScript |
| Stockage | Capacitor Preferences / IndexedDB | Capacitor Preferences |
