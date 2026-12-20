# Direction artistique : DeepMine

Statut : **v4 proposée** (2026-12-19), validée par Greg sur les décisions du DA. Remplace la v3 (2026-12-20) pour la règle de lumière et de volume. La palette et le style cartoon coloré restent.

## 1. Principes

| Principe | Règle |
|---|---|
| Lumière | Une seule source, en haut à gauche, identique sur tous les assets |
| Volume | 3 tons par matière : base, ombre (teinte froide, pas noir), reflet crème |
| Contour | `#140C2E`, 4 px en haut-gauche, 5 px en bas-droite (épaisseur = volume) |
| Détail | Un seul niveau par asset : 1 fissure ou 2 facettes, pas de bruit |
| Asymétrie | Pas de symétrie parfaite, chaque roche a un profil propre |
| Gris | Interdit sur les éléments de jeu (boutons, panneaux, assets) |
| Lisibilité | Silhouette reconnaissable à 44 pt |
| Format | SVG, viewBox 64×64, sans métadonnées (c2pa retiré à l'export), sans texte |

## 2. Palette (inchangée)

```
Fond mine        #2A1B5E → #133E6B
Panneaux UI      #3B2A8A
Contour          #140C2E
Texte            #FFFFFF
Terre            #7A5230 (ombre #5C3B22, trou #3A2415)

Boutons          primaire #3DE07A / ombre #1E9E52
                 secondaire #FFB020 / ombre #C97A00
                 danger #FF5C7A / ombre #B82C4A

Roches par palier
P0 0-50 m        #C8783A caramel    (ombre #8A4418)
P1 50-200 m      #3F8CE0 bleu       (ombre #24609E)
P2 200-500 m     #4CC45A vert       (ombre #2B8A3A)
P3 500 m +       #9B5CF0 violet     (ombre #6A36B0)

Minerais         cuivre #FF8A3D / fer #4FC3FF / or #FFD93D / cristal #D68CFF
Machines         foreuse rouge #FF4D6D / convoyeur jaune #FFD93D /
                 fonderie orange #FF8A3D / vente vert #3DE07A
```

Chaque matière a son ton d'ombre. Le reflet est toujours `#FFF1D6`.

## 3. Système de volume

```
  reflet   #FFF1D6   petite forme haut-gauche, 1 seule
  base     couleur   corps de l'objet
  ombre    #xxxxxx   bande bas-droite, forme nette, sans dégradé
  contour  #140C2E   4 px haut-gauche / 5 px bas-droite
```

Règles de dessin :
- Pas de dégradé dans un asset. Seul le fond de mine a un dégradé.
- Pas de flou, pas de halo sur les objets. Le halo reste réservé aux minerais en surbrillance, à traiter au rendu.
- Pas de brillance plaquée : le reflet suit la forme, il n'est jamais un cercle isolé.

## 4. Matière par asset

| Asset | Matière | Détail unique |
|---|---|---|
| Roche P0-P3 | Pierre à facettes | 1 fissure |
| Minerai cuivre | Pépite arrondie | Grains intérieurs |
| Minerai fer | Losange taillé | 2 facettes |
| Minerai or | Pépite à facettes | Étoile de brillance blanche |
| Minerai cristal | Prisme pointu | Étoile de brillance blanche |
| Foreuse | Tête conique, corps rouge | Pointe en mouvement |
| Convoyeur | Bande à chevrons | Rouleaux orange |
| Fonderie | Cheminée, flamme | Flamme jaune |
| Vente | Caisse et pièce | Pièce d'or |

## 5. Références (décrites, sans copie)

- Cel-shading mobile à 2 ou 3 tons, contour noir épais, aplats : jeux casual de type tower-defense.
- Minage ludique : terre épaisse, cailloux à facettes, éclat au coup.
- Butin : une étoile blanche sur le minerai pour le plaisir de la récolte.

## 6. Personnage

Mineur mascotte : casque jaune, nez-bulle, salopette bleu-violet, pioche. Une seule pose pour limiter la production. Visible sur l'accueil et au changement de palier.

## 7. Icône d'app

Mineur souriant sur fond sombre, gemme cuivre au premier plan, 1024 px. Version PNG store produite à partir de `icon.svg` en phase 4.

## 8. Livrables et ordre

| Ordre | Fichier | Statut |
|---|---|---|
| 0 | `assets/v4-etalon/rock-p0.svg`, `machine-drill.svg` | Étalon à valider |
| 1 | `assets/rock-p1..p3.svg` | Après validation de l'étalon |
| 2 | `assets/ore-*.svg` (4) | À faire |
| 3 | `assets/machine-*.svg` (4) | À faire |
| 4 | `assets/miner.svg` | À faire |
| 5 | `assets/icon.svg` | À faire |

Les SVG v3 restent en place tant que la v4 n'est pas validée sur l'écran de l'app.
