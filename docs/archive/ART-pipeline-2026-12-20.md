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

## 5 bis. Pipeline Recraft (essais, 2026-12-20)

Statut : **essais uniquement**. Rien dans `assets/v4-etalon/` n'a été remplacé.

| Étape | Outil / paramètre | Résultat |
|---|---|---|
| Style | `create_style`, image de référence `v4-etalon/pebbles-check.png` (via URL GitHub raw) | Style `97ec8191-…` (vector_illustration, modèle `recraftv4_1_vector`) |
| Génération | `generate_image`, `model=recraftv4_1_vector`, `input_style_id=97ec8191-…` | SVG vectoriel, 1 image par appel |
| Coût | 4 crédits par image | Compte perso Free : 60 crédits au départ, ~32 restants |

Essais déposés dans `assets/recraft-tests/` (fichiers `raw-N.webp`, ordre d'appel) :

| Fichier | Contenu | Verdict |
|---|---|---|
| raw-1 | Caillou P0 orange | Bon : contour épais, 3 tons, reflet crème |
| raw-2 | Caillou P1 bleu | Bon |
| raw-3 | Caillou P2 vert | Dégradé présent, à éviter |
| raw-4 | Caillou P3 violet | Bon |
| raw-5 | Pioche 1 (tête pierre) | Correct, à retravailler |
| raw-6 | Pioche 2 (tête fer) | Raté : forme de marteau |
| raw-7 | Mineur | Bon personnage, mais l'image contient aussi 4 cailloux : à recadrer |

Problèmes constatés : le modèle ajoute parfois un fond ou une bande marron, et un dégradé subtil sur certaines formes. Les pioches ne suivent pas la progression voulue. Le mineur sort avec des éléments parasites.

Passe « variété » (planche de référence de Greg, 2026-12-20) : le style créé à partir de la planche n'a pas pu être envoyé (upload bloqué), donc on a gardé le style v4 et varié par prompt. Essais `var-p0-galet`, `var-p1-bloc`, `var-p2-mousse`, `var-p3-veines` : formes et détails plus variés (galet lisse à veines, bloc anguleux fissuré, touffe d'herbe, bandes). Palette gardée saturée, plus lumineuse que la planche qui est grisée.

### Retouche v5 (dossier `assets/v5-recraft/`, 2026-12-20)

Les SVG Recraft ne sont pas téléchargeables depuis la session (hôte bloqué). Les 4 essais retenus ont donc été **redessinés à la main en SVG** à partir des aperçus, au format v4 (viewBox 64, polygones, contour `#140C2E` 4 px, ombre décalée, reflet `#FFF1D6`, palette ART §2). Sans métadonnées.

| Fichier | Palier | Idée reprise de la planche |
|---|---|---|
| `pebble-p0-a.svg` | P0 | Galet lisse à veines |
| `pebble-p1-a.svg` | P1 | Bloc anguleux fissuré |
| `pebble-p2-a.svg` | P2 | Rocher moussu, brins d'herbe, dégradé remplacé par un aplat |
| `pebble-p3-a.svg` | P3 | Bloc à bandes courbes |

`contact-sheet.png` : planche de contrôle des 4 fichiers sur fond `#2A1B5E`. Variantes b et c, et pioches/mineur, non faits.

Pour aller plus loin : générer en `n=1` par item, recadrer, puis valider à l'œil contre l'étalon. Les variantes a/b/c et les pioches 3 et 4 demandent environ 60 crédits, donc un plan payant ou une validation de Greg pour dépenser.

## 5 ter. Pipeline Gemini : pioches (2026-12-20)

Greg a généré les 4 pioches d'évolution avec **Gemini** (hors Recraft), validées par lui. Ce sont des **PNG raster**, pas des SVG.

| Fichier | Niveau | Tête | Remarque |
|---|---|---|---|
| `pickaxe-1.png` | 1 | Acier bleu, manche bois | Pas « pierre » comme prévu : à noter pour le dev |
| `pickaxe-2.png` | 2 | Acier bleu, bague métal | Manche bois à bagues |
| `pickaxe-3.png` | 3 | Or, ornements | Manche bois sombre |
| `pickaxe-4.png` | 4 | Cristal violet et bleu, halo lumineux | Halo bleu conservé, pas de halo blanc |

Traitement (dossier `assets/v5-gemini/`, 512 × 512 RGBA) :
1. Fond : déjà transparent dans les sources. Alpha < 24 mis à 0 pour nettoyer les bords.
2. Recadrage sur la boîte de l'objet, puis mise à l'échelle pour que le côté le plus long fasse 480 px. Les 4 ont la même taille apparente.
3. Centrage dans un carré 512 × 512, transparent.

Script : pas de script versionné, c'est une opération PIL ponctuelle. Décrite ici pour pouvoir la refaire.

Les pioches Gemini ne sont pas des SVG : le dev doit les charger comme images et non comme polygones.

### Mineur de base, 5 stades (Gemini, même date)

Clés du game designer : `miner_${variante}_${stade}`, variante « base ». Fichiers dans `assets/v5-gemini/` : `miner_base_0.png` à `miner_base_4.png` (512 × 512, RGBA).

| Fichier | Stade | Tenue |
|---|---|---|
| `miner_base_0.png` | 0 | Tenue simple, casque jaune |
| `miner_base_1.png` | 1 | Tenue rapiécée, lampe allumée |
| `miner_base_2.png` | 2 | Outils et ceinture, casque avec lampe métal |
| `miner_base_3.png` | 3 | Armure dorée, casque ailé |
| `miner_base_4.png` | 4 | Armure de cristal, halo et étincelles |

Traitement : alpha < 24 mis à 0, recadrage sur la boîte, même facteur d'échelle pour les 5 (hauteur 480 px), pieds calés sur la même ligne (y = 490), centrage horizontal. Halos et étincelles conservés, pas de halo blanc.

### Poses de frappe (stade 1, 2026-12-20)

Deux poses Gemini du stade 1 pour l'animation de frappe, dans `assets/v5-gemini/` (512 × 512, RGBA) :
- `miner_base_1_hit.png` : pioche abaissée à l'impact, traits de vitesse et étincelles conservés
- `miner_base_1_up.png` : pioche levée, traits de vitesse conservés

Même échelle que `miner_base_1.png` (même facteur que les stades). Ancrage : les bottes sont sur la même ligne (y = 490) et le centre des bottes tombe au même x que dans la pose de repos (x ≈ 274). Les étincelles de la pose d'impact descendent un peu plus bas (bas à y ≈ 497), c'est voulu.

Pour étendre l'animation aux autres stades, le plus sûr est de générer, pour chaque stade, les deux poses avec le même prompt et le même cadrage, puis de les passer dans le même traitement (échelle commune, bottes calées). Cela demande 2 images Gemini par stade, soit 8 de plus pour les stades 0, 2, 3 et 4.

### Foreur et Prospecteur, 5 stades chacun (Gemini, même date)

Clés : `miner_foreur_${stade}` et `miner_prospecteur_${stade}` (le Prospecteur s'appelle « chercheur » dans les messages de Greg). Fichiers dans `assets/v5-gemini/` : `miner_foreur_0..4.png`, `miner_prospecteur_0..4.png` (512 × 512, RGBA).

| Variante | Stades |
|---|---|
| Foreur | 0 perceuse à la main · 1 perceuse, lampe allumée · 2 foreuse lourde, casque avec casque anti-bruit · 3 armure dorée, grosse foreuse · 4 cristal, foreuse de cristal |
| Prospecteur | 0 tenue simple, outil à la main · 1 loupe · 2 détecteur à écran · 3 détecteur doré · 4 cristal, détecteur de cristal |

Traitement identique au mineur de base : alpha < 24 mis à 0, recadrage sur la boîte, échelle commune (480 px de hauteur pour le plus grand), pieds sur y = 490, centrage horizontal. Halos conservés.

Pas de poses de frappe pour ces deux variantes pour l'instant.

## 5 quater. UI v5 (2026-12-20)

Dossier `assets/v5-ui/`. Tout est dessiné à la main en SVG sauf l'icône prestige.

| Fichier | Usage | Méthode |
|---|---|---|
| `btn-primary.svg` | Bouton vert menthe | SVG main |
| `btn-secondary.svg` | Bouton orange | SVG main |
| `btn-danger.svg` | Bouton rose | SVG main |
| `btn-shop.svg` | Bouton 🛒, 56 pt | SVG main |
| `tab-mineurs.svg`, `tab-pioche.svg`, `tab-prestige.svg` | Onglets boutique | SVG main |
| `panel.svg` | Bandeau de section | SVG main, tons roche chauds |
| `shop-bg.svg` | Fond boutique | SVG main, tons roche chauds, pas de bleu (décision Greg) |
| `icon-prestige-recraft.webp` | Icône prestige (diamant violet) | Recraft, style v4, 4 crédits. Aperçu WEBP seulement : le SVG n'est pas téléchargeable depuis la session |
| `contact-sheet-ui.png` | Planche de contrôle | |

Icônes de minerais : pas de nouveau fichier, on garde `v4-etalon/ore-*.svg`.

Crédits Recraft : 5 restants après cette icône. Recharge sur recraft.ai avant toute autre génération.

## 5 quinquies. Jauge de profondeur (Gemini, 2026-12-20)

Planche Gemini unique, découpée en 5 PNG à fond transparent dans `assets/v5-ui/`, résolution native (pas de redimensionnement), sans halo blanc.

| Fichier | Rôle | Remarque |
|---|---|---|
| `gauge-frame.png` | Cadre bois et métal | Intérieur vide et transparent : la bande se place dedans |
| `gauge-fill.png` | Bande de couches | Couches de haut en bas : ocre, brun, violet, cristal |
| `gauge-cursor.png` | Mineur à la pioche avec flèche | Pointe la profondeur courante |
| `gauge-milestone.png` | Panneau en bois | Zone crème vide pour écrire le palier (en m) |
| `gauge-record.png` | Couronne dorée | Record de profondeur |

**Couleurs de la bande = couleurs des couches** : ocre, brun, violet, cristal. Le dev doit les garder pour lier chaque palier de profondeur à sa couche.

Contrôle : `/tmp/gauge_check.png` (planche de contrôle, non versionnée).

## 5 sexies. Cailloux Gemini, variantes a (2026-12-20)

Un seul stade par palier, généré avec Gemini (raster PNG). Dans `assets/v5-gemini/`, 512 × 512 RGBA, fond transparent, même échelle et centrage pour les 4.

| Fichier | Palier | Couleur (ART §2) | Remarque |
|---|---|---|---|
| `pebble-p0-a.png` | P0 | Orange, galet lisse | Proche de `#C8783A` |
| `pebble-p1-a.png` | P1 | Bleu-gris, bloc à facettes | Plus gris que `#3F8CE0` : à valider par Greg |
| `pebble-p2-a.png` | P2 | Vert moussu | Touffes de mousse sur le dessus |
| `pebble-p3-a.png` | P3 | Violet, bandes | Bandes claires dans la roche |

Mapping vérifié sur la planche : l'ordre d'envoi était orange, bleu-gris, violet, vert, soit P0, P1, P3, P2. Les fichiers sont renommés selon le palier.

Attention : les noms `pebble-pX-a` existent aussi dans `assets/v5-recraft/` (SVG dessinés à la main). Ce sont deux jeux concurrents. Le dev doit choisir un seul dossier : `v5-gemini/` si Greg garde Gemini.

Traitement : alpha < 24 mis à 0, échelle commune (480 px pour la plus grande dimension), centrage sur le centre de la boîte.

## 6. Références

- Cel-shading mobile à 2 ou 3 tons, contour épais, aplats : jeux casual.
- Minage ludique : terre épaisse, cailloux à facettes, éclat au coup.
