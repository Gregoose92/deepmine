# Équilibrage : valeurs en vigueur dans le code

Source : `app/src/core/game.js` (2026-12-20). En cas d'écart, le code fait foi. Après toute modification d'économie : mettre ce fichier à jour et relancer `node app/tests/sim-fast.mjs`.

## 1. Constantes

| Constante | Valeur | Constante dans le code |
|---|---|---|
| Tick | 0,1 s (10 Hz) | `TICK_SEC` |
| Grille | 6 colonnes × 8 lignes visibles | `COLS`, `VISIBLE_ROWS` |
| Profondeur | tableaux cassés × 5 m (×1,2 avec le nœud 9) | `ROW_M` |
| PV d'un caillou | `2280 × 1,09^(m/10)`, ±20 % de jitter, 12 % de cases vides | `PV_BASE` |
| Remise en état d'une case | après 10 s sans coup : +5 % des PV max par seconde | `regen` |
| Seuil de remontée | 520 m | `PRESTIGE_MIN_M` |
| Hors-ligne | mineurs seuls, 8 h (12 h avec le nœud 6) | `M.offlineCapSec` |

## 2. Minerais par palier

| Palier | Profondeur | Cuivre | Fer | Or | Cristal |
|---|---|---|---|---|---|
| P0 | 0 à 50 m | 100 % | · | · | · |
| P1 | 50 à 200 m | 60 % | 40 % | · | · |
| P2 | 200 à 500 m | 40 % | 30 % | 30 % | · |
| P3 | 500 m + | 25 % | 25 % | 25 % | 25 % |

Chaque point de dégât dépose des minerais selon cette table (valeur espérée, déterministe). Le nœud 5 ajoute +20 % de poids au cuivre.

## 3. Catalogue d'améliorations (monnaie fixe à vie)

Coût au niveau `n` = `base × croissance^n`. « Déblocage » : palier ou condition.

### Pioche (onglet Pioche)

| Code | Nom | Effet par niveau | Monnaie | Base | ×/niv | Max | Déblocage |
|---|---|---|---|---|---|---|---|
| A1 | Pioche I | +1 dégât | cuivre | 20 | 1,5 | 10 | P0 |
| B1 | Pioche II | +5 dégâts | fer | 400 | 1,6 | 10 | P1 |
| C1 | Pioche III | +25 dégâts | or | 600 | 1,6 | 10 | P2 |
| D2 | Pioche IV | +100 dégâts | cristal | 100 | 1,6 | 10 | P3 |
| D1 | Filon | +1 % de chance de filon | cristal | 40 | 1,5 | 10 | P3 |
| A4 | Critique | +2 % de chance critique (base 5 %, plafond 50 %) | cuivre | 150 | 1,4 | 10 | P0 |
| A5 | Multiplicateur critique | +0,25 (base ×2) | cuivre | 400 | 1,5 | 10 | A4 niv. 3 |
| A6 | Autoclick | 0,5 coup/s + 0,1 par niveau | cuivre | 1 500 | 1,4 | 10 | A1 niv. 5 |
| A7 | Voisins | +3 % de frapper les 4 cases voisines | cuivre | 800 | 1,4 | 10 | A1 niv. 5 |
| B4 | Critique II | +3 % critique, +0,5 multiplicateur | fer | 300 | 1,5 | 10 | P1 |
| B5 | Autoclick II | +0,2 coup/s par niveau (si A6 acheté) | fer | 600 | 1,5 | 10 | P1 |
| B6 | Voisins II | +3 % voisins et diagonales | fer | 900 | 1,5 | 10 | P1 |
| X1 | Explosifs | Détonation tous les `60 − 5n` coups (min 30) : 2 × dégâts sur 4 cases | cuivre | 600 | 1,45 | 10 | A1 niv. 3 |
| X2 | Lampe frontale | +0,25 % de chance de trésor | fer | 400 | 1,45 | 10 | P1 |
| X3 | Tunnelier | Toutes les 20 s, une ligne de 6 cases, `niveau A1` dégâts (min 1) | or | 2 500 | 1,5 | 10 | P2 |
| X6 | Boussole à trésors | +0,25 % de pépite géante et de relique | or | 1 000 | 1,5 | 10 | P2 |

### Mineurs (onglet Mineurs)

| Code | Nom | Effet par niveau | Monnaie | Base | ×/niv | Max | Déblocage |
|---|---|---|---|---|---|---|---|
| — | Achat de mineur | +1 mineur, 1 dégât/s | cuivre | 100 | 1,25 | ∞ | P0 |
| A2 | Mineur I | +1 dégât/s par mineur | cuivre | 30 | 1,3 | 10 | P0 |
| B2 | Mineur II | +5 dégâts/s par mineur | fer | 300 | 1,4 | 10 | P1 |
| C2 | Mineur III | +25 dégâts/s par mineur | or | 500 | 1,4 | 10 | P2 |
| B3 | Formation | Ouvre les spécialisations | fer | 800 | · | 1 | P1 |
| E1 | Cadence | +5 % de dégâts/s | cuivre | 40 | 1,4 | 10 | P0 |
| E2 | Flair | +1 % de chance de filon des mineurs | fer | 120 | 1,4 | 10 | P1 |
| E3 | Équipe | +5 % de dégâts des mineurs | or | 300 | 1,5 | 10 | P2 |
| E4 | Expérience | +15 % de dégâts des mineurs | cristal | 20 | 1,6 | 10 | P3 |
| M1 | Critique mineur | +1 % critique (base 3 %, plafond 50 %) | cuivre | 300 | 1,4 | 10 | 1 mineur |
| M2 | Zone mineur | +2 % de dégâts des mineurs (écart, voir HANDOFF §5) | cuivre | 1 000 | 1,5 | 10 | B3 |
| M3 | Équipe critique | +2 % critique, +0,5 multiplicateur des mineurs | fer | 500 | 1,5 | 10 | P1 |
| M4 | Cadence mineur | +1 % de cadence | cuivre | 400 | 1,4 | 10 | 1 mineur |
| X4 | Chariot | +2 % de minerais | cuivre | 1 000 | 1,5 | 10 | 5 mineurs |
| X5 | Galerie | +10 % de cadence des mineurs | fer | 1 500 | 1,6 | 5 | P1 |

Spécialisation (un mineur libre) : 800 or (−20 % avec le nœud 8). Condition : B3, A2 niveau 5, palier P2. Foreur : ×1,5 de dégâts/s. Prospecteur : ×0,8 de dégâts/s, chance de filon des mineurs augmentée proportionnellement à sa part.

### Types de mineurs (onglet Mineurs, sauvegarde v13)

| Code | Nom | Effet par niveau | Monnaie | Base | ×/niv | Max | Condition |
|---|---|---|---|---|---|---|---|
| T1 | Équipe I | +0,5 % de dégâts par mineur de base | cuivre | 300 | 1,4 | 10 | B3 |
| T2 | Équipe II | +0,5 % de dégâts des mineurs de base | fer | 1 200 | 1,5 | 10 | P1 |
| T3 | Forage I | +5 % de dégâts/s des foreurs | cuivre | 500 | 1,4 | 10 | 1 foreur |
| T4 | Forage II | +5 % de dégâts/s des foreurs | fer | 2 000 | 1,5 | 10 | P1, 1 foreur |
| T5 | Concentration | +1 s de Forage | or | 4 000 | 1,5 | 5 | P2, stade 2 |
| T6 | Flair I | +0,5 % de chance de trésor | cuivre | 400 | 1,4 | 10 | 1 prospecteur |
| T7 | Flair II | +0,5 % de chance de filon des mineurs | fer | 1 500 | 1,4 | 10 | P1, 1 prospecteur |
| T8 | Sonde | +1 s de Détecteur (**sans effet** : Détecteur pas codé) | or | 5 000 | 1,5 | 5 | P2, stade 2 |

| Capacité | Règle dans le code |
|---|---|
| Passif Équipe (base) | +0,5 % de dégâts par mineur de base au-delà du premier, plafond +15 %, + T1/T2 |
| Synergie Binôme | 5 foreurs et 5 prospecteurs : +10 % de dégâts des mineurs |
| Synergie Équipe complète | 5 de base, 5 foreurs, 5 prospecteurs : +5 % de minerais |
| Forage (stade ≥ 2, automatique) | Foreurs ×2 pendant 15 s (20 s au stade 3, + T5), toutes les 90 s. Éclat du stade 4 : pas codé |
| Coup d'équipe (stade ≥ 2, automatique) | 3 coups de la puissance du tap sur une case toutes les 30 s (25 s au stade 3) ; stade 4 : une ligne de 4 cases |
| Détecteur (prospecteur) | **Pas codé** |
| Effet monde foreur | +0,5 % par foreur (plafond 10 %) qu'un tableau cassé compte double (+5 m) |
| Effet monde prospecteur | +1 % de géode par prospecteur (plafond 10 %) |

**Milestones** : les options A4, A5, A6, A7, B4, B5, B6, M1 à M4, T1 à T4 doublent leur effet à chaque palier de niveau atteint (10, 25, 50, 100) : ×2, ×4, ×8, ×16. Les autres améliorations n'en ont pas.

## 4. Formules principales

| Calcul | Formule |
|---|---|
| Dégâts du tap | `(1 + A1 + 5·B1 + 25·C1 + 100·D2) × nœud 1 (×1,1) × nœud 12 (×1,05) × Ferveur (×1,5) × reliques tap × succès dégâts (≤ +10 %) × jalons 100 m (≤ +10 %)` |
| Dégâts/s des mineurs (appliqués par paquets : un coup de mineur prend tout le dégât accumulé, plafonné aux PV de la case ; le filon est tiré par paquet) | `poids × (1 + A2 + 5·B2 + 25·C2) × nœud 7 × cadence (E1, M4, X5) × équipe (E3, E4) × critique mineur × zone M2 × nœud 12 × Ferveur × reliques mineur × succès mineurs × Source (×1,5)`. Poids : libre 1, foreur 1,5, prospecteur 0,8 |
| Multiplicateur de minerais | `(1 + 0,1 × diamants) × nœud 3 × nœud 12 × rune (×2) × (1 + min(30 %, succès ≤ 15 % + X4 + record))` |
| Bonus de collection | musée complet +5 % sur le minerai du palier, gemmes +1 % chacune (max 8 %), plafond +20 % |
| Filon | gain ×10. Chance = 2 % + D1 + 5 % (nœud 2) + reliques filon, plafond 50 % |
| Filon doré (★) | Une case ★ par tableau. La toucher : ×5 pendant 60 s |
| Pépite | Caillou détruit : `0,5 × PV max × multiplicateur` |
| Boosts | Ferveur +50 % dégâts, 30 s, recharge 300 s. Surchauffe : autoclick ×2, 10 s, recharge 180 s. Ruée : multiplicateur critique ×2, 20 s, recharge 240 s. Un seul boost actif à la fois |

## 5. Trésors (un tirage par caillou détruit)

| Palier | Fossile | Gemme | Géode | Bourse | Coffre | Pépite géante | Rune | Relique |
|---|---|---|---|---|---|---|---|---|
| P0 | 4 % | · | · | 1 % | · | · | · | · |
| P1 | 3 % | 2 % | 1 % | 2 % | 1 % | · | 1 % | · |
| P2 | 3 % | 2 % | 2 % | 2 % | 2 % | 0,5 % | 2 % | 1,5 % |
| P3 | 2 % | 2 % | 2 % | 2 % | 2 % | 0,5 % | 2 % | 3,5 % |

| Trésor | Effet |
|---|---|
| Fossile | Musée : 3 par palier. Doublon : 50 minerais |
| Gemme | 2 en P1, 3 en P2, 3 en P3. Doublon : 50 minerais |
| Géode | +100 minerais du palier |
| Bourse | `0,5 × PV max` minerais du palier |
| Coffre / Pépite géante | `2 ×` / `5 × PV max`, répartis selon la table |
| Rune | Minerais ×2 pendant 30 s |
| Relique | +1 % tap, mineurs ou filon (catégorie la moins fournie). Max 6 par partie, +3 diamants une fois au sixième. Au-delà : 100 minerais |

## 6. Profondeur

| Élément | Règle |
|---|---|
| Jalon (tous les 50 m) | 60 s de production des mineurs + un trésor garanti (sans « rien ») |
| Jalon de 100 m | +1 % de dégâts du tap pour la partie, plafond +10 % (remis à zéro à la remontée) |
| Record au-delà de 500 m | +1 % de minerais par 50 m de record, plafond +10 % |

| Événement | Palier | Chance par tableau | Durée | Effet |
|---|---|---|---|---|
| Éboulement | P1 | 3 % | 10 s | PV des cases ×1,3 |
| Filon de fer | P1 | 2 % | 30 s | Fer ×2 |
| Source souterraine | P2 | 1,5 % | 60 s | Mineurs ×1,5 |
| Taupe | P2 | 1 % | 5 s | La toucher : 5 × PV max |
| Veine de cristal | P3 | 1 % | 45 s | Cristal ×2 |
| Géode géante | P3 | 0,5 % | 1 tableau | Le tableau compte pour 2 |

Un seul événement à la fois.

## 7. Succès et objectifs

| Succès (permanents) | Condition | Bonus |
|---|---|---|
| Premier coup | 100 coups | +1 % dégâts |
| Casseur | 1 000 cailloux | +2 % minerais |
| Critique | 500 critiques | +1 % chance critique |
| Chaîne | 100 coups voisins | +1 % voisins |
| Équipe | 10 mineurs | +2 % dégâts des mineurs |
| P1, P2, P3 | profondeur max 50 / 200 / 500 m | +3 % minerais chacun |

Objectifs de départ (récompense = 60 s de production, min 10) : miner 100 minerais, avoir 10 mineurs, atteindre 50 m. Plafonds : minerais +15 % (succès), dégâts +10 %.

## 8. Arbre de surface (diamants)

| # | Nœud | Effet | Coût | Req | Branché |
|---|---|---|---|---|---|
| 1 | Pioche solide | +10 % dégâts du tap | 1 | · | ✅ |
| 2 | Vision profonde | +5 % de chance de filon | 2 | 1 | ✅ |
| 3 | Veine riche | +10 % de minerais | 1 | · | ✅ |
| 4 | Démarrage rapide | 500 cuivre au départ | 2 | · | ✅ |
| 5 | Cuivre abondant | +20 % de poids du cuivre | 3 | 4 | ✅ |
| 6 | Réserve | Hors-ligne 12 h | 3 | · | ✅ |
| 7 | Mineurs efficaces | +10 % dégâts/s des mineurs | 1 | · | ✅ |
| 8 | Formation accélérée | −20 % formation et spécialisation | 3 | 7 | ✅ |
| 9 | Tunnels | +20 % de profondeur | 4 | · | ✅ |
| 10 | Diamant veineux | +10 % de diamants | 5 | 9 | ✅ |
| 11 | Sonar | Case à filon garanti | 4 | 2 | ❌ `live: false`, affiché « bientôt » |
| 12 | Cœur de mine | +5 % dégâts et minerais | 8 | 10 | ✅ |

Diamants à la remontée : `plancher(√(profondeur max / 50))`, ×1,1 avec le nœud 10. +10 % de minerais par diamant possédé (non dépensé).

## 9. Rythme mesuré

| Jalon | Cible | Dernière mesure (dev, `PV_BASE` = 2280, types de mineurs inclus) | Audit (seed 1234, version v12) |
|---|---|---|---|
| P1 (50 m) | ≈ 30 min | 30,3 min · 29,8 min (seeds 1234 et 42) | 30,5 min |
| P2 (200 m) | ≈ 1 h | · | 56,5 min |
| P3 (500 m) | · | · | 1 h 42 |
| 1ʳᵉ remontée (520 m) | ≈ 2 h | 1 h 45 à 1 h 50 | 1 h 45 |

Historique de `PV_BASE` : 10 → 20 (équilibrage v1) → 2150 (v2) → 2300 (options v4/v5) → 1970 (dégâts des mineurs groupés) → 2280 (types de mineurs).
