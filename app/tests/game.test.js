import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createState, dig, tick, applyAction, buyUpgrade, buyMiner, buySpec, buySurface, upgradeCost, minerCost,
  depthM, palierOf, oreShares, tapPower, minerDps, prestige, prestigePreview, crystalsFor, offline, filonChance, activateSurch, activateRuee,
  pvMax, layerHp, PV_BASE, PRESTIGE_MIN_M, COLS, VISIBLE_ROWS, TABLE, activateFerveur, minerFilonChance,
} from '../src/core/game.js';
import { serialize, deserialize, migrate, SAVE_VERSION } from '../src/save/save.js';
import { fmt } from '../src/core/bignum.js';

const clear = (s) => s.rows.forEach((row) => row.fill(0));

test('spec v3 : table par palier, cuivre présent partout', () => {
  assert.deepEqual(TABLE[0], [1, 0, 0, 0]);
  assert.ok(TABLE.every((row) => row[0] > 0));
  for (const row of TABLE) assert.ok(Math.abs(row.reduce((a, b) => a + b, 0) - 1) < 1e-9);
});

test('profondeur = tableaux cassés × 5 m ; paliers 50 / 200 / 500 m', () => {
  const s = createState();
  s.rowsCleared = 10;
  assert.equal(depthM(s), 50);
  assert.equal(palierOf(50), 1);
  assert.equal(palierOf(200), 2);
  assert.equal(palierOf(500), 3);
});

test('un coup dépose des minerais selon la table (P0 : cuivre seul)', () => {
  const s = createState();
  s.rows[0][0] = 5;
  applyAction(s, { type: 'tap', cell: 0 });
  assert.equal(s.wallet.cuivre, 1);
  assert.equal(s.wallet.fer, 0);
});

test('au-delà de P0, le fer apparaît', () => {
  const s = createState();
  s.rowsCleared = 10; // P1
  const shares = oreShares(s);
  assert.ok(Math.abs(shares[0] - 0.6) < 1e-9);
  assert.ok(Math.abs(shares[1] - 0.4) < 1e-9);
});

test('A1 : chaque niveau de pioche ajoute +1 dégât de tap', () => {
  const s = createState();
  assert.equal(tapPower(s), 1);
  s.up.A1 = 3;
  assert.equal(tapPower(s), 4);
});

test('chaque amélioration se paie dans sa propre monnaie', () => {
  const s = createState();
  s.wallet.cuivre = 1000;
  assert.equal(buyUpgrade(s, 'B1'), false); // fer requis, et P1 non atteint
  assert.equal(buyUpgrade(s, 'A1'), true);
  assert.equal(s.wallet.cuivre, 1000 - upgradeCost(createState(), 'A1'));
});

test('B1 refusé avant P1 même avec du fer', () => {
  const s = createState();
  s.wallet.fer = 99999;
  assert.equal(buyUpgrade(s, 'B1'), false);
  s.rowsCleared = 10;
  assert.equal(buyUpgrade(s, 'B1'), true);
});

test('coût des mineurs : 100 cuivre, ×1,25 (balance v2)', () => {
  assert.equal(minerCost(0), 100);
  assert.equal(minerCost(1), Math.ceil(100 * 1.25));
});

test('un mineur frappe à 1 dégât/s (10 ticks = 1 coup)', () => {
  const s = createState();
  s.miners = 1;
  s.maxRows = s.rows.map((row) => row.map(() => 0)); // PV max à 0 : pas de régénération pendant le test
  const hpSum = () => s.rows.flat().reduce((a, b) => a + b, 0);
  const before = hpSum();
  for (let i = 0; i < 100; i++) tick(s);
  assert.equal(before - hpSum(), 10);
});

test('spécialisation : demande B3, A2 niveau 5, palier P2 et mineur libre', () => {
  const s = createState();
  s.miners = 1;
  s.wallet.or = 10000;
  assert.equal(buySpec(s, 'foreur'), false);
  s.up.B3 = 1; s.up.A2 = 5; s.rowsCleared = 40; // P2 = 200 m
  assert.equal(buySpec(s, 'foreur'), true);
  assert.equal(s.trained.foreur, 1);
});

test('spécialisation foreur : ×1,5 dégâts/s', () => {
  const s = createState();
  s.miners = 1;
  const base = minerDps(s);
  s.trained.foreur = 1;
  assert.ok(Math.abs(minerDps(s) - base * 1.5) < 1e-9);
});

test('pvMax : PV_BASE au départ, ×1,09 tous les 10 m', () => {
  assert.equal(pvMax(0), PV_BASE);
  assert.equal(pvMax(50), Math.round(PV_BASE * 1.09 ** 5));
  assert.equal(layerHp(0), PV_BASE);
});

test('filon : 2 % de base, +1 % par niveau D1, +5 % avec le nœud 2', () => {
  const s = createState();
  assert.equal(filonChance(s), 0.02);
  s.up.D1 = 2;
  assert.ok(Math.abs(filonChance(s) - 0.04) < 1e-9);
  s.surface[2] = true;
  assert.ok(Math.abs(filonChance(s) - 0.09) < 1e-9);
});

test('tableau cassé : descente d’un niveau', () => {
  const s = createState();
  clear(s);
  s.rows[VISIBLE_ROWS - 1][COLS - 1] = 1;
  const r = dig(s, VISIBLE_ROWS - 1, COLS - 1, 1);
  assert.equal(r.rowDone, true);
  assert.equal(s.rowsCleared, 1);
  assert.equal(s.rows.length, VISIBLE_ROWS);
});

test('prestige : diamants gardés, mineurs et améliorations remis à zéro', () => {
  const s = createState();
  s.rowsCleared = 10;
  s.miners = 5;
  s.up.A1 = 4;
  s.rowsCleared = Math.ceil(PRESTIGE_MIN_M / 5);
  const p = prestigePreview(s);
  assert.equal(p.allowed, true);
  const r = prestige(s);
  assert.equal(r.state.crystals, p.total);
  assert.equal(r.state.miners, 0);
  assert.equal(r.state.up.A1, 0);
  assert.equal(r.state.wallet.cuivre, 0);
});

test('nœud 4 : départ avec 500 cuivre', () => {
  const s = createState(1, { surface: { 4: true } });
  assert.equal(s.wallet.cuivre, 500);
});

test('crystalsFor : plancher(racine(prof./50))', () => {
  assert.equal(crystalsFor(50), 1);
  assert.equal(crystalsFor(40), 0);
});

test('hors-ligne : les mineurs déposent des minerais, plafond 8 h', () => {
  const s = createState();
  s.miners = 1;
  const r = offline(s, 100 * 3600 * 1000);
  assert.ok(Math.abs(r.sec - 8 * 3600) < 1e-9);
  const total = Object.values(s.wallet).reduce((a, b) => a + b, 0);
  // Les dégâts attendus incluent le critique des mineurs (M1, spec v4) : on vérifie le dépôt, pas la valeur de base.
  assert.ok(Math.abs(total - r.produced) < 1e-6);
});

test('affichage : K, M, B, T puis 1,2e15', () => {
  assert.equal(fmt(1500), '1,5 K');
  assert.equal(fmt(1.2e15), '1,2e15');
});

test('sauvegarde v6 : round-trip', () => {
  const s = createState();
  s.wallet.cuivre = 99;
  const text = serialize(s);
  assert.equal(JSON.parse(text).saveVersion, SAVE_VERSION);
  assert.deepEqual(deserialize(text), s);
});

test('migration v5 vers v6 : brut → cuivre, foreuses → mineurs', () => {
  const v5 = {
    saveVersion: 5, savedAt: '2026-12-19T00:00:00Z',
    state: { coins: 40, ore: 120, pick: 3, drills: 2, miners: 1, minerUp: 2, convs: 4, totalDug: 300, rowsCleared: 6, rows: [[0]], seed: 5, surface: {}, goals: {}, crystals: 1, maxDepth: 30 },
  };
  const s = migrate(v5).state;
  assert.equal(s.wallet.cuivre, 120);
  assert.equal(s.miners, 3);
  assert.equal(s.up.A1, 2);
  assert.equal(s.up.A2, 2);
  assert.equal(s.totalMined, 300);
  assert.equal(s.coins, undefined);
});

test('version future : refusée', () => {
  assert.throws(() => deserialize(JSON.stringify({ saveVersion: 99, state: {} })));
});

test('sonar (nœud 11) : une case filon garantie, ×10', () => {
  const s = createState(7, { surface: { 11: true } });
  assert.ok(s.sonar);
  const r = dig(s, s.sonar.r, s.sonar.c, 1, { tap: true });
  assert.equal(r.filon, true);
});

test('filon doré : toucher la case dorée donne 60 s de ×5', () => {
  const s = createState();
  assert.ok(s.golden);
  dig(s, s.golden.r, s.golden.c, 1, { tap: true });
  assert.equal(s.goldenLeft, 60);
});

test('Ferveur : +50 % dégâts pendant 30 s, puis recharge de 120 s', () => {
  const s = createState();
  const base = tapPower(s);
  assert.equal(activateFerveur(s), true);
  assert.ok(tapPower(s) > base);
  assert.equal(activateFerveur(s), false);
  for (let i = 0; i < 300; i++) tick(s);
  assert.equal(s.fervent, 0);
  assert.ok(s.ferveurCd > 0);
});

test('régénération : une case blessée reprend des PV après 5 s sans coup', () => {
  const s = createState();
  s.rows[0][0] = 5;
  s.maxRows[0][0] = 10;
  s.idleRows[0][0] = 0;
  for (let i = 0; i < 200; i++) tick(s); // 20 s
  assert.ok(s.rows[0][0] > 5);
});

test('migration v7 vers v8 : grille 6 × 8, profondeur conservée', () => {
  const v7 = { saveVersion: 7, savedAt: '2026-12-19T00:00:00Z', state: { wallet: { cuivre: 3, fer: 0, or: 0, cristal: 0 }, up: { A1: 0, A2: 0, B1: 0, B2: 0, B3: 0, C1: 0, C2: 0, D1: 0, D2: 0 }, miners: 0, trained: { foreur: 0, prospecteur: 0 }, minerAcc: 0, totalMined: 10, tick: 0, seed: 3, rowsCleared: 4, rows: [[1, 2, 3, 4, 5, 6, 7, 8]], crystals: 0, maxDepth: 20, goals: {}, surface: {}, lastSeen: null, goldenLeft: 0, fervent: 0, ferveurCd: 0 } };
  const s = migrate(v7).state;
  assert.equal(s.rows.length, VISIBLE_ROWS);
  assert.ok(s.rows.every((row) => row.length === COLS));
  assert.equal(s.rowsCleared, 4);
  assert.equal(s.wallet.cuivre, 3);
});

test('sauvegarde corrompue : repli sur la copie de secours', async () => {
  const { loadState, saveState, SAVE_KEY, BACKUP_KEY } = await import('../src/save/save.js');
  const mem = new Map();
  const storage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v) };
  const good = createState();
  good.wallet.cuivre = 42;
  saveState(storage, good);
  saveState(storage, good);         // la 2e écriture crée la copie de secours
  mem.set(SAVE_KEY, '{pas du json');
  const loaded = loadState(storage);
  assert.equal(loaded.wallet.cuivre, 42);
  assert.ok(mem.has(BACKUP_KEY));
});

test('E1 cadence : +5 % de dégâts/s par niveau, payée en cuivre', () => {
  const s = createState();
  s.miners = 1;
  s.wallet.cuivre = 10000;
  const base = minerDps(s);
  assert.equal(buyUpgrade(s, 'E1'), true);
  assert.ok(Math.abs(minerDps(s) - base * 1.05) < 1e-9);
  assert.equal(s.wallet.fer, 0);
});

test('E2 filon des mineurs : +1 % par niveau, fer requis en P1', () => {
  const s = createState();
  s.wallet.fer = 100000;
  assert.equal(buyUpgrade(s, 'E2'), false); // P1 non atteint
  s.rowsCleared = 10;
  assert.equal(buyUpgrade(s, 'E2'), true);
  assert.ok(minerFilonChance(s) >= 0.01);
});

test('tick renvoie les coups des mineurs', () => {
  const s = createState();
  s.miners = 2;
  s.maxRows = s.rows.map((row) => row.map(() => 0));
  let hits = 0;
  for (let i = 0; i < 30; i++) hits += tick(s).hits.length;
  assert.equal(hits, 6); // 2 mineurs × 3 s
});

// Non-régression : boosts (10 s / 20 s) et diamants (pas de doublon à la remontée).
test('Surchauffe dure 10 s (pas 5 s) : décomptée une fois par tick', () => {
  const s = createState();
  s.up.A6 = 1;
  assert.ok(activateSurch(s));
  for (let i = 0; i < 50; i++) tick(s);       // 5 s
  assert.ok(s.surch > 4.9 && s.surch < 5.1, `après 5 s : ${s.surch}`);
  for (let i = 0; i < 50; i++) tick(s);       // 10 s
  assert.ok(s.surch < 1e-6, `après 10 s : ${s.surch}`);
});

test('Ruée dure 20 s : décomptée une fois par tick', () => {
  const s = createState();
  assert.ok(activateRuee(s));
  for (let i = 0; i < 100; i++) tick(s);      // 10 s
  assert.ok(s.ruee > 9.9 && s.ruee < 10.1, `après 10 s : ${s.ruee}`);
  for (let i = 0; i < 100; i++) tick(s);      // 20 s
  assert.ok(s.ruee < 1e-6, `après 20 s : ${s.ruee}`);
});

test('diamants : une remontée ajoute son gain au solde, les dépensés ne reviennent pas', () => {
  const s = createState();
  s.maxDepth = 520; s.rowsCleared = 104;
  const p1 = prestigePreview(s);
  const r1 = prestige(s);
  assert.equal(r1.state.crystals, p1.total);
  // on dépense 2 diamants, puis on remonte à nouveau à la même profondeur
  r1.state.crystals -= 2;
  r1.state.maxDepth = 520; r1.state.rowsCleared = 104;
  const r2 = prestige(r1.state);
  assert.equal(r2.state.crystals, p1.total - 2 + p1.total, 'le solde est additionné, sans récupérer les dépensés');
});

// Conversion tap → case : rectangle réel du canevas et échelle CSS.
import { pointToCell } from '../src/render/view.js';
test('pointToCell maps a tap to the right cell with CSS scaling', () => {
  // Canevas logique 300 px de large, affiché à 150 px CSS, décalé de (10, 20).
  const rect = { left: 10, top: 20, width: 150, height: 400 };
  // Case de 1 colonne : cellSize(300) = floor((300-30)/6) = 45 px logiques.
  // Clic à 22 px CSS du bord gauche = 44 px logiques → colonne 0 ; 23 px CSS → 46 px → colonne 1.
  assert.equal(pointToCell(10 + 22, 20 + 5, rect, 300, 8).cell, 0);
  assert.equal(pointToCell(10 + 23, 20 + 5, rect, 300, 8).cell, 1);
  // Ligne 1 : y logique 45..90 → CSS 22.5..45.
  assert.equal(pointToCell(10 + 5, 20 + 30, rect, 300, 8).cell, 6);
  // Hors du canevas : -1.
  assert.equal(pointToCell(0, 0, rect, 300, 8).cell, -1);
});

// Achat ×N : le plan annonce le même coût que l'achat réel, et ne dépense jamais plus que le portefeuille.
import { upgradePlan as planUp, buyUpgradeN as buyN, createState as mkState } from '../src/core/game.js';
test('upgradePlan matches buyUpgradeN and never overspends', () => {
  const s = mkState();
  s.wallet.cuivre = 5000;
  const before = s.wallet.cuivre;
  const plan = planUp(s, 'A1', 10);
  assert.ok(plan.affordable <= plan.wanted);
  const bought = buyN(s, 'A1', 10);
  assert.equal(bought, plan.affordable);
  assert.equal(before - s.wallet.cuivre, plan.totalAff);
  assert.ok(s.wallet.cuivre >= 0);
});

// Grille vide : elle doit toujours se régénérer (tick et chargement).
import { ensureBoard as ensureB, tick as tickG, aliveCells as aliveG } from '../src/core/game.js';
test('an empty board is always regenerated', () => {
  const s = mkState();
  s.rows = s.rows.map((row) => row.map(() => 0));
  assert.equal(aliveG(s).length, 0);
  assert.equal(ensureB(s), true);
  assert.ok(aliveG(s).length > 0);
  // Un tick sur une grille vide la remplit aussi.
  const t = mkState();
  t.rows = t.rows.map((row) => row.map(() => 0));
  tickG(t);
  assert.ok(aliveG(t).length > 0);
  assert.equal(t.rows.length, 8);
  assert.equal(t.rows[0].length, 6);
});
test('a malformed board (NaN, wrong size) is regenerated', () => {
  const s = mkState();
  s.rows[2][3] = NaN;
  assert.equal(ensureB(s), true);
  assert.ok(s.rows.every((r) => r.length === 6 && r.every((v) => Number.isFinite(v))));
  assert.equal(ensureB(s), false);   // un tableau sain n'est pas touché
});

// Taille de case : min(largeur / 6, hauteur / 8) (UI-UX §6.2)
import { cellSize as cs6 } from '../src/render/view.js';
test('cellSize takes the smaller of width/6 and height/8', () => {
  assert.equal(cs6(390, 600), 60);   // largeur limite : (390-30)/6 = 60
  assert.equal(cs6(375, 400), 50);   // hauteur limite : 400/8 = 50
  assert.equal(cs6(375), Math.floor((375 - 30) / 6));  // sans hauteur : ancien comportement
});

// Cases rectangulaires : le clic tombe sur la même case que le rendu (largeur W/6, hauteur H/8).
import { gridDims as gd, pointToCell as p2c } from '../src/render/view.js';
test('rectangular cells: hit-test matches the drawn cell', () => {
  const d = gd(300, 800);                       // cw = 45, ch = 100
  assert.equal(d.cw, 45);
  assert.equal(d.ch, 100);
  const rect = { left: 0, top: 0, width: 300, height: 800 };
  // Clic au centre de la case (colonne 2, ligne 3)
  const x = 2 * d.cw + d.cw / 2, y = 3 * d.ch + d.ch / 2;
  assert.equal(p2c(x, y, rect, 300, 8, 0, 800).cell, 3 * 6 + 2);
});
