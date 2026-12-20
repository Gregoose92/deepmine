# UI / UX : DeepMine

## 1. Principes

| Principe | Application |
|---|---|
| Pensé pour le pouce | Une main, zones basses prioritaires |
| Cibles tactiles | 44 px minimum (48 pt recommandé iOS/Android) |
| Palette sombre | Fond profond, éléments clairs |
| Minerais lumineux | Lueur et couleur comme signal principal |
| Lisibilité | Nombres formatés, contraste AA minimum |

## 2. Palette (cartoon coloré, indicative, validée par Greg 2026-12-19)

Fond sombre conservé pour le contraste. Couleurs vives et contours sombres pour le style cartoon. Valeurs à confirmer avec le fil direction artistique.

| Rôle | Couleur | Hex |
|---|---|---|
| Fond (dégradé) | Noir bleuté → ardoise | `#0E1116` → `#1F2630` |
| Surface UI | Gris profond | `#161B22` |
| Roche P0 | Brun terre | `#8A5A3B` |
| Roche P1 | Bleu roche | `#3D5A80` |
| Roche P2 | Vert mousse | `#5B8C5A` |
| Roche P3 | Violet nuit | `#4A3A7A` |
| Cuivre (pépite ronde) | Orange vif | `#FF8A3D` |
| Fer (cristal en losange) | Bleu clair | `#4FC3FF` |
| Or (pépite à facettes) | Jaune vif | `#FFD93D` |
| Cristal (prisme pointu) | Violet clair | `#D68CFF` |
| Action | Vert menthe | `#3DDC97` |
| Texte | Blanc cassé | `#E6EDF3` |
| Contours | Noir bleuté | `#0E1116` |

Règle : chaque minerai a une forme distincte, pas seulement une couleur.

## 3. Disposition de l'écran principal (révisé : grille de cailloux)

Décision de Greg (2026-12-19) : grille de cailloux à casser, comme dans le prototype. Elle remplace la coupe verticale (D5 révisé).

```
┌──────────────────────────────┐
│ ⛁ Argent · brut   ▼ profondeur ⚙ │  ← HUD 56 pt
│ ▓▓▓▓▓░░░ palier P0 → P1 à 50 m    │
├──────────────────────────────┤
│ ┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐ │  ← grille 8 × 9
│ │  ││◆ ││  ││  ││  ││  ││  ││  │ │     cases 44 pt + 2 pt d'écart
│ ...                             │     = zone de tap entière
├──────────────────────────────┤
│ [ ⛏ Mine ][ ⚙ Machines ][ ✦ Prestige ] │  ← nav basse 56 pt
└──────────────────────────────┘
```

- **Case** : 44 × 44 pt minimum, écart de 2 pt. Grille 8 colonnes × 9 lignes visibles (390 pt de large).
- **Caillou** : une case contient une roche. Elle a des points de vie (PV) affichés par une barre fine sous l'icône. Un tap retire 1 PV (taux = niveau du tap, D8). À 0 PV, la case se vide et révèle son minerai éventuel.
- **Minerai caché** : certaines cases ont un minerai (cuivre, fer, or, cristal). Forme + couleur, comme dans ART.md.
- **Palier** : la grille change de teinte de roche au passage P0 → P1 → P2 → P3.
- **Zone sous la grille** : ligne de profondeur, puis zone libre (foreuse en action, notifications).
- Le HUD garde argent, brut, profondeur et barre de palier. Réglages en engrenage.

## 4. Écrans

| Écran | Contenu | Phase |
|---|---|---|
| Mine | Tap, minerais visibles, production en cours | 1 |
| Machines | Liste, coût, niveau, bouton d'achat | 1 |
| Upgrades | Améliorations par machine | 2 |
| Retour hors-ligne | Gains calculés, bouton « Récupérer » | 2 |
| Prestige | Gain prévu, confirmation | 3 |
| Réglages | Son, vibrations, sauvegarde | 3 |

## 5. Retours visuels et sonores

- Tap : petite secousse, particules de poussière, son court.
- Achat : flash de la machine, nombre qui monte.
- Changement de palier : transition de couleur de roche.

## 6. Accessibilité

- Contraste texte / fond ≥ 4,5 : 1.
- Ne jamais coder l'information par la couleur seule (icône ou forme en plus).
- Option réduction des animations.

## 7. Wireframes validés (390 × 844 pt)

Fichiers dans `design/wireframes/` :

| Fichier | Écran |
|---|---|
| `01-mine.svg` | Mine, grille de cailloux 8 × 9 (cases 44 pt), nav basse |
| `02-machines.svg` | Panneau Machines (upgrades intégrés en phase 2) |
| `03-prestige.svg` | Prestige, aperçu du gain (D10), confirmation en deux étapes |
| `04-offline.svg` | Modale retour hors-ligne, plafond 8 h (D11) |
| `05-settings.svg` | Réglages, ouvert depuis l'engrenage du HUD |

## 8. Navigation et règles de pouce

- Nav basse à 3 onglets : Mine · Machines · Prestige. Réglages en engrenage (haut droite).
- Zone de tap : la grille entière. Chaque case fait 44 pt minimum, avec 2 pt d'écart.
- Cibles : 44 pt minimum, boutons principaux 56 pt.
- Panneaux : feuilles qui montent depuis la nav basse, fermables en touchant l'onglet actif.
- États : actif (bordure couleur), verrouillé (opacité 60 %, raison écrite), acheté (coche).
- Le HUD affiche argent, minerai brut, profondeur et barre vers le palier suivant.

## 9. Révision 2026-12-19 (retour de test)

- **Plus de barre de navigation.** Une icône Boutique (🛒, 56 pt) en bas à droite ouvre un panneau : Machines, Objectifs, Prestige.
- **Chaque achat montre son effet** avant de payer : « 1 dégât → 2 », « 1 brut/s → 2 brut/s ».
- **Argent et brut** sont expliqués en tête du panneau : argent = on achète, brut = minerai creusé, à vendre ou à convertir.
- **Prestige** : affiche les cristaux, le bonus actuel et le bonus après reset (+10 % par cristal).
- **Jauge de profondeur** à droite de la mine, un segment par palier (P0 à P3), curseur avec la profondeur en m.
- **Minerai et roche** changent par palier : cuivre, fer, or, cristal.
- **Gains visibles** : « +N » qui monte à chaque coup, doré et en gras pour un filon.
