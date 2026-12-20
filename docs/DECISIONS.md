# Décisions : DeepMine

> Réécrit le 2026-12-20. Seules les décisions **en vigueur** sont ici. Le journal complet d'origine (D1 à D19, specs v2 à v5, équilibrages, trésors, profondeur, types de mineurs) est conservé tel quel dans [`archive/DECISIONS-complet-2026-12-20.md`](archive/DECISIONS-complet-2026-12-20.md).

## 1. Décisions en vigueur

| # | Sujet | Décision | Origine |
|---|---|---|---|
| D1 | Moteur | Canvas 2D nu, logique pure séparée (Phaser seulement si besoin) | Reco dev, validée par Greg |
| D2 | Plateforme | iPhone. PWA d'abord (GitHub Pages), app native Capacitor ensuite | Greg |
| D3 | Monétisation | Aucune | Greg |
| D5 | Surface de jeu | Grille de cailloux 6 × 8 (cases ~65 pt), aspect organique, pas de barre de vie | Greg (grille, puis cailloux plus gros) |
| D6 | Prestige | « Remonter en surface », volontaire, diamants de prestige, arbre de 12 nœuds | Greg |
| D7 | Profondeur | Tableau cassé = on descend : +5 m par tableau | Greg (comme le prototype) |
| D8 | Rôle du tap | Pioche I à IV, critiques, voisins, explosifs, filons et filon doré ★ | Game designer, validé |
| D9 | Monnaies | 4 minerais (cuivre, fer, or, cristal). Chaque amélioration garde sa monnaie à vie. Cuivre présent à toutes les profondeurs. Plus d'argent ni de brut | Greg |
| D10 | Aperçu du prestige | Gain affiché avant confirmation. Seuil : 520 m | Game designer + équilibrage |
| D11 | Hors-ligne | Mineurs seuls, plafond 8 h (12 h avec le nœud 6) | Game designer, validé |
| D12 | Interface | Pas de barre de navigation : petite icône 🛒 en bas à droite. Effet affiché avant achat. Jauge de profondeur hors de la grille | Greg |
| D13 | PV des cailloux | Montent avec la profondeur : `PV_BASE × 1,09^(m/10)` | Greg + équilibrage |
| D14 | Mineurs | Automatiques, animés, achetables, améliorables, formables (Foreur, Prospecteur), skins par stade, types avec capacités | Greg |
| D15 | Boutique | Onglets Mineurs, Pioche, Collection, Prestige. Fond de roche et pierres précieuses, pas de bleu. Boutons lisibles | Greg |
| D16 | Ressenti | Pioche animée qui suit le niveau de pioche. Tremblement d'écran **seulement** pour le tap du joueur. Gain = icône qui vole vers le HUD. PV visibles par les fissures, pas en chiffres | Greg |
| D17 | HUD | En haut, en flux normal, ne recouvre jamais la grille. Mine plein écran, pas de bandes bleues | Greg |
| D18 | Contenu | Trésors et collection, options inspirées de Cookie Clicker / Tap Titan + options originales minage, succès, boosts, couches, jalons, records, événements | Greg, chiffré par le game designer |
| D19 | Rythme | P1 ≈ 30 min, première remontée ≈ 2 h, mesurés par `sim-fast.mjs` après toute modif d'économie | Greg (« pas trop vite ») |
| D20 | Style | Cartoon très coloré, organique, peu de gris, v4 « lampe frontale » ; rendus Gemini PNG validés par Greg pour pioches, mineurs, cailloux, jauge | Greg + DA |
| D21 | Sauvegarde | Versionnée avec migrations, validée, copie de secours + 3 copies horaires | Architecture + audit |
| D22 | Publication | Dépôt public `gregoose92/deepmine`, PR sur `main`, déploiement automatique Pages | Greg |
| D23 | Équipe | Un fil par métier (dev, game designer, DA, UI, publication), coordonnés par le coordinateur | Greg |
| D24 | Méthode | Français, technique et visuel, plan avant code, expliquer quoi et pourquoi, économe en tokens sauf gros besoin | Greg |

## 2. Décisions ouvertes

| # | Sujet | Options | Recommandation |
|---|---|---|---|
| O1 | Diamants à la remontée (bug : diamants dépensés rendus) | Cumuler le gain · garder le total | Cumuler le gain |
| O2 | Sonar (nœud 11) | Brancher · laisser « bientôt » | Brancher |
| O3 | Relique | Choix du joueur · automatique | Automatique |
| O4 | Détecteur du prospecteur (T8) | Coder · retirer T8 en attendant | Coder |
| O5 | Cailloux Gemini (P1 plus gris que la palette) | Valider · retoucher | À voir sur iPhone |
| O6 | Poses de frappe des autres stades et variantes | Générer (2 images par stade) · non | Greg décide |
| O7 | Sync cloud | Aucune · Firebase | Après la phase 2 |
| O8 | Second niveau de prestige | Oui · plus tard | Plus tard |

## 3. Valeurs tranchées par le game designer (points des specs)

| Point | Choix retenu |
|---|---|
| Autoclick | 0,5 coup/s de base, plafond 3,5 coups/s |
| Voisins | 4 cases, 8 avec Voisins II |
| Critique A4 | +2 % par niveau, plafond 50 % |
| Tunnelier | Ligne de 6 cases (la grille a 6 colonnes), dégâts = niveau de Pioche I |
| Chariot | +2 % de minerais par niveau (pas de ramassage séparé) |
| Explosifs | Tous les 60 coups, −5 par niveau, minimum 30 |
| Galerie | +10 % de cadence par niveau, plafond +50 % |
| Skins | Stade = somme des niveaux d'amélioration des mineurs (seuils 10, 25, 50, 100) |

## 4. Abandonné (n'existe plus dans le jeu)

Coupe verticale d'une colonne, grille 8 × 9, argent et « brut », convoyeur, fonderie, vente automatique, porteur, foreuse comme machine, barre de navigation basse, barres de PV, chiffres de PV sur les cailloux, profondeur basée sur les minerais cumulés, deux monnaies, fond bleu de boutique.
