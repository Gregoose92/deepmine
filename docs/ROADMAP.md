# Roadmap : DeepMine

> Mise à jour le 2026-12-20. Une phase se termine quand ses critères de sortie sont remplis.

```
Phase 1            Phase 2               Phase 3                 Phase 4
Prototype     ──►  Automatisation   ──►  Contenu & prestige ──►  Mise en store
[ fait ]           [ presque fait ]      [ bien avancée ]        [ à venir ]
```

## Phase 1 · Prototype jouable ✅

| Tâche | Statut |
|---|---|
| PWA iPhone en Canvas 2D | ✅ |
| Logique pure, tick 10 Hz, tests | ✅ |
| Grille de cailloux, descente par tableau | ✅ |
| Sauvegarde versionnée avec copies | ✅ v13 |
| Publication sur GitHub Pages | ✅ |

Critère : creuser, acheter un mineur, fermer, revenir et retrouver sa progression. ✅

## Phase 2 · Automatisation

| Tâche | Statut |
|---|---|
| Mineurs : achat, niveaux, formation, spécialisations, options | ✅ |
| Améliorations à monnaie fixe, milestones | ✅ |
| Hors-ligne plafonné + écran de retour | ✅ |
| Équilibrage mesuré par simulation | ✅ P1 ≈ 30 min, remontée ≈ 1 h 45 |
| Robustesse (audit 1 à 5) | ✅ |
| Corriger les bugs Surchauffe/Ruée et diamants (HANDOFF §5) | ⏳ |
| Manifeste PWA, service worker, CSP | ✅ |
| Grands nombres (break_infinity) | ⏳ |
| Test sur vrai iPhone | ⏳ |

Critère : une session de 30 min est autonome et rien ne bloque. À valider sur iPhone.

## Phase 3 · Contenu et prestige

| Tâche | Statut |
|---|---|
| 4 paliers, 4 minerais, couches nommées | ✅ |
| Trésors et collection | ✅ |
| Jalons, records, événements | ✅ |
| Remontée et arbre de surface | ✅ (sonar à brancher) |
| Succès, objectifs, boosts | ✅ |
| Skins des mineurs (15) | ✅ |
| Types de mineurs (T1-T8, capacités, synergies) | ✅ sauf Détecteur |
| Cailloux Gemini, jauge habillée (fill, curseur, jalons, record) | ⏳ Assets prêts |
| Audio, vibrations, écran Réglages | ⏳ |

Critère : un cycle complet tap, automatisation, palier, remontée, sans bug bloquant.

## Phase 4 · Mise en store

| Tâche | Statut |
|---|---|
| Icône, splash, captures | ⏳ |
| Build iOS (Capacitor), TestFlight | ⏳ |
| Fiche store, politique de confidentialité | ⏳ |
| Monétisation | Aucune (décision de Greg) |

## Journal

| Date | Étape |
|---|---|
| 2026-12-19 | Docs, plan phase 1, premier jouable (artefact) |
| 2026-12-19 | Grille de cailloux, spec v2 (PV, mineurs, remontée), style v4, économie 4 minerais |
| 2026-12-20 | Grille 6 × 8, boutique à onglets, équilibrage v1 et v2, publication GitHub Pages |
| 2026-12-20 | Trésors (v10), options v4/v5 (v11), assets Gemini, profondeur (v12), audit et correctifs |
| 2026-12-20 | Types de mineurs, PWA (manifeste, service worker, CSP), sauvegarde v13 |
| 2026-12-20 | Réécriture complète de la documentation |
