# Game Design Document : DeepMine

> Mis à jour le 2026-12-20. Le détail des chiffres est dans [HANDOFF §4](HANDOFF.md) ; l'historique des choix dans [DECISIONS](DECISIONS.md).

## 1. Boucle centrale

```
Taper la grille ──► Minerais (4 types selon le palier) ──► Mineurs automatiques
      ▲                                                        │
      │                                                        ▼
Améliorations ◄──── Achats (chaque amélioration a sa monnaie) ◄┘
      │
      ▼
Descendre (tableau cassé = +5 m) ──► Palier suivant ──► Remontée (diamants + arbre)
```

## 2. Ressources

| Ressource | Source | Usage | Statut |
|---|---|---|---|
| Cuivre | Tir de tous les paliers (P0 : 100 %) | Pioche I, mineur, Cadence | En place |
| Fer | P1 et plus | Pioche II, Mineur II, Formation, Flair | En place |
| Or | P2 et plus | Pioche III, Mineur III, Spécialisation, Équipe | En place |
| Cristal | P3 | Filon, Pioche IV, Expérience | En place |
| Diamants | Remontée | Arbre de surface (permanent) | En place |

Règle : une amélioration se paie toujours dans sa monnaie, pour toujours. Il n'y a plus d'argent, de brut, de convoyeur ni de porteur.

## 3. Actions du joueur

| Action | Effet |
|---|---|
| Taper une case | Inflige des dégâts (pioche), dépose des minerais, peut trouver un filon ou une pépite |
| Taper une case ★ | Filon doré : ×5 pendant 60 s |
| Activer la Ferveur | +50 % de dégâts pendant 30 s, recharge 300 s |
| Acheter ou améliorer un mineur | Production automatique : 1 dégât/s par mineur |
| Former un mineur | Spécialisation : foreur ou prospecteur |
| Remonter en surface | Diamants, reset des mineurs, améliorations et paliers |

## 4. Mineurs

| Élément | Règle |
|---|---|
| Achat | 100 cuivre, ×1,25 par achat |
| Amélioration | E1 Cadence (cuivre), E2 Flair (fer), E3 Équipe (or), E4 Expérience (cristal) |
| Formation | Mineur niveau 5 + B3 + palier P2 |
| Spécialisations | Foreur : ×1,5 de dégâts/s. Prospecteur : ×0,8 de dégâts/s, chance de filon doublée pour sa part |
| Hors-ligne | Les mineurs continuent, 8 h au maximum (12 h avec le nœud 6) |

## 5. Paliers de profondeur

Profondeur = tableaux cassés × 5 m. Un tableau de 48 cases (6 × 8) cassé fait descendre d'un niveau.

| Palier | Profondeur | Minerais | Déblocage |
|---|---|---|---|
| P0 | 0 à 50 m | Cuivre | Départ |
| P1 | 50 à 200 m | Cuivre, fer | Fer, Pioche II, Mineur II, Formation |
| P2 | 200 à 500 m | Cuivre, fer, or | Or, Pioche III, Mineur III, Spécialisations |
| P3 | 500 m + | Les 4 minerais | Cristal, Pioche IV, Filon, Expérience |

## 6. Remontée (prestige)

- Volontaire. Seuil : 520 m.
- Diamants = plancher(√(profondeur max / 50)), +10 % par diamant (bonus), nœuds 3 et 12 ensuite.
- Garde : diamants, arbre, objectifs, profondeur max.
- Remet à zéro : minerais, mineurs, améliorations, tableau, profondeur.
- L'arbre (12 nœuds) est décrit dans [HANDOFF §4](HANDOFF.md).

## 7. Objectifs

| Objectif | Récompense |
|---|---|
| Miner 100 minerais | 60 s de production |
| Avoir 10 mineurs | 60 s de production |
| Atteindre P1 (50 m) | 60 s de production |

## 8. Questions ouvertes

- [ ] Valeurs de Ferveur et de régénération.
- [ ] Sonar : branché ou non (nœud 11).
- [ ] Fonderie, raffiné et collection : abandonnés ou reportés en phase 3.
- [ ] Second niveau de prestige.
- [ ] Filons et hors-ligne : le hors-ligne exclut les filons (choix actuel).

## 9. Skins des mineurs

Les mineurs changent d'apparence avec leur équipement, comme la pioche (pickaxe-1 à 4).

- **Score d'équipement mineur** = somme des niveaux de toutes les améliorations de mineurs (A2, B2, C2, M1 à M4, X4, X5, E1 à E4). Une somme, pour que les seuils 25, 50 et 100 restent atteignables (Mineur I est plafonné à 10).
- **Stades** : 0 (moins de 10), 1 (10 à 24), 2 (25 à 49), 3 (50 à 99), 4 (100 et plus). Mêmes seuils que les milestones.
- **Variantes** : base, Foreur, Prospecteur. Total : 15 skins (5 stades × 3 variantes).
- **Code** : clé `miner_${variante}_${stade}`, dérivée à l'exécution. Aucune donnée nouvelle, aucune migration. Le changement de skin est immédiat.
