# Direction artistique : DeepMine

> Mis à jour le 2026-12-20. Style **v4 « lampe frontale »** en vigueur (validé par Greg, appliqué dans `assets/v4-etalon/`).

## 1. Principes

| Principe | Règle |
|---|---|
| Lumière | Une seule source, en haut à gauche, identique sur tous les assets |
| Volume | 3 tons par matière : base, ombre (teinte froide, pas noir), reflet crème |
| Contour | `#140C2E`, 4 px haut-gauche, 5 px bas-droite |
| Détail | Un seul niveau par asset : 1 fissure ou 2 facettes |
| Asymétrie | Pas de symétrie parfaite |
| Gris | Interdit sur les éléments de jeu |
| Lisibilité | Silhouette reconnaissable à 44 pt |
| Format | SVG, viewBox 64 × 64, sans métadonnées, sans texte |

## 2. Palette

| Usage | Couleur |
|---|---|
| Fond mine | `#2A1B5E` → `#133E6B` (dégradé, seul élément en dégradé) |
| Panneaux | `#3B2A8A` |
| Contour | `#140C2E` |
| Texte | `#FFFFFF` |
| Terre | `#7A5230` (ombre `#5C3B22`, trou `#3A2415`) |
| Boutons | Primaire `#3DE07A` / ombre `#1E9E52` · Secondaire `#FFB020` / ombre `#C97A00` · Danger `#FF5C7A` / ombre `#B82C4A` |
| Roches | P0 `#C8783A` · P1 `#3F8CE0` · P2 `#4CC45A` · P3 `#9B5CF0` (ombres dans les assets) |
| Minerais | Cuivre `#FF8A3D` · Fer `#4FC3FF` · Or `#FFD93D` · Cristal `#D68CFF` |
| Reflet | Toujours `#FFF1D6` |

La palette de la version 2026-12-19 (fond `#0E1116`, roches brun/bleu/vert/violet « foncées ») est obsolète.

## 3. Volume

```
  reflet   #FFF1D6   petite forme haut-gauche, une seule
  base     couleur   corps de l'objet
  ombre    teinte    bande bas-droite, forme nette, sans dégradé
  contour  #140C2E   4 px haut-gauche / 5 px bas-droite
```

Règles : pas de dégradé dans un asset, pas de flou, pas de halo sur les objets (le halo des minerais en surbrillance se gère au rendu), pas de brillance plaquée.

## 4. Matière par asset

| Asset | Matière | Détail |
|---|---|---|
| Roche P0 à P3 | Pierre à facettes | 1 fissure |
| Pépite (cuivre) | Pépite arrondie | Grains intérieurs |
| Fer | Losange taillé | 2 facettes |
| Or | Pépite à facettes | Étoile de brillance blanche |
| Cristal | Prisme pointu | Étoile de brillance blanche |
| Pioche 1 à 4 | Manche bois, tête métal qui évolue | Une pose par niveau |
| Mineur | Casque jaune, salopette bleu-violet, pioche | Une pose animée |
| Icône | Mineur souriant, gemme cuivre au premier plan | 1024 px en phase 4 |

Les machines (foreuse, convoyeur, fonderie, vente) ne sont plus dans le jeu : `machine-*.svg` est gardé pour archive.

## 5. Fichiers

| Dossier | Contenu | Statut |
|---|---|---|
| `assets/v4-etalon/` | Style v4 complet : roches, minerais, pioches, mineur, icône, fond de boutique | **En vigueur** |
| `assets/` (racine) | Versions précédentes | Obsolètes, à supprimer une fois la v4 vérifiée sur iPhone |

## 6. Références

- Cel-shading mobile à 2 ou 3 tons, contour épais, aplats : jeux casual.
- Minage ludique : terre épaisse, cailloux à facettes, éclat au coup.
