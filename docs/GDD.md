# Game Design Document : DeepMine

## 1. Boucle centrale

```
Creuser (tap) ──► Minerai ──► Machines auto (foreuse, convoyeur, fonderie)
     ▲                                  │
     │                                  ▼
Upgrades ◄────── Argent ◄────── Vente / raffinage
     │
     ▼
Nouveau palier de profondeur ──► Prestige (reset contre bonus permanent)
```

## 2. Ressources

| Ressource | Source | Usage | Statut |
|---|---|---|---|
| Minerai brut | Tap, foreuses | Matière première | MVP |
| Argent | Vente du minerai | Achats, upgrades | MVP |
| Minerai raffiné | Fonderie | Upgrades avancées, débloque paliers | Phase 2 |
| Cristaux de prestige | Reset | Bonus permanents | Phase 3 |

## 3. Actions du joueur

| Action | Effet |
|---|---|
| Tap sur une case | Creuse, donne du minerai brut |
| Acheter une machine | Ajoute une production automatique |
| Améliorer une machine | Augmente débit ou rendement |
| Descendre de palier | Débloque minerais, machines, couleurs de roche |
| Prestige | Reset de la progression, garde un multiplicateur |

## 4. Machines

| Machine | Rôle | Phase |
|---|---|---|
| Foreuse | Produit du minerai brut sans intervention | 1 (prototype : une seule) |
| Convoyeur | Relie foreuse et vente, augmente le débit | 2 |
| Fonderie | Transforme le brut en raffiné | 2 |
| Vente automatique | Convertit le minerai en argent | 2 |

Chaque machine a : coût de base, coût croissant (×1,15 par achat, à valider), production par seconde, niveau d'upgrade.

## 5. Paliers de profondeur

| Palier | Profondeur (m) | Déblocage |
|---|---|---|
| P0 | 0 à 50 | Minerai de cuivre, foreuse |
| P1 | 50 à 200 | Fer, convoyeur |
| P2 | 200 à 500 | Fonderie, or |
| P3 | 500 et plus | Cristaux, prestige |

Valeurs indicatives, à équilibrer en phase 2.

## 6. Prestige

- Déclenché volontairement par le joueur.
- Reset : minerai, argent, machines et paliers.
- Gain : cristaux calculés selon la profondeur atteinte (ex. racine de la profondeur).
- Bonus : multiplicateur permanent sur la production, par cristal.

## 7. Décisions de design ouvertes

- [ ] Courbe de coût exacte (×1,15 ou autre).
- [ ] Le hors-ligne se cumule-t-il avec les boosts temporaires ?
- [ ] Nombre de minerais par palier.
