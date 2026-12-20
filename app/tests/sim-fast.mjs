// Simulation rapide : pas de 1 s, 3 taps/s, achats chaque seconde, plafond 2 h.
// Usage : node tests/sim-fast.mjs [seed]
import * as G from '../src/core/game.js';

const seed = Number(process.argv[2] ?? 1234);
const s = G.createState(seed);
const MAX_S = 2 * 3600;
const BUY_ORDER = ['A1', 'A2', 'buyMiner', 'B1', 'B2', 'B3', 'E1', 'C1', 'C2', 'E2', 'E3', 'D1', 'D2', 'E4'];
const marks = {};

function tryBuys() {
  for (const k of BUY_ORDER) {
    if (k === 'buyMiner') G.buyMiner(s);
    else G.buyUpgrade(s, k);
  }
}

for (let sec = 0; sec <= MAX_S; sec++) {
  // 3 taps sur des cases vivantes (liste calculée une fois par seconde)
  const alive = G.aliveCells(s);
  for (let i = 0; i < 3 && alive.length; i++) {
    const p = alive[Math.floor(Math.random() * alive.length)];
    G.applyAction(s, { type: 'tap', cell: p.r * G.COLS + p.c });
  }
  tryBuys();
  if (s.fervent === 0 && s.ferveurCd === 0) G.activateFerveur(s);
  for (let k = 0; k < 10; k++) G.tick(s);
  const d = G.depthM(s);
  if (d >= 50 && !marks.P1) marks.P1 = sec;
  if (d >= 200 && !marks.P2) marks.P2 = sec;
  if (d >= 500 && !marks.P3) marks.P3 = sec;
  if (!marks.prestige && G.prestigePreview(s).allowed) marks.prestige = sec;
  if (sec === MAX_S) { marks.depthAt2h = d; marks.miners = s.miners; marks.dps = G.minerDps(s).toFixed(1); }
  if (marks.prestige != null) break;
}
const f = (x) => (x == null ? 'non atteint' : x < 3600 ? `${(x / 60).toFixed(1)} min` : `${(x / 3600).toFixed(2)} h`);
console.log(JSON.stringify({ seed, P1: f(marks.P1), P2: f(marks.P2), P3: f(marks.P3), premierPrestige: f(marks.prestige), profondeurA2h: marks.depthAt2h, mineurs: marks.miners, dps: marks.dps }, null, 2));
