# Décisions : DeepMine

Journal des choix. Un choix ouvert reste ouvert tant qu'il n'est pas tranché par Greg.

## Décisions ouvertes

| # | Sujet | Options | Recommandation | Statut |
|---|---|---|---|---|
| D4 | Sync cloud | Aucune · Firebase | Reportée après MVP | ⚠️ Ouvert |
| D7 | Avancée en profondeur | Minerai extrait cumulé · Coût fixe par palier · Temps de jeu | Minerai extrait cumulé, seuils écrits en table (P1 50 m, P2 200 m, P3 500 m) | ✅ Retenu (Greg, 2026-12-19) |
| D8 | Rôle du tap en fin de phase | Constant · Bonus qui grandit avec le niveau du tap · Filons rares | Bonus qui grandit avec le niveau du tap, plus filons rares | ✅ Retenu (Greg, 2026-12-19) |
| D9 | Monnaies phase 1 et 2 | Quatre monnaies (GDD) · Deux monnaies (brut, argent) | Deux monnaies en phase 1, raffiné seulement en phase 2 (upgrades avancées) | ✅ Retenu (Greg, 2026-12-19) |
| D10 | Aperçu et seuil du prestige | Aucun · Gain prévisionnel affiché · Seuil minimum (P1 atteint) | Afficher « Reset maintenant : +X cristaux » et exiger P1 atteint | ✅ Retenu (Greg, 2026-12-19) |
| D11 | Hors-ligne plafonné | Plafond 8 h à 100 % · 12 h · 24 h · Taux dégressif au-delà | Plafond 8 h à 100 %, puis tester | ✅ Retenu (Greg, 2026-12-19) |

## Décisions prises

| # | Date | Décision | Raison |
|---|---|---|---|
| D2 | 2026-12-19 | Cible iPhone, PWA d'abord, app native (Capacitor) ensuite | Demande de Greg |
| D3 | 2026-12-19 | Pas de monétisation pour l'instant | Demande de Greg |
| D1 | 2026-12-19 | Moteur : Canvas 2D en phase 1, Phaser reporté à la phase 2 si besoin | Le prototype tourne déjà en canvas ; `core/` reste indépendant du moteur (docs/PLAN-PHASE1.md) |
| D5 | 2026-12-19 | Surface de jeu : coupe verticale d'une colonne, pas de grille 12×18 en phase 1 | Cibles de 44 px faciles ; la grille revient avec le sonar en phase 2 |
| D5 révisé | 2026-12-19 | Surface de jeu : grille de cailloux 8 × 9, cases 44 pt, comme dans le prototype. Remplace la coupe verticale | Choix de Greg, qui préfère casser plusieurs cailloux |
| D6 | 2026-12-19 | Prestige volontaire (GDD), la gemme reste un événement de palier | Le joueur garde la main sur le reset |
| D12 | 2026-12-19 | Interface : plus de barre de nav. Une icône Boutique en bas à droite ouvre un panneau (machines, objectifs, prestige). Chaque achat montre son effet avant de payer. Jauge de profondeur à droite, minerai et roche changent par palier. | Retour de Greg après test : menus trop « fake », économie peu lisible |
| D13 | 2026-12-19 | Spec v2 implémentée : PV = 10 × 1,10^(m/10), pépite PV max × 0,5, mineurs (achat, amélioration), remontée en diamants, arbre de surface (effets branchés : nœuds 1, 2, 3, 4, 6, 7 ; les autres sont affichés « bientôt »), retour visuel du coup (éclats, tremblement, PV restants). Non fait : formation et spécialisations des mineurs, régénération des PV après 5 s, animation d'échelle 0,9 → 1,0, vibration Capacitor. | Demande de Greg, spec v2 |
| D14 | 2026-12-19 | Formation des mineurs (niveau 10 d'amélioration, 1 000 argent, 3 spécialisations : foreur ×1,5 dégâts, prospecteur −20 % dégâts, porteur vend 1 brut/s sans frapper). Nœuds 5, 8, 9, 10, 12 branchés, nœud 11 (sonar) affiché « bientôt ». Non fait : filon doré et « Ferveur » (P2), régénération des PV. | Spec v2, P2 demandé par Greg |
| D15 | 2026-12-19 | Spec v3 implémentée : 4 minerais-monnaies (cuivre, fer, or, cristal) avec la table par palier, chaque amélioration dans sa monnaie fixe, argent / brut / convoyeur / porteur supprimés, foreuses remplacées par les mineurs, profondeur = minerais cumulés / 10, migration v5 → v6. Interprétations : « mineur niveau 5 » = Mineur I (A2) au niveau 5 ; spécialisations foreur et prospecteur seulement (porteur retiré) ; le prospecteur augmente la chance de filon des mineurs proportionnellement à sa part. Gains des mineurs déposés en valeur espérée (déterministe). Non fait : sonar (nœud 11), filon doré et Ferveur (P2), régénération des PV, vibration Capacitor. | Demande de Greg, règle de monnaie fixe |
| D16 | 2026-12-19 | Retour de Greg : profondeur = tableaux cassés × 5 m (D15 révisé). Ajouts : filon doré (case ★ par tableau, ×5 pendant 60 s), sonar (nœud 11 : case ◉ à filon garanti ×10), Ferveur (+50 % dégâts pendant 30 s, recharge 120 s, gratuite : coût à valider), régénération (10 % des PV max par s après 5 s sans coup). Le filon doré, le sonar et la Ferveur ne sont pas encore dans la spec : valeurs proposées. | Points 2 à 4 de Greg |
| D17 | 2026-12-20 | Retour de Greg : barres de PV retirées sous les cailloux (les PV s'affichent au clic), grille 6 × 8 (cases ~65 pt, au lieu de 8 × 9). Migration v7 → v8 : le tableau en cours est régénéré, profondeur et ressources gardées. Audit : marqueurs ★ et ◉ retirés quand la case meurt, ★ déclenché même si la case casse, boutique réécrite seulement si elle change (un tap iOS n'était pas perdu). | Points 2 et 3 de Greg, audit de bugs |
| D18 | 2026-12-20 | Améliorations des mineurs, monnaie fixe : E1 Cadence (cuivre, +10 % de dégâts/s par niveau, P0) ; E2 Flair (fer, +1 % de chance de filon des mineurs, P1) ; E3 Équipe (or, +10 % de dégâts des mineurs, P2) ; E4 Expérience (cristal, +25 % de dégâts des mineurs, P3). Mineurs animés : un petit mineur (miner.svg) arrive sur la case, frappe et repart. Interface : plus de bandes, la mine occupe l'écran, HUD translucide. Valeurs proposées, à valider par le game designer. | Demande de Greg |
| D19 | 2026-12-20 | Boutique en trois onglets : « Mineurs » (mineurs, Mineur II/III, formation, spécialisations, améliorations des mineurs), « Pioche » (Pioche I à IV, filon, Ferveur, objectifs), « Prestige » (diamants, arbre de surface). | Demande de Greg |
| P3 | 2026-12-19 | Phase 1 en Canvas 2D nu, Phaser reporté | Même raison que D1 |
| — | 2026-12-19 | Logique pure séparée du rendu | Changer de moteur sans réécrire les équations |
| — | 2026-12-19 | Tick fixe à 10 Hz | Résultats identiques quel que soit le framerate |
| — | 2026-12-19 | Grands nombres dès le départ | Évite une refonte au milieu de la progression |
| — | 2026-12-19 | Sauvegarde versionnée (`saveVersion`) | Permettre les migrations sans perte |
| — | 2026-12-19 | Calcul hors-ligne plafonné | Équilibre et simplicité |

## Mécaniques incrémentales proposées (phase 1, à valider)

Chiffres de départ, à régler au prototype. Tick à 10 Hz : gain par tick = taux / 10.

| # | Mécanique | Règle chiffrée | Coût / déblocage | Lien |
|---|---|---|---|---|
| M1 | Tap (pioche) | 1 brut par tap, +1 par niveau de pioche | Niv. 1 : 10 brut, coût ×1,5 par niveau | Greg · coût en argent (interprétation, à valider) |
| M2 | Filon rare | 2 % de chance par tap de trouver un filon valant ×10 ; +0,5 % par niveau de pioche, plafond 10 % | Dès le niveau 1 | D8 |
| M3 | Foreuse | 1 brut/s | 15 argent, ×1,15 par achat | GDD |
| M4 | Convoyeur | Convertit 2 brut/s en argent (1 pour 1) | 50 argent, ×1,15 par achat | Déblocage P1 |
| M5 | Profondeur | Profondeur (m) = tableaux cassés × 5 m (retour de Greg, 2026-12-19). Le tableau cassé fait descendre d’un niveau. Ancienne règle « minerais cumulés / 10 » abandonnée. | P1 à 10 tableaux, P2 à 40, P3 à 100 | Greg |
| M6 | Prestige | Cristaux = plancher(racine(profondeur max / 50)). Bonus +10 % de production par cristal (additif) | Seuil : P1 atteint. Affiche « Reset : +X cristaux » | D10 |
| M7 | Hors-ligne | 8 h maximum à 100 % du brut et de l'argent, filons exclus | Calcul au retour, sans rattrapage | D11 |
| M8 | Objectifs | Succès : 100 brut, 10 foreuses, P1 atteint. Récompense : brut égal à 1 minute de production | Permanent, sans limite | Rétention |
| M9 | Grands nombres | Mantisse et exposant. Affichage K, M, B, T, puis 1,2e15 | Dès le départ | Architecture |

Données à sauvegarder : niveaux (pioche, foreuses, convoyeurs), brut, argent, profondeur max, cristaux, horodatage (pour M7), `saveVersion`.

## Spec v2 : PV, mineurs, prestige, feedback (2026-12-19, demande de Greg)

_Économie de cette spec (brut, argent) remplacée par la spec v3 ci-dessous. Le reste reste valable, sauf mention contraire._

Terme : les « cristaux » deviennent des **diamants de prestige**. M1 est révisé : le tap inflige des dégâts, et le brut suit les dégâts.

### 1. PV des cailloux

| Donnée | Formule | Repères |
|---|---|---|
| PV max | `PV(m) = arrondi(10 × 1,10^(m / 10))` | 0 m : 10 · 50 m : 16 · 200 m : 67 · 500 m : 1 170 |
| Brut par dégât | 1 brut par point de dégât | Le brut suit le tap |
| Pépite | Caillou détruit : bonus de brut = PV max × 0,5 | Récompense la destruction |
| Dégâts du tap | `1 + niveau de pioche` | M1 révisé |

Les PV régénèrent après 5 s sans coup, pour ne pas bloquer une case.

### 2. Mineurs automatiques

| Niveau | Effet | Coût argent |
|---|---|---|
| Achat | Mineur : 1 dégât/s sur une case aléatoire | 100, ×1,15 par achat |
| Amélioration | +1 dégât/s par niveau | 50 × 1,4^niveau |
| Formation (niveau 10) | Choix d'une spécialisation, une par mineur | 1 000 |

Spécialisations :

| Spécialisation | Effet | Compromis |
|---|---|---|
| Foreur | +50 % de dégâts/s | Pas de bonus filons |
| Prospecteur | Filons ×2 de chance | −20 % de dégâts/s |
| Porteur | Vend son brut en argent (1 pour 1) | Ne frappe pas |

### 3. Prestige : remontée en surface

- Déclenché volontairement. Gain : `diamants = plancher(racine(profondeur max / 50))`, seuil : P1 atteint.
- Affiche « Remonter : +X diamants » avant la confirmation.
- Remise à zéro : brut, argent, mineurs, paliers, profondeur. Les diamants et les améliorations de surface restent.

**Arbre de surface (12 nœuds, coût en diamants) :**

| # | Nœud | Effet | Coût | Branche |
|---|---|---|---|---|
| 1 | Pioche solide | +10 % de dégâts du tap | 1 | Pioche |
| 2 | Vision profonde | +5 % de chance de filon | 2 | Pioche |
| 3 | Veine riche | +10 % de brut | 1 | Économie |
| 4 | Démarrage rapide | Départ avec 500 brut | 2 | Économie |
| 5 | Chariot | +1 porteur gratuit | 3 | Économie |
| 6 | Réserve | Hors-ligne 12 h au lieu de 8 h | 3 | Économie |
| 7 | Mineurs efficaces | +10 % de dégâts/s des mineurs | 1 | Mineurs |
| 8 | Formation accélérée | −20 % du coût de formation | 3 | Mineurs |
| 9 | Tunnels | +20 % de profondeur gagnée | 4 | Profondeur |
| 10 | Diamant veineux | +10 % de diamants gagnés | 5 | Profondeur |
| 11 | Sonar | Repère les filons de la colonne | 4 | Pioche |
| 12 | Cœur de mine | +5 % sur toutes les branches | 8 | Final |

Les nœuds 1 à 6 sont accessibles dès le premier prestige. Les autres exigent le nœud de la même branche précédente.

### 4. Feedback du clic (« juice »)

| Élément | Réglage |
|---|---|
| Caillou | Scale 0,9 → 1,0 en 80 ms à chaque coup |
| Éclats | 6 à 10 particules, couleur du minerai |
| Nombre de dégâts | Texte flottant, monte de 40 px, fondu en 600 ms. Taille ×1,5 à la destruction |
| Tremblement d'écran | 3 px à chaque coup, 6 px à la destruction, 120 ms |
| Haptique | Vibration courte à la destruction (Capacitor) |

### 5. Liste priorisée des mécaniques

| Priorité | Mécanique | Pourquoi |
|---|---|---|
| P1 | Tap, PV, pépites, mineurs (achat, amélioration) | Cœur de la boucle |
| P1 | Profondeur et paliers (M5) | Donne le sens de la descente |
| P1 | Prestige et arbre de surface | Décision de fin de cycle |
| P1 | Hors-ligne plafonné (M7), feedback du clic | Retour et sensation |
| P2 | Formation des mineurs et spécialisations | Profondeur de progression |
| P2 | Convoyeur, objectifs (M8), filon doré (60 s, ×5) | Rétention |
| P2 | Bonus temporaire « Ferveur » (30 s, +50 % de dégâts) | Action courte |
| P3 | Fonderie et raffiné, collection de minerais | Contenu |
| P3 | Deuxième niveau de prestige | Long terme |

## Spec v3 : économie multi-minerais (2026-12-19, règle de Greg)

### Glossaire

- **Brut** : le minerai ramassé en cassant les cailloux, avant toute utilisation. Dans la spec v2, il était une seule monnaie. Ce terme disparaît.
- **Minerai** : une monnaie concrète. Il y en a quatre : cuivre, fer, or et cristal.
- **Diamant de prestige** : monnaie de surface, gagnée au prestige. Elle n'est pas un minerai.

### Règles

1. Chaque amélioration a une seule monnaie, fixée pour toujours. Une pioche achetée en cuivre se rachète en cuivre.
2. Une amélioration de la série suivante utilise la monnaie du palier où elle se débloque (ex. fer en P1). Ce sont des items séparés, pas un même item qui change de monnaie.
3. Le cuivre reste présent à toutes les profondeurs, dans une proportion qui baisse (100 % à 60 % à 40 % à 25 %).
4. Argent, convoyeur et porteur sont supprimés.

### Répartition des minerais par palier

Chaque point de dégât donne un minerai tiré selon cette table.

| Palier | Profondeur | Cuivre | Fer | Or | Cristal |
|---|---|---|---|---|---|
| P0 | 0 à 50 m | 100 % | · | · | · |
| P1 | 50 à 200 m | 60 % | 40 % | · | · |
| P2 | 200 à 500 m | 40 % | 30 % | 30 % | · |
| P3 | 500 m et plus | 25 % | 25 % | 25 % | 25 % |

Profondeur (m) = minerais extraits cumulés / 10. Donc P1 à 500 minerais cumulés, P2 à 2 000, P3 à 5 000.

Pépite : un caillou détruit donne `PV max × 0,5` minerais, tirés selon la même table.

### Catalogue d'améliorations (monnaie fixe à vie)

| Code | Amélioration | Effet par niveau | Coût | Niveaux max | Déblocage |
|---|---|---|---|---|---|
| A1 | Pioche I | +1 dégât de tap | 10 cuivre, ×1,5 | 10 | Dès le départ |
| A2 | Mineur I | +1 dégât/s par mineur | 30 cuivre, ×1,3 | 10 | Dès le départ |
| A3 | Achat de mineur | +1 mineur | 50 cuivre, ×1,15 | illimité | Dès le départ |
| B1 | Pioche II | +5 dégâts de tap | 200 fer, ×1,5 | 10 | P1 |
| B2 | Mineur II | +5 dégâts/s par mineur | 150 fer, ×1,3 | 10 | P1 |
| B3 | Formation | Ouvre les spécialisations (mineur niveau 5) | 400 fer | 1 par mineur | P1 |
| C1 | Pioche III | +25 dégâts de tap | 300 or, ×1,5 | 10 | P2 |
| C2 | Mineur III | +25 dégâts/s par mineur | 250 or, ×1,3 | 10 | P2 |
| C3 | Spécialisation | Foreur (+50 % dégâts/s) ou Prospecteur (filons ×2) | 800 or | 1 par mineur | P2 |
| D1 | Filon | +1 % de chance de filon | 20 cristal, ×1,4 | 10 | P3 |
| D2 | Pioche IV | +100 dégâts de tap | 50 cristal, ×1,5 | 10 | P3 |

Cumuls : le cuivre couvre la première moitié du jeu en quantité, le fer la suivante, etc. Les coûts sont calibrés à 1 minerai par dégât, donc une pioche I niveau 10 coûte environ 1 150 cuivre.

### Arbre de surface : ajustements

| # | Avant | Après |
|---|---|---|
| 3 | Veine riche : +10 % de brut | +10 % de minerais, tous types |
| 4 | Démarrage rapide : 500 brut | 500 cuivre |
| 5 | Chariot : +1 porteur | Cuivre abondant : +20 % de cuivre tiré |

### Mécaniques de la spec v2 mises à jour

| Code | Changement |
|---|---|
| M1 Tap | Dégâts au lieu d'un brut. Monnaie : cuivre (A1) |
| M3 Foreuse | Devient le mineur. Coût en cuivre (A3) |
| M4 Convoyeur | Supprimé |
| M5 Profondeur | Basée sur les minerais cumulés |
| M7 Hors-ligne | Les mineurs produisent des minerais selon la table du palier |

## Équilibrage v1 : ralentir la progression (2026-12-20, demande de Greg)

Hypothèse de travail : un tableau = 48 cailloux (grille 6 × 8, D17). Un tableau cassé = 5 m. Paliers inchangés : P1 à 10 tableaux (50 m), P2 à 40, P3 à 100.

**Limite honnête :** je n'ai pas d'outil d'exécution ici, donc je ne peux pas lancer de simulation. Les chiffres ci-dessous sont calculés à la main. Le débit à atteindre est exact. Le temps réel reste à mesurer dans le jeu ou avec un script.

### 1. Dégâts à faire pour passer chaque palier

| Étape | Dégâts cumulés (approx.) | Débit moyen pour l'atteindre |
|---|---|---|
| P1 (10 tableaux, 50 m) | ~11 500 | 6,4 dmg/s sur 30 min · 3,2 dmg/s sur 1 h |
| P2 (40 tableaux, 200 m) | ~90 000 | Environ 25 dmg/s sur 1 h, à titre indicatif |

Pour P1, cela suppose PV(m) ci-dessous. Le total se calcule sur la somme des tableaux.

### 2. Points de vie (PV)

| Donnée | Avant | Après |
|---|---|---|
| Base | `10 × 1,10^(m/10)` | `20 × 1,09^(m/10)` |
| 0 m / 50 m / 200 m / 500 m | 10 / 16 / 67 / 1 170 | 20 / 31 / 112 / 1 458 |

### 3. Coûts (monnaie fixe inchangée)

| Achat | Avant | Après |
|---|---|---|
| Pioche I (A1) | 10 cuivre, ×1,5 | 20 cuivre, ×1,5 |
| Achat de mineur (A3) | 50 cuivre, ×1,15 | 100 cuivre, ×1,15 |
| Pioche II (B1) | 200 fer, ×1,5 | 400 fer, ×1,6 |
| Mineur II (B2) | 150 fer, ×1,3 | 300 fer, ×1,4 |
| Formation (B3) | 400 fer | 800 fer |
| Pioche III (C1) | 300 or, ×1,5 | 600 or, ×1,6 |
| Mineur III (C2) | 250 or, ×1,3 | 500 or, ×1,4 |
| Spécialisation (C3) | 800 or | 1 600 or |
| Filon (D1) | 20 cristal, ×1,4 | 40 cristal, ×1,5 |
| Pioche IV (D2) | 50 cristal, ×1,5 | 100 cristal, ×1,6 |

### 4. Améliorations des mineurs (D18)

| Code | Avant | Après |
|---|---|---|
| E1 Cadence | +10 % de dégâts/s par niveau | +5 % par niveau |
| E3 Équipe | +10 % de dégâts des mineurs | +5 % |
| E4 Expérience | +25 % de dégâts des mineurs | +15 % |
| E2 Flair | +1 % de filon | Inchangé |

### 5. Ferveur et régénération (D16)

| Mécanique | Avant | Après |
|---|---|---|
| Ferveur | +50 % pendant 30 s, recharge 120 s | +50 % pendant 30 s, recharge 300 s |
| Régénération | 10 % des PV max par s, après 5 s sans coup | 5 % des PV max par s, après 10 s sans coup |

### 6. Prestige

Inchangé : `diamants = plancher(racine(profondeur max / 50))`. Une remontée à 150 m donne 1 diamant, à 500 m donne 3. C'est la formule qui pousse à descendre, donc on ne la touche pas.

### Points à vérifier au codeur

- Un script (ou un test dans `core/`) qui fait tourner la progression en accéléré et sort le temps réel de chaque palier. Les cibles : P1 ~30 min, P2 ~1 jour (≈ 4 h actives), premier prestige ~2 h.
- Si P1 tombe avant 30 min, augmenter la base des PV ou les coûts de la pioche I avant de toucher aux paliers.

## Équilibrage v2 (valeurs finales, 2026-12-20)

Mesure : `node tests/sim-fast.mjs` (joueur de référence : 3 taps/s, achats chaque seconde, pas de 1 s, plafond 2 h).

| Paramètre | Valeur | Avant |
|---|---|---|
| PV de base (`PV_BASE`) | 2150 | 20 |
| Croissance des PV | ×1,09 tous les 10 m | inchangée |
| Seuil du premier prestige (`PRESTIGE_MIN_M`) | 520 m | 50 m |
| Coût du mineur | 100 cuivre, ×1,25 | 50, ×1,15 |

Résultats mesurés (seeds 1234 et 42) : P1 (50 m) en 29 min, P2 (200 m) en 58 min, P3 (500 m) en 1 h 51 min, premier prestige possible vers 1 h 55 min.
Note : le seuil de prestige est à 520 m, donc à peu près 2 h à ce rythme.
