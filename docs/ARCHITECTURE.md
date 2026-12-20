# Architecture : DeepMine

> Mis à jour le 2026-12-20 pour refléter le code réel (JavaScript, pas TypeScript).

## 1. Principe directeur

La logique de jeu est pure et testable (`core/`). Le rendu, l'interface et la persistance dépendent d'elle, jamais l'inverse. Changer de moteur ne doit pas réécrire les équations.

## 2. Vue d'ensemble

```
┌───────────────────────────────────────────────┐
│  RENDU & INTERFACE      render/ · app/main.js │  Canvas 2D, boutique HTML, effets
└───────▲──────────────────────────┬────────────┘
        │ lecture de l'état        │ actions (tap, achats)
┌───────┴──────────────────────────▼────────────┐
│  BOUCLE 10 Hz           app/main.js           │  accumulateur, file d'actions
└───────▲──────────────────────────┬────────────┘
        │                          │
┌───────┴──────────────────────────▼────────────┐
│  LOGIQUE PURE           core/game.js          │  état, dégâts, minerais, mineurs,
│                                               │  paliers, remontée, hors-ligne
└───────▲──────────────────────────┬────────────┘
        │                          │
┌───────┴──────────────────────────▼────────────┐
│  PERSISTANCE            save/save.js          │  saveVersion, migrations, backup
└───────────────────────────────────────────────┘
```

## 3. Arborescence réelle

Voir [HANDOFF §2](HANDOFF.md). Le plan cible en TypeScript (`core/tick.ts`, `data/`, `tests/save/`) est abandonné pour la phase 1. Les modules sont regroupés dans `core/game.js` et `app/main.js`.

## 4. Règles de dépendance

| De | Vers | Autorisé |
|---|---|---|
| `render/` | `core/` | Oui |
| `app/` | `core/`, `save/`, `render/` | Oui |
| `save/` | `core/` (grille) | Oui |
| `core/` | rien | Aucune dépendance (ni DOM, ni canevas) |

## 5. Boucle de temps

- Tick logique : `TICK_SEC = 0,1 s`. Accumulateur dans `main.js`, indépendant du framerate.
- Les actions du joueur (tap, achat) sont appliquées au prochain tick via `applyAction`.
- Les coups des mineurs sont calculés dans `tick` (`minerAcc`) et renvoyés à l'appelant pour l'effet visuel.
- Régénération : une case blessée reprend 5 % de ses PV max par seconde après 10 s sans coup (`regen`).

## 6. Nombres

- Phase 1 : valeurs en `number`. `core/bignum.js` fournit `fmt()` (K, M, B, T, puis notation 1,2e15).
- Avant la phase 2 : remplacer le corps par break_infinity.js (mantisse et exposant).
- Pas de nombre brut hors de ce module pour l'affichage.

## 7. Sauvegarde

```json
{
  "saveVersion": 9,
  "savedAt": "2026-12-20T00:00:00Z",
  "state": { "...": "..." }
}
```

- Clé `deepmine`, copie de secours `deepmine.backup`.
- Une migration par version dans `save/save.js` (`migrations[v]` transforme v en v+1), appliquée en chaîne.
- Version future : refusée. Corruption : repli sur la copie.
- Toute migration vient avec son test dans `tests/game.test.js`.

## 8. Calcul hors-ligne

| Paramètre | Valeur |
|---|---|
| Plafond | 8 h (12 h avec le nœud 6) |
| Méthode | `dégâts/s des mineurs × min(Δt, plafond) × multiplicateur`, sans simulation case par case |
| Filons | Exclus |
| Affichage | Écran de retour avec le gain |

## 9. Décisions techniques

| Sujet | Choix en vigueur | Raison |
|---|---|---|
| Moteur | Canvas 2D nu | Prototype déjà en place, pas besoin de moteur (D1) |
| Langage | JavaScript (modules ES) | Simplicité, pas de build complexe ; TypeScript possible plus tard |
| Build | Vite (dépôt) + tests `node --test` | Déploiement GitHub Pages |
| Stockage | `localStorage` (clé `deepmine`) | Suffisant en PWA ; Capacitor Preferences en phase 4 |
