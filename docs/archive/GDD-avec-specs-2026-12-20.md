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

## 10. Profondeur : couches, jalons, événements, barre

Objectif : donner envie de creuser. Une couche nommée, un jalon, un événement rare, et toujours un prochain objectif visible.

### Couches (paliers visuels)

| Couche | Profondeur | Nom | Ambiance | Minerais | Palier |
|---|---|---|---|---|---|
| 1 | 0 à 50 m | Terre arable | Brun, cailloux ronds | Cuivre | P0 |
| 2 | 50 à 200 m | Argile et grès | Ocre, strates visibles | Cuivre, fer | P1 |
| 3 | 200 à 500 m | Calcaire karstique | Gris bleuté, stalactites | Cuivre, fer, or | P2 |
| 4 | 500 m et plus | Cristal profond | Violet, cristaux lumineux | Les 4 | P3 |

Une sous-couche nommée à chaque jalon de 50 m (ex. « Argile rouge » à 100 m). Cela donne un nom à chaque étape.

### Jalons (tous les 50 m, puis tous les 100 m après 500 m)

| Jalon | Récompense |
|---|---|
| Chaque jalon | 60 s de production de mineurs, et un trésor garanti (tirage du palier, sans « Rien ») |
| Tous les 100 m (100, 200, 300…) | +1 % de dégâts permanent, reset au prestige, cumul plafonné à +10 % |
| Record personnel (au-delà du meilleur) | Affiché « Meilleure : X m ». Chaque nouveau record au-delà de 500 m donne +1 % de minerais permanent, plafond +10 % |

### Événements rares (chance par tableau cassé)

| Événement | Palier minimal | Chance | Effet | Durée |
|---|---|---|---|---|
| Éboulement | P1 | 3 % | Les PV des cailloux de la grille +30 %, aucun minerai ajouté | 10 s |
| Filon de fer | P1 | 2 % | Fer ×2 | 30 s |
| Source souterraine | P2 | 1,5 % | Mineurs ×1,5 | 60 s |
| Taupe | P2 | 1 % | Une taupe traverse la grille. La toucher donne 5 × PV max de minerais. Elle disparaît après 5 s | 5 s |
| Veine de cristal | P3 | 1 % | Cristal ×2 | 45 s |
| Géode géante | P3 | 0,5 % | Le tableau suivant compte pour 2 (2 × 5 m) | 1 tableau |

Un seul événement actif à la fois. Les événements ne se cumulent pas avec les runes (la rune reste sur les minerais ×2).

### Barre de profondeur

- Placée hors de la grille, dans une marge de 28 pt à droite. La grille ne passe jamais sous la barre.
- Remplie selon la profondeur. Couleur de la couche courante.
- Ticks à chaque jalon, marqueur à la « meilleure profondeur ».
- Aperçu du prochain palier en bas de la barre : nom de la couche suivante, distance en m, récompense du prochain jalon.

### Compatibilité avec le rythme

| Point | Effet |
|---|---|
| Jalons | 60 s de production : petit, n'accélère pas P1 |
| Records et jalons 100 m | +1 % à +10 % permanent, cumulé sur plusieurs parties |
| Événements | Moins de 5 % du temps de jeu en moyenne. Taupe et Éboulement restent les seuls négatifs |
| P1 à 30 min, 1er prestige à 2 h | Inchangés |

## 11. Types de mineurs : capacités, arbres, synergies

Chaque type a une identité : un bonus passif, une capacité active qui se débloque avec le skin, un arbre propre, et un effet sur les trésors ou la profondeur. Règle v3 conservée : chaque amélioration garde sa monnaie.

### Vue d'ensemble

| Type | Rôle | Passif | Active (skin 2, 3, 4) | Effet monde |
|---|---|---|---|---|
| Base | Polyvalent | Équipe : +0,5 % de dégâts des mineurs par autre mineur de base, plafond +15 % | Coup d'équipe : 3 coups sur une case, toutes les 30 s (stade 2). Recharge 25 s (stade 3). Ligne de 4 cases (stade 4) | Aucun |
| Foreur | Dégâts purs | +50 % de dégâts/s (D14) | Forage : ×2 dégâts sur la même case pendant 15 s, recharge 90 s (stade 2). Durée 20 s (stade 3). Éclat : la case voisine reçoit 10 % des dégâts (stade 4) | +0,5 % de chance de tableau bonus (+5 m) par foreur, plafond 10 % |
| Prospecteur | Trésors | Chance de filon ×2 (D14), dégâts/s ×0,8 | Détecteur : révèle les cases à trésor pendant 20 s, recharge 120 s (stade 2). Durée 30 s et trésor ×2 (stade 3). Marque aussi les événements (stade 4) | +1 % de chance de géode par prospecteur, plafond 10 % |

### Arbres d'améliorations par type

| Code | Type | Option | Effet par niveau | Base | Croissance | Max | Monnaie | Déblocage |
|---|---|---|---|---|---|---|---|---|
| T1 | Base | Équipe I | +0,5 % de dégâts par mineur de base (passif) | 300 | ×1,4 | 10 | Cuivre | Formation |
| T2 | Base | Équipe II | +0,5 % supplémentaire | 1 200 | ×1,5 | 10 | Fer | P1 |
| T3 | Foreur | Forage I | +5 % de dégâts/s des foreurs | 500 | ×1,4 | 10 | Cuivre | Formation (Foreur) |
| T4 | Foreur | Forage II | +5 % de dégâts/s supplémentaires | 2 000 | ×1,5 | 10 | Fer | P1 |
| T5 | Foreur | Concentration | +1 s de durée de Forage | 4 000 | ×1,5 | 5 | Or | Skin Foreur stade 2 |
| T6 | Prospecteur | Flair I | +0,5 % de chance de trésor par prospecteur | 400 | ×1,4 | 10 | Cuivre | Formation (Prospecteur) |
| T7 | Prospecteur | Flair II | +0,5 % de chance de filon | 1 500 | ×1,4 | 10 | Fer | P1 |
| T8 | Prospecteur | Sonde | +1 s de durée du Détecteur | 5 000 | ×1,5 | 5 | Or | Skin Prospecteur stade 2 |

Les milestones à 10, 25, 50 et 100 niveaux s'appliquent à chaque option, comme en spec v4.

### Synergies

| Synergie | Condition | Effet |
|---|---|---|
| Binôme | 5 foreurs et 5 prospecteurs | +10 % de dégâts, tous les mineurs |
| Équipe complète | 5 mineurs de base, 5 foreurs, 5 prospecteurs | +5 % de minerais |

### Compatibilité

| Point | Estimation (à la main) |
|---|---|
| Coup d'équipe | Environ 0,1 dmg/s. Négligeable avant la fin de P1 |
| Forage (stade 2) | Environ +17 % de dégâts du foreur (15 s sur 90 s) |
| Détecteur | Aucun gain de dégâts, seulement de la lisibilité des trésors |
| Synergies | Après P1, seulement avec les skins de stade 2 ou plus |
| P1 à 30 min, prestige à 2 h | Inchangés : les capacités ne se débloquent qu'après 25 points d'équipement |

### Pour le dev

- Les capacités sont des états dérivés du stade et du type, pas des données sauvegardées. Les recharges et durées sont des temps de partie, à calculer à partir du tick de 10 Hz.
- Les synergies se calculent à partir des compteurs par type, recalculés à chaque tick ou à chaque achat.
- Les effets monde (tableau bonus, chance de géode) entrent dans le tirage existant, pas dans une nouvelle table.
