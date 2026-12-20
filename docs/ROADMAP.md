# Roadmap : DeepMine

Avancement strict phase par phase. Une phase ne commence que lorsque la précédente remplit ses critères de sortie.

## Vue d'ensemble

```
Phase 1          Phase 2              Phase 3                Phase 4
Prototype   ──►  Automatisation  ──►  Contenu & prestige ──► Mise en store
[  en cours ]    [  à venir      ]    [  à venir         ]    [  à venir ]
```

## Phase 1 · Prototype jouable

| Tâche | Statut |
|---|---|
| Choix du moteur et de la plateforme | ✔ PWA iPhone, Canvas 2D, coupe verticale, prestige volontaire (D1, D2, D5, D6) |
| Squelette du projet, tests qui tournent | ☐ |
| Logique pure : état, tick 10 Hz, production | ☐ |
| Tap : creuser une case, minerai brut | ☐ |
| Une foreuse, un coût, un achat | ☐ |
| Sauvegarde locale versionnée (`saveVersion` = 1) | ☐ |
| Affichage minimal, cibles 44 px | ☐ |

Détail des tâches, arborescence et écarts avec le prototype : [`PLAN-PHASE1.md`](PLAN-PHASE1.md).

**Critère de sortie** : on peut creuser, acheter une foreuse, fermer l'app, revenir et retrouver sa progression.

## Phase 2 · Automatisation

| Tâche | Statut |
|---|---|
| 4 à 5 machines (foreuse, convoyeur, fonderie, vente) | ☐ |
| Upgrades avec coûts croissants | ☐ |
| Grands nombres validés sur plusieurs ordres de grandeur | ☐ |
| Calcul hors-ligne plafonné + écran de retour | ☐ |
| Équilibrage initial (courbes de coût) | ☐ |

**Critère de sortie** : une session de 30 min est autonome et la progression ne bloque pas.

## Phase 3 · Contenu et prestige

| Tâche | Statut |
|---|---|
| Paliers de profondeur P0 à P3 | ☐ |
| Nouveaux minerais avec rendu lumineux | ☐ |
| Prestige : reset, cristaux, multiplicateur | ☐ |
| Audio et retours haptiques | ☐ |
| Migrations de sauvegarde testées | ☐ |

**Critère de sortie** : un cycle complet tap, automatisation, palier, prestige est jouable de bout en bout.

## Phase 4 · Mise en store

| Tâche | Statut |
|---|---|
| Icônes, splash, captures d'écran | ☐ |
| Build Android et iOS via Capacitor | ☐ |
| Tests internes (TestFlight, Play Console interne) | ☐ |
| Textes, politique de confidentialité, fiches store | ☐ |
| Monétisation finalisée (si retenue) | ⚠️ En attente |

**Critère de sortie** : build validé sur les deux plateformes et fiche store prête.

## Journal

| Date | Événement |
|---|---|
| 2026-12-19 | Création de la documentation de base |
| 2026-12-19 | Analyse du prototype : plan phase 1 en PWA proposé (PLAN-PHASE1.md), en attente de validation de Greg |
| 2026-12-20 | Greg valide les recommandations : D1, D5, D6 tranchés, phase 1 peut démarrer |
