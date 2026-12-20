# Game Design Document : DeepMine

> Réécrit le 2026-12-20 à partir du code (sauvegarde v13). Ce document décrit **ce qui est dans le jeu**. Les chiffres sont dans [BALANCE](BALANCE.md).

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

## 10. Types de mineurs

| Type | Passif | Capacité automatique (stade ≥ 2) | Effet monde |
|---|---|---|---|
| Base | Équipe : +0,5 % de dégâts par autre mineur de base (plafond +15 %) | Coup d'équipe : 3 coups sur une case toutes les 30 s (25 s au stade 3), une ligne de 4 cases au stade 4 | · |
| Foreur | Dégâts ×1,5 | Forage : foreurs ×2 pendant 15 s (20 s au stade 3) toutes les 90 s | Chance qu'un tableau compte double |
| Prospecteur | Dégâts ×0,8, filon plus fréquent | Détecteur : **pas encore codé** | Plus de géodes |

Arbres T1 à T8 (un par type, monnaie fixe) et synergies Binôme (5 foreurs + 5 prospecteurs : +10 % de dégâts) et Équipe complète (5 de chaque : +5 % de minerais). Chiffres : [BALANCE](BALANCE.md). Spec d'origine complète du game designer : `archive/GDD-avec-specs-2026-12-20.md`, section 11.

Pas encore fait : Détecteur (révèle les trésors), éclat du Forage au stade 4.
