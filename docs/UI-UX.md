# UI / UX : DeepMine

> Réécrit le 2026-12-20 à partir de `app/index.html` et `main.js`. Visuels : [ART](ART.md).

## 1. Principes

| Principe | Application |
|---|---|
| Une main, au pouce | Zone de jeu au centre, boutique en bas à droite |
| Cibles | ≥ 44 pt partout (boutons, onglets ≥ 48 pt, bouton 🛒 64 pt), cases ~65 pt |
| La mine d'abord | Pas de bandes autour du jeu. Le HUD ne recouvre jamais la grille |
| Effet avant prix | Chaque ligne d'achat montre l'effet actuel → suivant, et le coût avec l'icône du minerai |
| Lisibilité | Nombres K, M, B, T. Boutons à texte sombre sur fond vif, typo grasse |
| Pas d'info par la couleur seule | Chaque minerai a une forme propre |

## 2. Écran de jeu

```
┌──────────────────────────────────────┐
│ safe area                            │
│ [🟠 cuivre][🔵 fer][🟡 or][🟣 cristal][💎] │ ← HUD en flux normal (plaque de roche),
│ 125 m · couche, prochain jalon       │   jamais par-dessus la grille
├──────────────────────────────────┬───┤
│                                  │ ▓ │
│      grille 6 × 8 de cailloux    │ ▓ │ ← jauge de profondeur :
│      ★ filon doré                │ ░ │   colonne de ~30 px à droite,
│      taupe (événement)           │ ░ │   la grille se calcule sur
│                                  │   │   la largeur restante
│           [ bannière ]           │   │ ← jalons, événements, objectifs
│                            [🛒]  │   │
└──────────────────────────────────┴───┘
```

| Élément | Comportement |
|---|---|
| Tap | Pioche animée (levée, frappe, rebond, ~0,15 s, jusqu'à 8 à la fois), éclats, nombre de dégâts, tremblement 4-6 px pendant 120 ms |
| Maintien / glisser | Coups répétés ; multi-touch : chaque doigt a son propre état |
| Gain | Une icône du minerai vole de la case vers son compteur du HUD |
| Caillou | Fissures progressives et tressaillement, pas de chiffre de PV |
| Mineurs | Petit personnage (skin selon stade et variante) qui arrive, frappe, repart en 0,6 s ; pas de tremblement |
| Trésor | Icône brève sur la case + bannière |
| Bannière | Texte court en haut de la mine pendant 1,8 s (jalon, événement, objectif, niveau, remontée) |
| Hors-ligne | Modale « Pendant ton absence » avec le gain et un bouton « Récupérer » |

## 3. Boutique (🛒)

Feuille plein écran, fond de roche avec voile, quatre onglets illustrés :

| Onglet | Contenu |
|---|---|
| Mineurs | Achat de mineur, Mineur I à III, Formation, Spécialisation (Foreur / Prospecteur), améliorations E1-E4, M1-M4, Chariot, Galerie, types T1-T8 |
| Pioche | Pioche I à IV, Filon, Critique, Autoclick, Voisins, Explosifs, Lampe, Tunnelier, Boussole ; Ferveur ; Surchauffe et Ruée (un seul boost à la fois) ; objectifs |
| Collection | Musée (fossiles), gemmes, reliques, bonus actifs, liste des succès |
| Prestige | Profondeur max, diamants à gagner, bouton Remonter (dès 520 m), arbre de surface de 12 nœuds |

Une ligne d'achat : icône, nom, niveau, effet → effet suivant, bouton coût. États : achetable (bouton vif), trop cher (bouton éteint mais lisible, opacité 80 %), verrouillé (raison écrite : palier, niveau requis, mineur requis), au maximum.

### 3.1 Refonte retenue : variante C (validée par Greg, 2026-12-20)

Problème : la liste verticale est trop longue, et les lignes verrouillées « dès P1/P3 » noient les achats possibles. Maquette : `design/wireframes/06-boutique-variantes.svg`, variante C.

| Zone | Contenu | Hauteur |
|---|---|---|
| En-tête | Titre « Boutique » | 48 pt |
| Segments | `Achetables · N` (par défaut) · `Tout · M` | 48 pt |
| Lignes achetables | Une ligne par amélioration achetable | 56 pt repliée |
| Ligne étendue | Achat multiple : `×1 · ×10 · max` et `Acheter N` | 112 pt |
| Verrouillées | Regroupées : bouton « N à débloquer ▾ » | 48 pt |

- Ligne étendue : une seule à la fois (la ligne tapée). Boutons 44 pt de haut. `×1 · ×10 · max` : 150 pt de large. `Acheter N` : 174 pt de large, fond `#3DDC97`, texte `#0E1116`.
- Onglet `Achetables` : coût ≤ ressource actuelle, plus la suivante. Onglet `Tout` : tout, verrouillées grisées (opacité 60 %) avec raison.
- Tri « prix ↑ » dans l'en-tête, croissant par défaut.
- Pastilles rouges (12 pt) : sur une ligne devenue achetable, et sur l'onglet Boutique de la barre basse.
- Nombres formatés : `150`, `1,5 K`, `1 650`. Contraste ≥ 4,5 : 1.
- Réduction des animations : pas d'animation à l'ouverture du sélecteur.

| État | Rendu |
|---|---|
| Achetable | Bouton vert, prix en texte sombre |
| Trop cher | Bouton grisé `#2A2F5A`, prix `#B9C2CC`, pas de pastille |
| Verrouillée | Ligne grisée, « dès Pn » ou raison, lecture seule |
| Au maximum | Coche, bouton remplacé par « Max » |

Écart à noter : la section 3 ci-dessus décrit 4 onglets (Mineurs, Pioche, Collection, Prestige). La variante C s'applique à chaque onglet de liste.

## 4. Retours

| Événement | Retour |
|---|---|
| Coup | Éclats couleur minerai, chiffre de dégâts (doré et gros si critique ou filon) |
| Caillou détruit | Éclats plus nombreux, pépite, trésor éventuel |
| Tableau cassé | Bannière « Niveau N · X m », nouveau tableau |
| Changement de palier | Teinte des cailloux, minerai du HUD |
| Achat | Mise à jour immédiate de la ligne |

## 5. Manques connus

| Manque | Priorité |
|---|---|
| Écran Réglages (son, vibrations, remise à zéro, export de sauvegarde) | Moyenne |
| Son et vibrations | Moyenne |
| Option « réduire les animations » | Basse |
| Icône de l'onglet Collection | Basse |
| Vérification sur vrai iPhone (pioche, jauge sur petit écran, lisibilité des boutons) | **Haute** |
| Correctifs boutique et grille (section 6) | **Haute** |

## 6. Correctifs 2026-12-20 : boutique cassée, grille incomplète

Constats sur captures iPhone (19:32) : le contenu de la boutique passe sous les filtres, le bandeau « +10 % critique » est coupé, le bouton fermer est blanc et illisible, il y a 4 onglets au lieu de 3, et la grille s'arrête vers 70 % de la hauteur.

### 6.1 Boutique : structure en 3 zones

| Zone | Comportement | Hauteur |
|---|---|---|
| En-tête fixe | Titre, bouton fermer, bandeau d'état | 56 pt |
| Onglets fixes | 4 onglets : Mineurs · Pioche · Collection · Prestige | 56 pt, cibles ≥ 48 pt |
| Filtres fixes | Segments Achetables / Tout, tri | 48 pt |
| Contenu défilant | `overflow-y: auto`, seule zone qui défile | reste de la feuille |

- Le contenu défile **dans** la zone défilante, jamais par-dessus les filtres. Marge basse = safe area + 16 pt.
- Bandeaux d'état (ex. « +10 % critique ») : texte sur une ligne, retour à la ligne autorisé, jamais coupé.
- Bouton fermer : fond `#1F2630`, icône `#E6EDF3`, 44 × 44 pt, contraste ≥ 4,5 : 1.
- Textes longs (Prestige : « gardes tes diamants… ») : bloc de texte avec padding 16 pt, pas de débordement horizontal.
- **Onglets : 4**, comme dans le code : Mineurs · Pioche · Collection · Prestige. Collection reste dans la boutique. Décision de Greg, 2026-12-20.

### 6.2 Grille : occuper tout l'espace disponible

- La grille remplit la zone entre le HUD (bas) et le bas de l'écran, safe area incluse. Pas de zone vide sous la grille.
- Taille de case : `min(largeur_dispo / 6, hauteur_dispo / 8)`, écart 3 pt, grille centrée horizontalement.
- Quand la boutique est fermée, la grille est recalculée à chaque changement de taille d'écran (rotation, barre d'adresse).
- Le bouton 🛒 reste en bas à droite, flottant, et ne cache aucune case en fin de remplissage : la grille garde 72 pt de marge basse pour lui.
- Aucune bannière ni texte ne se superpose aux cases.

### 6.3 Ordre de travail

1. Corriger la structure de la feuille boutique (section 6.1).
2. Corriger le calcul de taille de grille (section 6.2).
3. Tester sur iPhone : boutique ouverte et fermée, petits écrans (SE), rotation.

Responsable : dev (code). Ce document ne modifie pas le code.
