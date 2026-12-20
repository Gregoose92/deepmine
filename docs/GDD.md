# Game Design Document : DeepMine

> Réécrit le 2026-12-20 à partir du code (sauvegarde v12). Ce document décrit **ce qui est dans le jeu**. Les chiffres sont dans [BALANCE](BALANCE.md). La seule spec non codée est en §10.

## 1. Pitch

Un mineur casse des cailloux dans une mine vue de face. Chaque tableau de cailloux cassé fait descendre de 5 m. Plus on descend, plus les cailloux sont durs et plus les minerais sont précieux. Des mineurs automatiques creusent aussi quand on ne touche pas l'écran. Quand on est assez profond, on **remonte en surface** : on repart de zéro, avec des diamants qui achètent des bonus permanents.

Cible : iPhone, une main, sessions courtes et retours fréquents. Pas de monétisation.

## 2. Boucle

```
            ┌──────────── achats (monnaie fixe par amélioration) ◄────────┐
            ▼                                                              │
  Tap / autoclick ──► dégâts ──► minerais du palier ──► portefeuille (4 minerais)
  Mineurs ─────────► dégâts/s ──┘        │
                                         ▼
               caillou détruit : pépite + trésor éventuel
                                         ▼
               tableau 6 × 8 vide : +5 m, nouveau tableau plus dur
                                         ▼
       jalons (50 m) · événements rares · couches nommées · record
                                         ▼
       520 m ──► Remontée : diamants → arbre de surface (permanent)
```

Rythme visé : premier palier (50 m) vers 30 min, première remontée vers 2 h.

## 3. Mine et profondeur

| Élément | Règle |
|---|---|
| Grille | 6 colonnes × 8 lignes de cailloux (~65 pt). 12 % de cases vides |
| Caillou | PV qui montent avec la profondeur. Pas de barre ni de chiffre : fissures progressives et tressaillement au tap |
| Descente | Quand tout le tableau est cassé : +5 m et un nouveau tableau |
| Remise en état | Une case blessée et laissée 10 s se répare peu à peu |
| Paliers | P0 0-50 m, P1 50-200 m, P2 200-500 m, P3 500 m + : chacun débloque un minerai et des améliorations |
| Couches | Terre arable, Argile et grès, Calcaire karstique, Cristal profond. Une sous-couche nommée tous les 50 m |
| Jalons | Tous les 50 m : 60 s de production + un trésor garanti. Tous les 100 m : +1 % de dégâts pour la partie |
| Record | Au-delà de 500 m, chaque 50 m de record donne +1 % de minerais (permanent, plafonné) |
| Événements | Un à la fois, tiré à chaque tableau cassé : Éboulement, Filon de fer, Source souterraine, Taupe à toucher, Veine de cristal, Géode géante |
| Jauge | Colonne verticale à droite, hors de la grille : profondeur, couche, prochain jalon, record |

## 4. Économie

- **4 minerais-monnaies** : cuivre, fer, or, cristal. Chaque point de dégât donne des minerais selon la table du palier. Le cuivre reste présent partout (100 % en P0, 25 % en P3).
- **Monnaie fixe** : chaque amélioration se paie toujours dans le même minerai. Une amélioration de la série suivante est un autre objet, dans le minerai de son palier.
- **Diamants** : monnaie de prestige, gagnée à la remontée seulement.
- Bonus de minerais : diamants, succès, chariot, records, collection, rune, événements.

## 5. Le joueur et sa pioche

| Mécanique | Effet |
|---|---|
| Tap | Une pioche animée frappe la case (son look suit Pioche I à IV). Tremblement d'écran au tap seulement |
| Pioche I à IV | Dégâts du tap, chacune dans son minerai |
| Critique | Chance de coup critique et multiplicateur |
| Autoclick | Coups automatiques du joueur (0,5 coup/s de base, plafond 3,5) |
| Voisins | Chance de frapper aussi les cases voisines (4, puis 8 avec les diagonales) |
| Explosifs | Une détonation tous les N coups sur les 4 cases voisines |
| Tunnelier | Toutes les 20 s, une ligne entière est frappée |
| Filon | Chance qu'un coup vaille ×10 |
| Filon doré ★ | Une case marquée par tableau : la toucher donne ×5 pendant 60 s |
| Boosts | Ferveur (+50 % dégâts), Surchauffe (autoclick ×2), Ruée (critiques ×2). Un seul à la fois, avec recharge |

## 6. Mineurs automatiques

| Mécanique | Effet |
|---|---|
| Achat | Chaque mineur frappe des cases au hasard (1 dégât/s de base) |
| Mineur I à III | Dégâts/s par mineur |
| Formation et spécialisation | Après la formation (B3), en P2 : un mineur libre devient Foreur (dégâts ×1,5) ou Prospecteur (dégâts ×0,8, filons plus fréquents) |
| Améliorations | Cadence, Flair, Équipe, Expérience, critique, zone, cadence, chariot, galerie |
| Skins | 5 stades × 3 variantes (base, foreur, prospecteur). Le stade dépend de la somme des niveaux d'amélioration des mineurs : 0 (< 10), 1 (10-24), 2 (25-49), 3 (50-99), 4 (≥ 100) |
| Animation | Un petit mineur arrive sur la case, frappe, repart (poses de frappe pour le stade 1 de base). Pas de tremblement |
| Hors-ligne | Les mineurs produisent pendant l'absence, 8 h au maximum (12 h avec le nœud 6). Ils ne cassent pas de cailloux hors-ligne |

## 7. Trésors et collection

Un caillou détruit peut cacher un trésor (tirage par palier) : fossile, gemme, géode, bourse, coffre, pépite géante, rune (×2 pendant 30 s), relique (+1 % permanent sur le tap, les mineurs ou le filon, 6 par partie).

| Collection | Contenu | Récompense |
|---|---|---|
| Musée | 3 fossiles par palier (12) | +5 % du minerai du palier quand il est complet |
| Gemmes | 8 (2 en P1, 3 en P2, 3 en P3) | +1 % de minerais par gemme |
| Reliques | 6 par partie | 3 diamants, une seule fois |

Musée et gemmes sont permanents. Les reliques repartent à zéro à la remontée. Plafond des bonus de collection : +20 %.

## 8. Progression longue

| Système | Effet | Garde à la remontée |
|---|---|---|
| Objectifs | 3 objectifs de départ, récompense de 60 s de production | Oui |
| Succès | 8 succès (coups, cailloux, critiques, chaîne, équipe, P1, P2, P3) avec bonus permanents plafonnés | Oui |
| Milestones | Les options doublent d'effet aux niveaux 10, 25, 50, 100 | Non |
| Remontée | Volontaire, à partir de 520 m. Gain affiché avant de confirmer | — |
| Arbre de surface | 12 nœuds (pioche, économie, mineurs, profondeur, final), payés en diamants | Oui |

La remontée garde : diamants, arbre, objectifs, succès, musée, gemmes, profondeur max. Elle remet à zéro : minerais, mineurs, améliorations, reliques, jalons, tableau.

## 9. Questions ouvertes

| Question | Recommandation |
|---|---|
| Diamants à la remontée : le code redonne le total et rend les diamants dépensés (bug, HANDOFF §5) | Cumuler : ne donner que le gain |
| Sonar (nœud 11) affiché « bientôt » | Le brancher |
| Relique : catégorie au choix du joueur ou automatique | Automatique (actuel) |
| Second niveau de prestige | Plus tard |

## 10. À venir (spécifié, pas encore codé) : types de mineurs avancés

Spec du game designer, validée pour développement (dans la file du dev). Rien de ceci n'est dans le jeu actuel.

Chaque type a une identité : un bonus passif, une capacité active qui se débloque avec le skin, un arbre propre, et un effet sur les trésors ou la profondeur. Règle v3 conservée : chaque amélioration garde sa monnaie.

#### Vue d'ensemble

| Type | Rôle | Passif | Active (skin 2, 3, 4) | Effet monde |
|---|---|---|---|---|
| Base | Polyvalent | Équipe : +0,5 % de dégâts des mineurs par autre mineur de base, plafond +15 % | Coup d'équipe : 3 coups sur une case, toutes les 30 s (stade 2). Recharge 25 s (stade 3). Ligne de 4 cases (stade 4) | Aucun |
| Foreur | Dégâts purs | +50 % de dégâts/s (D14) | Forage : ×2 dégâts sur la même case pendant 15 s, recharge 90 s (stade 2). Durée 20 s (stade 3). Éclat : la case voisine reçoit 10 % des dégâts (stade 4) | +0,5 % de chance de tableau bonus (+5 m) par foreur, plafond 10 % |
| Prospecteur | Trésors | Chance de filon ×2 (D14), dégâts/s ×0,8 | Détecteur : révèle les cases à trésor pendant 20 s, recharge 120 s (stade 2). Durée 30 s et trésor ×2 (stade 3). Marque aussi les événements (stade 4) | +1 % de chance de géode par prospecteur, plafond 10 % |

#### Arbres d'améliorations par type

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

#### Synergies

| Synergie | Condition | Effet |
|---|---|---|
| Binôme | 5 foreurs et 5 prospecteurs | +10 % de dégâts, tous les mineurs |
| Équipe complète | 5 mineurs de base, 5 foreurs, 5 prospecteurs | +5 % de minerais |

#### Compatibilité

| Point | Estimation (à la main) |
|---|---|
| Coup d'équipe | Environ 0,1 dmg/s. Négligeable avant la fin de P1 |
| Forage (stade 2) | Environ +17 % de dégâts du foreur (15 s sur 90 s) |
| Détecteur | Aucun gain de dégâts, seulement de la lisibilité des trésors |
| Synergies | Après P1, seulement avec les skins de stade 2 ou plus |
| P1 à 30 min, prestige à 2 h | Inchangés : les capacités ne se débloquent qu'après 25 points d'équipement |

#### Pour le dev

- Les capacités sont des états dérivés du stade et du type, pas des données sauvegardées. Les recharges et durées sont des temps de partie, à calculer à partir du tick de 10 Hz.
- Les synergies se calculent à partir des compteurs par type, recalculés à chaque tick ou à chaque achat.
- Les effets monde (tableau bonus, chance de géode) entrent dans le tirage existant, pas dans une nouvelle table.
