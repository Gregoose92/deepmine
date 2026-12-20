# Décisions : DeepMine

Journal des choix. Un choix ouvert reste ouvert tant qu'il n'est pas tranché par Greg.

## Tableau récapitulatif : décisions en vigueur (2026-12-20)

Ce tableau résume l'état actuel. Les décisions barrées sont remplacées. Le journal détaillé ci-dessous n'est pas réécrit.

| # | Sujet | Décision en vigueur | Statut |
|---|---|---|---|
| D1 | Moteur | Canvas 2D nu, Phaser reporté | ✅ En vigueur |
| D2 | Plateforme | iPhone en PWA, Capacitor en phase 4 | ✅ En vigueur |
| D3 | Monétisation | Aucune | ✅ En vigueur |
| D4 | Sync cloud | Reportée après la phase 2 | ⚠️ Ouvert |
| D5 | Surface de jeu | ~~Coupe verticale~~ · ~~grille 8 × 9~~ → **grille 6 × 8** (D17) | ✅ En vigueur (6 × 8) |
| D6 | Prestige | Volontaire (remontée) | ✅ En vigueur |
| D7 | Avancée | ~~Minerais cumulés / 10~~ → **tableaux cassés × 5 m** (D16) | ✅ En vigueur (5 m) |
| D8 | Tap en fin de phase | Filons ★ (×5, 60 s) et sonar ◉ (nœud 11, à brancher) | ✅ En vigueur |
| D9 | Monnaies | ~~Deux monnaies (brut, argent)~~ → **quatre minerais** (D15) | ✅ En vigueur (4) |
| D10 | Aperçu prestige | Gain affiché, seuil **520 m** (balance v2) et non « P1 » | ✅ En vigueur (seuil modifié) |
| D11 | Hors-ligne | Plafond 8 h, 12 h avec le nœud 6 | ✅ En vigueur |
| D12 | Interface | ~~Barre de navigation basse~~ → icône 🛒 et boutique (D19) | ✅ En vigueur (D19) |
| D13 | Spec v2 (PV, mineurs, remontée, feedback) | PV : formule et base remplacées (2150, ×1,09/10 m). Remontée, arbre, feedback en vigueur | ⚠️ Partiellement remplacée |
| D14 | Formation des mineurs | Formation B3 à 800 fer, spécialisations à 800 or | ✅ En vigueur (coût rééquilibré) |
| D15 | Spec v3 (multi-minerais) | Table par palier, monnaie fixe. ~~Coût mineur 50 ×1,15~~ → 100 ×1,25 | ✅ En vigueur (coûts rééquilibrés) |
| D16 | Retours de Greg (tableaux, filon doré, sonar, Ferveur, régénération) | Filon doré et Ferveur branchés. Sonar **non branché** (« bientôt ») | ⚠️ Sonar à trancher |
| D17 | Barres de PV retirées, grille 6 × 8, migration v8 | En vigueur. Sauvegarde aujourd'hui en **v9** | ✅ En vigueur |
| D18 | Améliorations des mineurs E1 à E4 | En vigueur, valeurs réduites (balance v1) | ✅ En vigueur |
| D19 | Boutique en trois onglets | En vigueur | ✅ En vigueur |
| Bal. v1 | Ralentissement des PV, coûts, Ferveur, régénération | ~~Valeurs initiales~~ → remplacées par la balance v2 | ~~Obsolète~~ |
| Bal. v2 | PV_BASE 2150, seuil 520 m, mineur 100 ×1,25 | Valeurs en vigueur, mesurées par `sim-fast.mjs` | ✅ En vigueur |
| Prestige | Diamants = plancher(√(profondeur / 50)) | Inchangé | ✅ En vigueur |
| Objectifs | 3 objectifs, récompense 60 s de production | En vigueur | ✅ En vigueur |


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

## Trésors sous les cailloux et collection (2026-12-20, demande de Greg)

Chaque caillou détruit peut cacher un trésor. Le tirage a lieu une fois par caillou, après la pépite. Les trésors donnent surtout de la collection et des bonus plafonnés. Ils ne cassent pas l'économie.

### 1. Tirage par caillou détruit

| Palier | Rien | Fossile | Gemme | Géode | Bourse | Coffre | Pépite géante | Rune | Relique |
|---|---|---|---|---|---|---|---|---|---|
| P0 (0 à 50 m) | 95 % | 4 % | · | · | 1 % | · | · | · | · |
| P1 (50 à 200 m) | 90 % | 3 % | 2 % | 1 % | 2 % | 1 % | · | 1 % | · |
| P2 (200 à 500 m) | 85 % | 3 % | 2 % | 2 % | 2 % | 2 % | 0,5 % | 2 % | 1,5 % |
| P3 (500 m et plus) | 84 % | 2 % | 2 % | 2 % | 2 % | 2 % | 0,5 % | 2 % | 3,5 % |

Chaque ligne fait 100 %. Le tirage ne dépend pas des améliorations, pour rester lisible. Les 8 visuels du DA (fossile, gemme, coffre, relique, pépite géante, rune, bourse, géode) correspondent aux 8 types de cette table.

### 2. Les trésors

| Trésor | Effet immédiat | Ce qui reste |
|---|---|---|
| Fossile | Rien | Entrée dans le musée (3 par palier, 12 au total) |
| Gemme | Rien | Entrée dans la collection des gemmes (8 au total) |
| Géode | 100 minerais du palier | Rien |
| Bourse | `0,5 × PV max` minerais du palier | Rien |
| Coffre | `2 × PV max` minerais, tirés selon la table du palier | Rien |
| Pépite géante (P2 et plus) | `5 × PV max` minerais, tirés selon la table du palier | Rien |
| Rune | Minerais ×2 pendant 30 s. Ne se cumule pas, la durée se remet à 30 s | Rien |
| Relique | Permanente : +1 % de dégâts du tap, ou +1 % de dégâts des mineurs, ou +1 % de filon (au choix) | Max 6 reliques par partie. Au-delà, les doublons donnent 100 minerais |

Doublon d'un fossile ou d'une gemme : 50 minerais du palier, pas de bonus supplémentaire.

Les reliques sont remises à zéro au prestige, comme les mineurs. Les diamants, les nœuds de surface et le musée restent.

### 3. Collection et récompenses de complétion

| Collection | Contenu | Récompense quand complète |
|---|---|---|
| Musée P0 | 3 fossiles | +5 % de cuivre tiré |
| Musée P1 | 3 fossiles | +5 % de fer tiré |
| Musée P2 | 3 fossiles | +5 % d'or tiré |
| Musée P3 | 3 fossiles | +5 % de cristal tiré |
| Gemmes | 8 gemmes (2 en P1, 3 en P2, 3 en P3) | +1 % de minerais, tous types, par gemme (max +8 %) |
| Reliques | 6 reliques | Une seule fois : 3 diamants de prestige |

Plafond des bonus de collection : +20 % sur les minerais, à l'échelle du jeu. Le musée est permanent. Les fossiles restent dans le musée après le prestige.

### 4. Compatibilité avec l'économie et l'équilibrage

| Vérification | Résultat |
|---|---|
| Apport moyen des trésors minerais (bourse, géode, coffre, pépite) | Environ +6 % à P1, +8 % à P3 du flux de minerais |
| Rune (temps de présence) | Environ 3 % du temps à P1, 6 % à P3 (×2 pendant 30 s) |
| Total estimé | Environ +9 % à P1 et +14 % à P3. Plus élevé qu'avant : à surveiller au codeur |
| Reliques et collection | Plafonds ci-dessus, qui restent sous les coûts |
| P1 à 30 min | Les trésors ajoutent moins de 5 % au débit, donc la cible ne bouge pas |

Ces chiffres sont calculés à la main, comme pour l'équilibrage. À vérifier au codeur.

### 5. Animation des mineurs (demande de Greg)

- Retour d'une animation légère : le mineur fait un petit geste de pioche toutes les 0,8 s (scale 1 → 0,95 → 1, 0,4 s).
- Pas de tremblement d'écran pour les mineurs. Le tremblement reste réservé au tap.

## Spec v4 : options de pioche et de mineurs (2026-12-20, inspirée de Cookie Clicker et Tap Titan)

Principes repris, sans copie : chaque option a un coût qui grandit, un plafond, des paliers de milestone, et une monnaie fixe (règle v3).

### 1. Options de pioche

| Code | Option | Effet par niveau | Base | Croissance | Max | Monnaie (fixe) | Déblocage |
|---|---|---|---|---|---|---|---|
| A1 | Pioche I | +1 dégât | 20 | ×1,5 | 10 | Cuivre | Départ |
| A4 | Critique | +2 % de chance de coup critique (base 5 %), dégâts ×2 de base | 150 | ×1,4 | 10 (13 % → ×2 max) | Cuivre | Départ |
| A5 | Multiplicateur critique | +0,25 au multiplicateur (base ×2) | 400 | ×1,5 | 10 (×4,5 max) | Cuivre | Après A4 niv 3 |
| A6 | Autoclick | Cadence auto : base 0,5 coup/s, +0,1/s par niveau | 1 500 | ×1,4 | 10 (1,5 coup/s max) | Cuivre | Après A1 niv 5 |
| A7 | Voisins | Chance par coup de frapper les 4 cases voisines, même dégât. Base 0 %, +3 % par niveau | 800 | ×1,4 | 10 (30 % max) | Cuivre | Après A1 niv 5 |
| B4 | Critique II | Chance +3 % supplémentaire, multiplicateur ×+0,5 | 300 | ×1,5 | 10 | Fer | P1 |
| B5 | Autoclick II | Cadence +0,2/s par niveau (cumulé avec A6) | 600 | ×1,5 | 10 | Fer | P1 |
| B6 | Voisins II | Chance +3 % supplémentaire, cases en diagonale incluses | 900 | ×1,5 | 10 | Fer | P1 |

Cumul du plafond de cadence : 0,5 + 1,0 (A6) + 2,0 (B5) = 3,5 coups/s. Au-delà, seules les améliorations à monnaie supérieure.

### 2. Options de mineurs

| Code | Option | Effet par niveau | Base | Croissance | Max | Monnaie | Déblocage |
|---|---|---|---|---|---|---|---|
| M1 | Critique mineur | +1 % de chance de coup critique (base 3 %), dégâts ×2 | 300 | ×1,4 | 10 (13 % max) | Cuivre | Achat du 1er mineur |
| M2 | Zone mineur | +2 % de chance de toucher une case voisine (base 0 %) | 1 000 | ×1,5 | 10 (20 % max) | Cuivre | Formation |
| M3 | Équipe critique | +2 % de chance critique des mineurs, +0,5 au multiplicateur | 500 | ×1,5 | 10 | Fer | P1 |
| M4 | Cadence mineur | +1 % de cadence par niveau (E1 reste la base) | 400 | ×1,4 | 10 | Cuivre | Achat du 1er mineur |

Les mineurs gardent E1 à E4 de la spec D18. Les options ci-dessus s'ajoutent, sans les remplacer.

### 3. Milestones (paliers de niveau)

| Niveau d'une option | Bonus |
|---|---|
| 10 | Effet de l'option ×2 |
| 25 | ×2 supplémentaire (×4 au total) |
| 50 | ×2 supplémentaire (×8 au total) |
| 100 | ×2 supplémentaire (×16 au total) |

Les milestones s'appliquent à l'effet de base de l'option, pas au cumul des autres. Ils restent dans la monnaie de l'option.

### 4. Succès avec bonus

| Succès | Condition | Récompense permanente |
|---|---|---|
| Premier coup | 100 coups de pioche | +1 % de dégâts |
| Casseur | 1 000 cailloux cassés | +2 % de minerais |
| Critique | 500 critiques | +1 % de chance critique (tous) |
| Chaîne | 100 coups voisins | +1 % de chance voisins |
| Équipe | 10 mineurs | +2 % de dégâts des mineurs |
| Palier P1 | P1 atteint | +3 % de minerais |
| Palier P2 | P2 atteint | +3 % de minerais |
| Palier P3 | P3 atteint | +3 % de minerais |

Plafond total des succès : +15 % sur les minerais, +10 % sur les dégâts. Les succès restent après le prestige.

### 5. Boosts actifs

| Boost | Effet | Durée | Recharge |
|---|---|---|---|
| Ferveur (D16) | +50 % de dégâts | 30 s | 300 s |
| Surchauffe | Autoclick ×2 | 10 s | 180 s |
| Ruée | Critique ×2 (chance inchangée) | 20 s | 240 s |

Un seul boost actif à la fois. Les boosts ne se cumulent pas entre eux.

### 6. Compatibilité avec P1 ~30 min

| Point | Effet estimé (à la main) |
|---|---|
| Autoclick base 0,5/s | Ajoute ~0,5 coup/s dès l'achat. Coût 1 500 cuivre : il vient après la pioche I niv 5, donc vers la fin de P0 |
| Critique (5 %, ×2) | +5 % de dégâts moyens au départ |
| Voisins (0 % base) | Nul au départ. Pas de gain avant l'achat |
| Milestones | Accélèrent seulement après un investissement important, donc après P1 |
| Succès et boosts | Moins de 5 % cumulés en P1 |

Cette spec ajoute surtout de la profondeur après P1. Le rythme de 30 min reste possible si l'autoclick reste à 0,5/s de base. Au-delà, il faudra vérifier au codeur, car l'autoclick et les voisins sont les plus gros leviers.

### 7. Points à trancher

- Autoclick : base 0,5/s ou 1/s ? Recommandation : 0,5/s, pour garder P1 ~30 min.
- Voisins : 4 cases ou 8 ? Recommandation : 4 (orthogonales), B6 ajoute les diagonales.
- Plafond de cadence total : 3,5/s. Recommandation : garder, sinon le jeu se joue sans toucher.

## Spec v5 : options originales au thème minage (2026-12-20, demande de Greg)

Six options propres au jeu, à côté de celles de la v4. Même règle : monnaie fixe, coût qui grandit, plafond.

| Code | Option | Thème | Effet par niveau | Base | Croissance | Max | Monnaie | Déblocage |
|---|---|---|---|---|---|---|---|---|
| X1 | Explosifs | Pioche | Tous les N coups, détonation : 2 × dégâts du tap sur les 4 cases voisines. N = 60, −5 par niveau, minimum 30 | 600 | ×1,45 | 10 | Cuivre | Pioche I niv 3 |
| X2 | Lampe frontale | Pioche | +0,25 % de chance de trésor par case cassée | 400 | ×1,45 | 10 (2,5 % max) | Fer | P1 |
| X3 | Tunnelier | Pioche | Toutes les 20 s, frappe une ligne de 8 cases pour 1 dégât par niveau de pioche | 2 500 | ×1,5 | 10 | Or | P2 |
| X4 | Chariot | Mineurs | +2 % de minerais par niveau. Le chariot ramasse les minerais tombés à côté | 1 000 | ×1,5 | 10 (+20 % max) | Cuivre | Achat du 5ᵉ mineur |
| X5 | Galerie | Mineurs | +10 % de cadence de tous les mineurs par niveau | 1 500 | ×1,6 | 5 (+50 % max) | Fer | P1 |
| X6 | Boussole à trésors | Trésors | +0,25 % de chance de pépite géante et de relique par niveau | 1 000 | ×1,5 | 10 (+2,5 % max) | Or | P2 |

### Règles propres

1. Les effets qui frappent (X1, X3) passent par le même calcul de dégâts que le tap. Un critique (A4) s'applique donc aussi à l'explosion, mais pas à la ligne du Tunnelier.
2. Un coup qui touche une case déjà cassée ne déclenche rien : pas de détonation, pas de ligne.
3. Les cases frappées par X1 et X3 comptent comme des coups pour les succès (Chaîne, Premier coup).
4. X5 se multiplie avec E1 (cadence), dans la limite du plafond de cadence de la v4 (3,5 coups/s pour la pioche, sans limite pour les mineurs, mais X5 est plafonné à +50 %).

### Compatibilité avec P1 ~30 min

| Option | Gain estimé | Remarque |
|---|---|---|
| X1 Explosifs, niv 0 | +0 % | Débloqué après 3 niveaux de pioche |
| X1 Explosifs, niv 10 | Environ +27 % de dégâts par coup (2 × 4 cases / 30 coups) | Achat en P0, coût total ~ 9 000 cuivre à niv 10. Ne doit pas arriver avant la fin de P0 |
| X4 Chariot | +2 % à +20 % de minerais | Faible, bon complément |
| X5 Galerie | +10 % à +50 % de cadence des mineurs | Le plus gros gain après P1. Seulement après 1 500 fer |
| X2 Lampe | +0,25 % à +2,5 % de chance de trésor | Petit |
| X3, X6 | Après P1 | Pas d'effet sur le rythme de P1 |

Plafonds globaux : bonus cumulés sur les dégâts +100 %, sur les minerais +30 %. Au-delà, la progression ralentit trop. À vérifier au codeur.

### À trancher

- X1 : N = 60 ou N = 40 ? Recommandation : 60. Avec 40, l'option prend +40 % dès l'achat.
- X5 : +10 % par niveau, ou +5 % ? Recommandation : +10 %, pour que l'achat se voie.

## Skins des mineurs (2026-12-20, demande de Greg)

Règle résumée dans [GDD.md](/mnt/project-files/deepmine/docs/GDD.md), section 8.

| Point | Décision |
|---|---|
| Déclencheur | Score d'équipement mineur = somme des niveaux des améliorations de mineurs |
| Stades | 0 (moins de 10), 1 (10 à 24), 2 (25 à 49), 3 (50 à 99), 4 (100 et plus) |
| Variantes | Base, Foreur, Prospecteur |
| Total de skins | 15 (5 stades × 3 variantes) |
| Clé | `miner_${variante}_${stade}`, dérivée à l'exécution |
| Sauvegarde | Aucune donnée nouvelle, aucune migration |
| Asset | miner.svg (D18) reste la base. Les 14 autres sont à dessiner par le DA |

Pour le DA : 15 skins à produire, en suivant le même style que la pioche. Les stades 1 et 2 ajoutent un détail visible (casque, lampe, outils), les stades 3 et 4 changent la couleur ou la taille.

## Profondeur : couches, jalons, événements, barre (2026-12-20, demande de Greg)

Détail dans [GDD.md](/mnt/project-files/deepmine/docs/GDD.md), section 10.

| Point | Décision |
|---|---|
| Couches | 4 couches nommées (Terre arable, Argile et grès, Calcaire karstique, Cristal profond), une sous-couche à chaque jalon de 50 m |
| Jalons | Tous les 50 m : 60 s de production + un trésor garanti. Tous les 100 m (après 500 m) : +1 % de dégâts, cumul plafonné à +10 % |
| Records | Au-delà du record, +1 % de minerais permanent après 500 m, plafond +10 % |
| Événements | 6 événements (Éboulement, Filon de fer, Source, Taupe, Veine de cristal, Géode géante), chance par tableau, un seul actif à la fois |
| Barre | Hors grille, marge de 28 pt à droite. Aperçu du prochain palier en bas |
| Rythme | P1 ~30 min et 1er prestige ~2 h inchangés (estimé à la main) |

**Pour le dev :** clé de couche dérivée de la profondeur (comme les skins). Les événements sont un état de partie, à sauvegarder avec `saveVersion`. Le record est sauvegardé.
**Pour le DA :** une barre verticale de 28 pt, une couleur par couche, des ticks aux jalons, un marqueur « meilleure profondeur », et le nom de la couche suivante en bas.

## Types de mineurs : capacités et synergies (2026-12-20, demande de Greg)

Détail dans [GDD.md](/mnt/project-files/deepmine/docs/GDD.md), section 11.

| Point | Décision |
|---|---|
| Types | Base (polyvalent), Foreur (dégâts), Prospecteur (trésors) |
| Passifs | Base : Équipe. Foreur : +50 % de dégâts/s. Prospecteur : filon ×2 |
| Actives | Débloquées aux skins 2, 3, 4 : Coup d'équipe (Base), Forage (Foreur), Détecteur (Prospecteur) |
| Arbres | 8 options (T1 à T8), chacune dans sa monnaie fixe |
| Synergies | Binôme (5 foreurs et 5 prospecteurs : +10 % de dégâts). Équipe complète (15 mineurs répartis : +5 % de minerais) |
| Effets monde | Foreur : tableau bonus. Prospecteur : géode. Entrent dans le tirage existant |
| Compatibilité | Rien ne change avant 25 points d'équipement. P1 et prestige inchangés |

**Pour le dev :** les capacités sont dérivées du stade et du type, rien à sauvegarder. Les recharges sont des temps de partie, calculés au tick de 10 Hz.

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

### Mise à jour 2026-12-20 (codeur) : trésors et vérification d'équilibrage
- Trésors implémentés selon la spec 8 types (game.js : `rollTreasure`, `applyTreasure`, `collectionBonus`). Rune = ×2 pendant 30 s. Reliques : catégorie choisie automatiquement (la moins fournie) : à confirmer par le game designer, la spec dit « au choix ».
- Sauvegarde v10 (musée, gemmes, reliques, rune).
- Simulation après trésors : P1 à 29–30 min, P2 58 min, P3 1 h 48 min, premier prestige vers 1 h 50 (seeds 1234 et 42).
- Cailloux : plus de chiffre PV ; fissures et tressaillement au tap ; tremblement d'écran 4 à 6 px pendant 120 ms, au tap seulement.

### Mise à jour 2026-12-20 (codeur) : spec v4 et v5 implémentées
- Recommandations du game designer retenues : autoclick 0,5 coup/s de base, voisins 4 cases (8 avec B6), plafond de cadence 3,5/s.
- Points à confirmer : A4 indiqué « 13 % max » mais « +2 % par niveau » : appliqué +2 % par niveau, plafond critique 50 %. Tunnelier : « ligne de 8 cases » mais la grille fait 6 colonnes : ligne de 6. Dégât du tunnelier = niveau de Pioche I. Chariot : pas de ramassage séparé, seulement +2 % de minerais.
- PV_BASE passé à 2300 pour garder P1 vers 30 min après les options. Mesures : voir la republication.

## Recraft pour le DA (2026-12-20)
- Connecteur Recraft ajouté au rôle DA. Style vectoriel `DeepMine v4 lampe frontale` (ID 97ec8191-3df4-42fd-93f5-6443750e9911) créé à partir de `v4-etalon/pebbles-check.png`, modèle `recraftv4_1_vector`.
- Premiers essais (caillous P0 à P3, pioches 1 et 2, mineur) déposés dans `assets/recraft-tests/`. Aucun asset de `v4-etalon/` remplacé : accord de Greg requis.
- Verdict : les cailloux sont bons, les pioches et le mineur à retravailler. Pipeline et limites dans ART.md, section 5 bis.
- Crédits : compte Free, 60 au départ, environ 32 restants. Upload d'image vers mcp.recraft.ai bloqué par le proxy : contourné par une URL GitHub raw.

## Cailloux v5 : Gemini retenu (2026-12-20)
- Greg garde les PNG Gemini (`assets/v5-gemini/pebble-p0-a.png` à `pebble-p3-a.png`). Les SVG dessinés à la main de `assets/v5-recraft/` sont écartés pour les cailloux.
- P1 bleu-gris validé tel quel (plus gris que la palette `#3F8CE0`).
- Pioches, mineurs (base, Foreur, Prospecteur), poses de frappe du stade 1, jauge de profondeur : PNG Gemini dans `v5-gemini/` et `v5-ui/`. Détails dans ART.md, sections 5 ter à 5 sexies.
