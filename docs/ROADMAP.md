# Roadmap : DeepMine

> Mise à jour le 2026-12-20. Une phase ne commence que lorsque la précédente remplit ses critères de sortie.

## Vue d'ensemble

```
Phase 1          Phase 2              Phase 3                Phase 4
Prototype   ──►  Automatisation  ──►  Contenu & prestige ──► Mise en store
[ ≈ fini ]       [ partielle  ]       [ partielle       ]    [ à venir ]
```

## Phase 1 · Prototype jouable

| Tâche | Statut |
|---|---|
| Choix du moteur et de la plateforme | ✅ Canvas 2D, PWA iPhone (D1, D2) |
| Squelette, tests qui tournent | ✅ `npm test` |
| Logique pure : état, tick 10 Hz, production | ✅ |
| Tap : creuser une case, minerais | ✅ Grille 6 × 8 |
| Mineurs : achat et amélioration | ✅ (remplacent la foreuse) |
| Sauvegarde versionnée | ✅ v9 + copie de secours |
| Affichage minimal, cibles 44 pt | ✅ Cases ~65 pt, boutons ≥ 44 pt |
| Vérification sur vrai iPhone | ⏳ |

**Critère de sortie** : creuser, acheter un mineur, fermer l'app, revenir et retrouver sa progression. ✅ (à confirmer sur iPhone).

## Phase 2 · Automatisation

| Tâche | Statut |
|---|---|
| Machines | ◐ Mineurs en place. Convoyeur, fonderie et vente retirés du design |
| Upgrades avec coûts croissants | ✅ Monnaie fixe par amélioration |
| Formation et spécialisations | ✅ |
| Grands nombres validés | ⏳ `number` seulement, break_infinity à faire |
| Hors-ligne plafonné + écran de retour | ✅ Plafond 8 h |
| Équilibrage initial | ✅ Balance v2 (29 min pour P1) |

**Critère de sortie** : une session de 30 min est autonome et la progression ne bloque pas. ◐ À valider par le test de jeu.

## Phase 3 · Contenu et prestige

| Tâche | Statut |
|---|---|
| Paliers P0 à P3 et 4 minerais | ✅ |
| Nouveaux minerais avec rendu lumineux | ◐ Style v4, à compléter sur les minerais |
| Remontée, diamants, arbre de surface | ✅ 11 nœuds sur 12 |
| Objectifs et filons dorés | ✅ |
| Audio et retours haptiques | ⏳ |
| Migrations testées | ✅ Tests v5→v6 et v7→v8 ; v8→v9 à ajouter |

**Critère de sortie** : un cycle complet tap, automatisation, palier, remontée est jouable de bout en bout. ◐ Presque.

## Phase 4 · Mise en store

| Tâche | Statut |
|---|---|
| Icônes, splash, captures | ⏳ Icône `assets/icon.svg` v4 à produire en PNG |
| Build Android et iOS via Capacitor | ⏳ |
| Tests internes (TestFlight, Play interne) | ⏳ |
| Textes, politique de confidentialité, fiches | ⏳ |
| Monétisation | Aucune (décision de Greg) |

## Journal

| Date | Événement |
|---|---|
| 2026-12-19 | Création de la documentation de base |
| 2026-12-19 | Plan phase 1 en PWA, décisions D1 à D11 |
| 2026-12-19 | Économie multi-minerais (spec v3), mineurs, remontée, boutique |
| 2026-12-20 | Grille 6 × 8, barres de PV retirées, boutique 3 onglets, sauvegarde v8 puis v9 |
| 2026-12-20 | Équilibrage v1 puis v2 (P1 en 29 min, premier prestige ≈ 1 h 55) |
| 2026-12-20 | Documentation de reprise (HANDOFF) |
