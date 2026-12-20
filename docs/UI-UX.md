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
