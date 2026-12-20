# UI / UX : DeepMine

> Mis à jour le 2026-12-20. Remplace la version du 2026-12-19 (nav basse, barres de PV, grille 8 × 9 : obsolètes).

## 1. Principes

| Principe | Application |
|---|---|
| Pensé pour le pouce | Zone de jeu au centre, actions en bas à droite |
| Cibles tactiles | ≥ 44 pt partout, boutons principaux ~56 pt |
| Lisibilité | Nombres formatés (K, M, B, T), contraste AA |
| Mine d'abord | La mine occupe l'écran. Le HUD est translucide, sans bandes |
| Effet avant prix | Chaque achat montre son effet avant de payer |

## 2. Écran de jeu

```
┌──────────────────────────────────┐
│ HUD translucide : profondeur,    │  ← en haut, flux normal
│ minerais (4), diamants           │
├───────────────────────────────┬──┤
│                               │▓▓│  ← jauge de profondeur à droite
│   Grille 6 × 8 (~65 pt/case)  │▓▓│     1 segment par palier
│   ◆ roches, ★ filon doré,     │░░│     curseur en m
│   ◉ case sonar (si branché)   │  │
│                               │  │
│                               │  │
├───────────────────────────────┴──┤
│                           [ 🛒 ] │  ← boutique, 56 pt, bas à droite
└──────────────────────────────────┘
```

| Élément | Règle |
|---|---|
| Grille | 6 colonnes × 8 lignes visibles. Une case détruite fait tomber la grille |
| Roche | Pas de barre de vie. Les PV s'affichent au clic (nombre flottant) |
| Pioche | Animée à chaque tap. Le design suit le niveau (pickaxe-1 à 4) |
| Mineurs | Petits personnages qui arrivent sur une case, frappent, repartent |
| Tremblement | Seulement pour le tap du joueur (pas pour les mineurs) |
| Gains | « +N » qui monte à chaque coup. Doré et gras pour un filon |

## 3. Boutique (🛒)

Trois onglets :

| Onglet | Contenu |
|---|---|
| Mineurs | Achat, Mineur II et III, formation, spécialisations, améliorations E1 à E4 |
| Pioche | Pioche I à IV, filon, Ferveur, objectifs |
| Prestige | Remontée : diamants gagnés, bonus actuel et après, arbre de surface |

États d'une ligne : actif (bordure de couleur), verrouillé (opacité 60 % + raison écrite), acheté (coche).
Le prestige reste bloqué sous 520 m, avec la mention de la profondeur restante.

## 4. Palette et style

Voir [ART.md](ART.md) (style v4 « lampe frontale »). Résumé :

| Rôle | Couleur |
|---|---|
| Fond de mine | Dégradé violet → bleu nuit (fond de roche, pas de gris) |
| Roche P0 à P3 | Caramel, bleu, vert, violet |
| Minerais | Cuivre orange, fer bleu clair, or jaune, cristal violet clair |
| Boutons de jeu | Vert menthe (primaire), orange (secondaire), rose (danger) |
| Contours | `#140C2E`, épais (4 à 5 px) |

Règle : chaque minerai a une forme distincte, pas seulement une couleur.

## 5. Retours visuels

| Événement | Retour |
|---|---|
| Coup | Éclats de la couleur du minerai, texte de dégâts |
| Destruction | Éclats plus nombreux, texte plus gros, tremblement |
| Achat | Flash et « +N » sur l'élément |
| Changement de palier | Teinte de la roche et de la jauge |
| Filon doré | Case ★ jaune, ×5 affiché pendant 60 s |

## 6. Accessibilité

- Contraste texte/fond ≥ 4,5 : 1.
- Ne jamais coder une information par la couleur seule.
- Option « réduire les animations » à prévoir (phase 3).

## 7. Maquettes

Dans `design/wireframes/`. Elles datent du 2026-12-19 : `01-mine.svg` (grille 8 × 9 et nav basse), `03-prestige.svg`, `04-offline.svg`, `05-settings.svg` restent utiles pour le contenu. Mettre à jour la mise en page avant de les réutiliser.
