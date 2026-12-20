// Simulation headless : un joueur type tape 3 fois/s et achète ce qu'il peut.
// Usage : node tests/sim.mjs [seed]
import * as G from '../src/core/game.js';

const seed = Number(process.argv[2] ?? 1234);
const s = G.createState(seed);
const TICKS_PER_S = 10;
const MAX_S = 2.5 * 3600;
const BUY_ORDER = ['A1', 'A2', 'buyMiner', 'B1', 'B2', 'B3', 'E1', 'C1', 'C2', 'E2', 'E3', 'D1', 'D2', 'E4'];

const marks = {};
let tapAcc = 0;
let nextBuy = 0;
let tickN = 0;

function tryBuys() {
  for (const k of BUY_ORDER) {
    if (k === 'buyMiner') { G.buyMiner(s); continue; }
    G.buyUpgrade(s, k);
  }
}

for (let t = 0; t <= MAX_S * TICKS_PER_S; t++) {
  const now = t / TICKS_PER_S;
  // 3 taps par seconde sur une case vivante
  tapAcc += 3 / TICKS_PER_S;
  while (tapAcc >= 1) {
    tapAcc -= 1;
    const alive = G.aliveCells(s);
    if (!alive.length) break;
    const p = alive[Math.floor(Math.random() * alive.length)];
    G.applyAction(s, { type: 'tap', cell: p.r * G.COLS + p.c });
  }
  // achats toutes les secondes
  if (now >= nextBuy) { nextBuy = now + 1; tryBuys(); }
  // Ferveur dès que possible (le joueur la déclenche)
  if (s.fervent === 0 && s.ferveurCd === 0) G.activateFerveur(s);
  G.tick(s);
  const d = G.depthM(s);
  if (d >= 50 && !marks.P1) marks.P1 = now;
  if (d >= 200 && !marks.P2) marks.P2 = now;
  if (d >= 500 && !marks.P3) marks.P3 = now;
  if (G.prestigePreview(s).allowed && !marks.prestige) marks.prestige = now;
  if (now >= 2 * 3600 && !marks.at2h) {
    marks.at2h = true;
    marks.depthAt2h = d;
    marks.diamondsAt2h = G.prestigePreview(s).total;
    marks.minersAt2h = s.miners;
    marks.dpsAt2h = G.minerDps(s).toFixed(1);
  }
  if (marks.P2 && marks.at2h) break;
  
}

const fmtT = (sec) => (sec == null ? 'non atteint' : sec < 3600 ? `${(sec / 60).toFixed(1)} min` : `${(sec / 3600).toFixed(2)} h`);
console.log(JSON.stringify({
  seed,
  P1: fmtT(marks.P1),
  P2: fmtT(marks.P2),
  P3: fmtT(marks.P3),
  premierPrestigePossible: fmtT(marks.prestige),
  a2h: { profondeurM: marks.depthAt2h, diamantsPossibles: marks.diamondsAt2h, mineurs: marks.minersAt2h, dpsMineurs: marks.dpsAt2h },
}, null, 2));
