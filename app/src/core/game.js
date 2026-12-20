// LOGIQUE PURE (ARCHITECTURE §4) : aucun DOM, aucun canvas, aucun Math.random.
// Chiffres : DECISIONS.md, « Spec v3 : économie multi-minerais ».

export const TICK_SEC = 0.1;
export const COLS = 6;                 // cases plus grosses : ~65 pt sur iPhone
export const VISIBLE_ROWS = 8;
export const ROW_M = 5;
export const SEED0 = 20261219;
export const ORES = ['cuivre', 'fer', 'or', 'cristal'];

// Table de tirage par palier (spec v3). Ordre : cuivre, fer, or, cristal.
export const TABLE = [
  [1, 0, 0, 0],
  [0.6, 0.4, 0, 0],
  [0.4, 0.3, 0.3, 0],
  [0.25, 0.25, 0.25, 0.25],
];

export const M = {
  mineur: { cost: 100, growth: 1.25 },    // A3 : achat de mineur, cuivre (balance v2)
  offlineCapSec: 8 * 3600,
  goalRewardSec: 60,
  crystalBonus: 0.1,                      // +10 % par diamant de prestige
  crystalUnitM: 50,
  train: { level: 5, cost: 400 },         // B3 + condition : mineur niveau 5 (A2)
  spec: { cost: 800, weights: { foreur: 1.5, prospecteur: 0.8 } },
};

// Catalogue d'améliorations : monnaie fixe à vie, déblocage par palier.
export const UPGRADES = {
  A1: { name: 'Pioche I', cur: 'cuivre', base: 20, growth: 1.5, max: 10, unlock: 0, eff: (l) => `+${l} dégât de tap` },
  A2: { name: 'Mineur I', cur: 'cuivre', base: 30, growth: 1.3, max: 10, unlock: 0, eff: (l) => `+${l} dégât/s par mineur` },
  B1: { name: 'Pioche II', cur: 'fer', base: 400, growth: 1.6, max: 10, unlock: 1, eff: (l) => `+${5 * l} dégâts de tap` },
  B2: { name: 'Mineur II', cur: 'fer', base: 300, growth: 1.4, max: 10, unlock: 1, eff: (l) => `+${5 * l} dégâts/s par mineur` },
  B3: { name: 'Formation', cur: 'fer', base: 800, growth: 1, max: 1, unlock: 1, eff: () => 'Ouvre les spécialisations' },
  C1: { name: 'Pioche III', cur: 'or', base: 600, growth: 1.6, max: 10, unlock: 2, eff: (l) => `+${25 * l} dégâts de tap` },
  C2: { name: 'Mineur III', cur: 'or', base: 500, growth: 1.4, max: 10, unlock: 2, eff: (l) => `+${25 * l} dégâts/s par mineur` },
  D1: { name: 'Filon', cur: 'cristal', base: 40, growth: 1.5, max: 10, unlock: 3, eff: (l) => `+${l} % de chance de filon` },
  D2: { name: 'Pioche IV', cur: 'cristal', base: 100, growth: 1.6, max: 10, unlock: 3, eff: (l) => `+${100 * l} dégâts de tap` },
};

// Améliorations des mineurs (spec v3 étendue, DECISIONS D18). Monnaie fixe à vie.
export const MINER_UPGRADES = {
  E1: { name: 'Cadence', cur: 'cuivre', base: 40, growth: 1.4, max: 10, unlock: 0, eff: (l) => `+${5 * l} % de vitesse des mineurs` },
  E2: { name: 'Flair', cur: 'fer', base: 120, growth: 1.4, max: 10, unlock: 1, eff: (l) => `+${l} % de chance de filon des mineurs` },
  E3: { name: 'Équipe', cur: 'or', base: 300, growth: 1.5, max: 10, unlock: 2, eff: (l) => `+${5 * l} % de dégâts des mineurs` },
  E4: { name: 'Expérience', cur: 'cristal', base: 20, growth: 1.6, max: 10, unlock: 3, eff: (l) => `+${15 * l} % de dégâts des mineurs` },
};
// Spec v4 (DECISIONS « Spec v4 »). Options de pioche (A4–A7, B4–B6) et de mineurs (M1–M4).
// after : [code, niveau] requis ; needMiner : au moins un mineur ; monnaie fixe comme le reste.
export const OPTIONS_TAP = {
  A4: { name: 'Critique', cur: 'cuivre', base: 150, growth: 1.4, max: 10, unlock: 0, eff: (l) => `+${2 * l} % de chance critique` },
  A5: { name: 'Multiplicateur critique', cur: 'cuivre', base: 400, growth: 1.5, max: 10, unlock: 0, after: ['A4', 3], eff: (l) => `+${0.25 * l} au multiplicateur critique` },
  A6: { name: 'Autoclick', cur: 'cuivre', base: 1500, growth: 1.4, max: 10, unlock: 0, after: ['A1', 5], eff: (l) => `${(0.5 + 0.1 * l).toFixed(1)} coups/s` },
  A7: { name: 'Voisins', cur: 'cuivre', base: 800, growth: 1.4, max: 10, unlock: 0, after: ['A1', 5], eff: (l) => `${3 * l} % de frapper les voisins` },
  B4: { name: 'Critique II', cur: 'fer', base: 300, growth: 1.5, max: 10, unlock: 1, eff: (l) => `+${3 * l} % critique, +${0.5 * l} multiplicateur` },
  B5: { name: 'Autoclick II', cur: 'fer', base: 600, growth: 1.5, max: 10, unlock: 1, eff: (l) => `+${(0.2 * l).toFixed(1)} coups/s` },
  B6: { name: 'Voisins II', cur: 'fer', base: 900, growth: 1.5, max: 10, unlock: 1, eff: (l) => `+${3 * l} % voisins, diagonales` },
};
export const OPTIONS_MINER = {
  M1: { name: 'Critique mineur', cur: 'cuivre', base: 300, growth: 1.4, max: 10, unlock: 0, needMiner: true, eff: (l) => `+${l} % critique des mineurs` },
  M2: { name: 'Zone mineur', cur: 'cuivre', base: 1000, growth: 1.5, max: 10, unlock: 0, after: ['B3', 1], eff: (l) => `+${2 * l} % de frapper une case voisine` },
  M3: { name: 'Équipe critique', cur: 'fer', base: 500, growth: 1.5, max: 10, unlock: 1, eff: (l) => `+${2 * l} % critique, +${0.5 * l} multiplicateur des mineurs` },
  M4: { name: 'Cadence mineur', cur: 'cuivre', base: 400, growth: 1.4, max: 10, unlock: 0, needMiner: true, eff: (l) => `+${l} % de cadence des mineurs` },
};
// Spec v5 : options originales au thème minage.
export const OPTIONS_ORIG = {
  X1: { name: 'Explosifs', cur: 'cuivre', base: 600, growth: 1.45, max: 10, unlock: 0, after: ['A1', 3], eff: (l) => `Détonation tous les ${Math.max(30, 60 - 5 * l)} coups (2 × dégâts sur 4 cases)` },
  X2: { name: 'Lampe frontale', cur: 'fer', base: 400, growth: 1.45, max: 10, unlock: 1, eff: (l) => `+${(0.25 * l).toFixed(2)} % de chance de trésor` },
  X3: { name: 'Tunnelier', cur: 'or', base: 2500, growth: 1.5, max: 10, unlock: 2, eff: () => "Toutes les 20 s : une ligne frappée (1 dégât par niveau de Pioche I)" },
  X4: { name: 'Chariot', cur: 'cuivre', base: 1000, growth: 1.5, max: 10, unlock: 0, minMiners: 5, eff: (l) => `+${2 * l} % de minerais` },
  X5: { name: 'Galerie', cur: 'fer', base: 1500, growth: 1.6, max: 5, unlock: 1, eff: (l) => `+${10 * l} % de cadence des mineurs` },
  X6: { name: 'Boussole à trésors', cur: 'or', base: 1000, growth: 1.5, max: 10, unlock: 2, eff: (l) => `+${(0.25 * l).toFixed(2)} % de pépite géante et de relique` },
};
// GDD §11 : arbres par type de mineur (T1–T8). needTrained : au moins un mineur formé ; needStage : stade minimal.
export const OPTIONS_TYPE = {
  T1: { name: 'Équipe I', cur: 'cuivre', base: 300, growth: 1.4, max: 10, unlock: 0, after: ['B3', 1], eff: (l) => `+${(0.5 * l).toFixed(1)} % dégâts par mineur de base` },
  T2: { name: 'Équipe II', cur: 'fer', base: 1200, growth: 1.5, max: 10, unlock: 1, eff: (l) => `+${(0.5 * l).toFixed(1)} % dégâts des mineurs de base` },
  T3: { name: 'Forage I', cur: 'cuivre', base: 500, growth: 1.4, max: 10, unlock: 0, needTrained: 'foreur', eff: (l) => `+${5 * l} % dégâts/s des foreurs` },
  T4: { name: 'Forage II', cur: 'fer', base: 2000, growth: 1.5, max: 10, unlock: 1, needTrained: 'foreur', eff: (l) => `+${5 * l} % dégâts/s des foreurs` },
  T5: { name: 'Concentration', cur: 'or', base: 4000, growth: 1.5, max: 5, unlock: 2, needStage: 2, eff: (l) => `+${l} s de Forage` },
  T6: { name: 'Flair I', cur: 'cuivre', base: 400, growth: 1.4, max: 10, unlock: 0, needTrained: 'prospecteur', eff: (l) => `+${(0.5 * l).toFixed(1)} % de chance de trésor` },
  T7: { name: 'Flair II', cur: 'fer', base: 1500, growth: 1.4, max: 10, unlock: 1, needTrained: 'prospecteur', eff: (l) => `+${(0.5 * l).toFixed(1)} % de chance de filon` },
  T8: { name: 'Sonde', cur: 'or', base: 5000, growth: 1.5, max: 5, unlock: 2, needStage: 2, eff: (l) => `+${l} s de Détecteur (à venir)` },
};
export const ALL_UPGRADES = { ...UPGRADES, ...MINER_UPGRADES, ...OPTIONS_TAP, ...OPTIONS_MINER, ...OPTIONS_ORIG, ...OPTIONS_TYPE };

// Arbre de surface (diamants). Effets branchés : 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12. Sonar (11) : visuel, pas encore.
export const SURFACE = [
  { id: 1, name: 'Pioche solide', effect: '+10 % dégâts du tap', cost: 1, branch: 'Pioche', req: null, live: true },
  { id: 2, name: 'Vision profonde', effect: '+5 % chance de filon', cost: 2, branch: 'Pioche', req: 1, live: true },
  { id: 3, name: 'Veine riche', effect: '+10 % de minerais, tous types', cost: 1, branch: 'Économie', req: null, live: true },
  { id: 4, name: 'Démarrage rapide', effect: 'Départ avec 500 cuivre', cost: 2, branch: 'Économie', req: null, live: true },
  { id: 5, name: 'Cuivre abondant', effect: '+20 % de cuivre tiré', cost: 3, branch: 'Économie', req: 4, live: true },
  { id: 6, name: 'Réserve', effect: 'Hors-ligne 12 h au lieu de 8 h', cost: 3, branch: 'Économie', req: null, live: true },
  { id: 7, name: 'Mineurs efficaces', effect: '+10 % dégâts/s des mineurs', cost: 1, branch: 'Mineurs', req: null, live: true },
  { id: 8, name: 'Formation accélérée', effect: '−20 % coût de formation', cost: 3, branch: 'Mineurs', req: 7, live: true },
  { id: 9, name: 'Tunnels', effect: '+20 % de profondeur gagnée', cost: 4, branch: 'Profondeur', req: null, live: true },
  { id: 10, name: 'Diamant veineux', effect: '+10 % de diamants gagnés', cost: 5, branch: 'Profondeur', req: 9, live: true },
  { id: 11, name: 'Sonar', effect: 'Repère les filons de la colonne', cost: 4, branch: 'Pioche', req: 2, live: false },
  { id: 12, name: 'Cœur de mine', effect: '+5 % sur toutes les branches', cost: 8, branch: 'Final', req: 10, live: true },
];

export const PV_BASE = 2280;
export const PRESTIGE_MIN_M = 520;

export function pvMax(depthMeters) {
  return Math.round(PV_BASE * 1.09 ** (depthMeters / 10));
}
export function layerHp(idx) {
  return pvMax(idx * ROW_M);
}

export function nextRandom(state) {
  const a = (state.seed = (state.seed + 0x6d2b79f5) | 0);
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function newRow(state, idx) {
  const row = [];
  for (let c = 0; c < COLS; c++) {
    if (nextRandom(state) < 0.12) { row.push(0); continue; }
    const jitter = 0.8 + 0.4 * nextRandom(state);
    row.push(Math.max(1, Math.round(layerHp(idx) * jitter)));
  }
  return row;
}

export function rebuildRows(state) {
  state.rows = [];
  for (let r = 0; r < VISIBLE_ROWS; r++) state.rows.push(newRow(state, state.rowsCleared));
  // PV max et temps depuis le dernier coup, par case (régénération)
  state.maxRows = state.rows.map((row) => row.slice());
  state.idleRows = state.rows.map((row) => row.map(() => 0));
  // Filon doré (case marquée, ×5 pendant 60 s) et sonar (filon garanti, nœud 11)
  const alive = aliveCells(state);
  state.golden = alive.length ? alive[Math.floor(nextRandom(state) * alive.length)] : null;
  state.sonar = surfaceOwned(state, 11) && alive.length
    ? alive[Math.floor(nextRandom(state) * alive.length)] : null;
  return state;
}

// Garde-fou : un tableau mal formé ou sans case vivante est régénéré (sans toucher à la profondeur).
// Sert au chargement d'une sauvegarde et à chaque tick, pour qu'une grille vide ne reste jamais vide.
export function ensureBoard(state) {
  const ok = Array.isArray(state.rows)
    && state.rows.length === VISIBLE_ROWS
    && state.rows.every((row) => Array.isArray(row) && row.length === COLS && row.every((v) => Number.isFinite(v) && v >= 0));
  const alive = ok && state.rows.some((row) => row.some((v) => v > 0));
  if (ok && alive) return false;
  rebuildRows(state);
  return true;
}

export function createState(seed = SEED0, carry = {}) {
  const state = rebuildRows({
    wallet: { cuivre: 0, fer: 0, or: 0, cristal: 0 },
    up: { A1: 0, A2: 0, B1: 0, B2: 0, B3: 0, C1: 0, C2: 0, D1: 0, D2: 0, E1: 0, E2: 0, E3: 0, E4: 0, A4: 0, A5: 0, A6: 0, A7: 0, B4: 0, B5: 0, B6: 0, M1: 0, M2: 0, M3: 0, M4: 0, T1: 0, T2: 0, T3: 0, T4: 0, T5: 0, T6: 0, T7: 0, T8: 0 },
    miners: 0,
    trained: { foreur: 0, prospecteur: 0 },
    minerAcc: 0,
    totalMined: 0,
    tick: 0,
    seed,
    rowsCleared: 0,
    rows: [],
    crystals: 0,          // diamants de prestige
    maxDepth: 0,
    goals: { dug100: false, drills10: false, p1: false },
    surface: {},
    lastSeen: null,
    goldenLeft: 0,         // secondes restantes de filon doré (×5)
    fervent: 0,            // secondes restantes de Ferveur (+50 % dégâts)
    ferveurCd: 0,          // secondes avant la prochaine Ferveur
    museum: [0, 0, 0, 0],  // fossiles par palier (max 3) : permanent
    gems: [0, 0, 0, 0],    // gemmes par palier (max 0/2/3/3) : permanent
    relics: { tap: 0, miner: 0, filon: 0 }, // reliques de la partie : remises au prestige
    relicDone: false,      // récompense des 6 reliques, une seule fois
    veineLeft: 0,          // secondes restantes de veine dorée (×2)
    stat: { taps: 0, stones: 0, crits: 0, chain: 0, done: {} }, // compteurs de succès (gardés au prestige)
    surch: 0, surchCd: 0,  // boost Surchauffe : autoclick ×2 pendant 10 s, recharge 180 s
    ruee: 0, rueeCd: 0,    // boost Ruée : critique ×2 pendant 20 s, recharge 240 s
    autoAcc: 0,            // accumulateur de l'autoclick
    tunnelT: 20,           // secondes avant le prochain Tunnelier (X3)
    capT: { team: 30, forage: 90, forageLeft: 0 }, // capacités des mineurs (GDD §11), états de partie
    jalon: 0,              // jalons de 50 m déjà réclamés dans cette partie
    dmg100: 0,             // +1 % de dégâts par 100 m (plafond 10), remis au prestige
    ev: { id: null, left: 0 }, // événement de profondeur actif (un seul)
    taupe: null,           // { r, c, t } : taupe à toucher (événement)
    boomCount: 0,          // coups réussis avant la prochaine détonation (X1)
    boomCount: 0,          // coups réussis avant la prochaine détonation (X1)
    ...carry,
  });
  if (state.surface[4]) state.wallet.cuivre += 500;
  return state;
}

export function surfaceOwned(state, id) {
  return !!state.surface[id];
}

export function coreBonus(state) {
  return surfaceOwned(state, 12) ? 1.05 : 1;
}

// Profondeur (m) = tableaux cassés × 5 m, +20 % avec le nœud 9.
export function depthM(state) {
  const bonus = surfaceOwned(state, 9) ? 1.2 : 1;
  return Math.floor(state.rowsCleared * ROW_M * bonus);
}

// 0 à 3 selon la profondeur.
export function palierOf(depth) {
  if (depth >= 500) return 3;
  if (depth >= 200) return 2;
  if (depth >= 50) return 1;
  return 0;
}

// Parts de chaque minerai à la profondeur courante (nœud 5 : +20 % de cuivre, puis normalisé).
export function oreShares(state) {
  const base = TABLE[palierOf(depthM(state))].slice();
  if (surfaceOwned(state, 5)) base[0] *= 1.2;
  const sum = base.reduce((a, b) => a + b, 0);
  return base.map((x) => x / sum);
}

// Multiplicateur de gain : diamants (+10 % chacun), nœud 3, nœud 12.
export function multiplier(state) {
  const surf = surfaceOwned(state, 3) ? 1.1 : 1;
  const veine = state.veineLeft > 0 ? 2 : 1;
  const minBonus = Math.min(0.3, successBonus(state).min + 0.02 * (state.up.X4 || 0) + 0.01 * recordBonusPct(state)); // succès + chariot, plafond +30 %
  return (1 + M.crystalBonus * state.crystals) * surf * coreBonus(state) * veine * (1 + minBonus) * teamSynergy(state);
}

// Dépose un gain en minerais, réparti selon la table (valeur espérée, déterministe).
export function deposit(state, amount) {
  if (!Number.isFinite(amount)) return;   // une valeur non finie n'entre jamais dans le portefeuille
  const shares = oreShares(state);
  const ev = state.ev ? state.ev.id : null;
  ORES.forEach((ore, i) => {
    const evx = (ev === 'filon' && ore === 'fer') || (ev === 'veine' && ore === 'cristal') ? 2 : 1;
    state.wallet[ore] += amount * shares[i] * (1 + collectionBonus(state, i)) * evx;
  });
  state.totalMined += amount;
}

export function filonChance(state) {
  const bonus = surfaceOwned(state, 2) ? 0.05 : 0;
  return Math.min(0.5, 0.02 + 0.01 * state.up.D1 + bonus + 0.01 * state.relics.filon);
}

export function fervor(state) {
  return state.fervent > 0 ? 1.5 : 1;
}

// Chance de filon d'un coup de mineur : moitié de la chance du tap, +1 % par niveau E2,
// doublée pour la part de prospecteurs.
export function minerFilonChance(state) {
  const prosp = state.miners > 0 ? state.trained.prospecteur / state.miners : 0;
  return 0.5 * filonChance(state) * (1 + prosp) + 0.01 * state.up.E2 + 0.005 * (state.up.T7 || 0);
}

export function tapPower(state) {
  const base = 1 + state.up.A1 + 5 * state.up.B1 + 25 * state.up.C1 + 100 * state.up.D2;
  return Math.max(1, Math.round(base * (surfaceOwned(state, 1) ? 1.1 : 1) * coreBonus(state) * fervor(state) * (1 + 0.01 * state.relics.tap) * (1 + successBonus(state).dmg) * (1 + 0.01 * Math.min(10, state.dmg100 || 0))));
}

// Creuse (r, c). Chaque point de dégât dépose des minerais. Pépite à la destruction.
export function dig(state, r, c, power, { tap = false, luckBoost = 1 } = {}) {
  const row = state.rows[r];
  if (!row || row[c] <= 0) return { hit: 0, gain: 0, filon: false, rowDone: false, pepite: 0, treasure: null };
  const hit = Math.min(power, row[c]);
  row[c] -= hit;
  if (state.idleRows) state.idleRows[r][c] = 0;
  let gain = hit * multiplier(state);
  let filon = false;
  const isSonar = !!state.sonar && state.sonar.r === r && state.sonar.c === c;
  const fChance = tap ? filonChance(state) : luckBoost > 0 ? minerFilonChance(state) : 0;
  if (fChance > 0 && (isSonar || nextRandom(state) < fChance)) {
    gain *= 10;
    filon = true;
  }
  // Filon doré : toucher la case ★ (même si elle casse) donne 60 s de ×5.
  if (tap && state.golden && state.golden.r === r && state.golden.c === c) {
    state.goldenLeft = 60;
    state.golden = null;
  }
  // Une case morte ne garde pas ses marqueurs (sinon marqueur inatteignable).
  if (row[c] <= 0) {
    if (state.golden && state.golden.r === r && state.golden.c === c) state.golden = null;
    if (state.sonar && state.sonar.r === r && state.sonar.c === c) state.sonar = null;
  }
  if (state.goldenLeft > 0) gain *= 5;
  if (row[c] <= 0) state.stat.stones += 1;
  let pepite = 0;
  if (row[c] <= 0) {
    pepite = layerHp(state.rowsCleared) * 0.5 * multiplier(state);
    gain += pepite;
  }
  deposit(state, gain);
  // Trésor : tiré une fois par caillou détruit, après la pépite.
  let treasure = null;
  if (row[c] <= 0) {
    const pal = palierOf(depthM(state));
    const kind = rollTreasure(state, pal);
    if (kind) treasure = applyTreasure(state, kind, pal);
  }
  let rowDone = false;
  if (state.rows.every((rw) => rw.every((hp) => hp <= 0))) {
    state.rowsCleared += 1;
    if (state.ev && state.ev.id === 'geode') { state.rowsCleared += 1; endEvent(state); } // géode : ce tableau compte pour 2
    if (nextRandom(state) < Math.min(0.10, 0.005 * state.trained.foreur)) state.rowsCleared += 1; // tableau bonus des foreurs (+5 m)
    rebuildRows(state);
    rowDone = true;
    rollEvent(state);
  }
  return { hit, gain, filon, rowDone, pepite, treasure };
}

export function aliveCells(state) {
  const out = [];
  state.rows.forEach((row, r) => row.forEach((hp, c) => { if (hp > 0) out.push({ r, c }); }));
  return out;
}

// Mineurs : chacun frappe à `dps`. Spécialisations : foreur ×1,5, prospecteur ×0,8.
export function untrainedMiners(state) {
  return Math.max(0, state.miners - state.trained.foreur - state.trained.prospecteur);
}
export function minerDps(state) {
  const perMiner = 1 + state.up.A2 + 5 * state.up.B2 + 25 * state.up.C2;
  const surf = surfaceOwned(state, 7) ? 1.1 : 1;
  const t = state.trained;
  const capMul = minerCapMultiplier(state);
  const weight = untrainedMiners(state) + t.foreur * M.spec.weights.foreur * capMul.foreur + t.prospecteur * M.spec.weights.prospecteur;
  const passive = minerPassive(state);
  const cadence = 1 + 0.05 * state.up.E1;
  const team = (1 + 0.05 * state.up.E3) * (1 + 0.15 * state.up.E4);
  const o = optEffects(state);
  const crit = 1 + o.mineCrit * (o.mineCritMult - 1);      // dégâts moyens attendus (déterministe)
  return passive * weight * perMiner * surf * cadence * (1 + o.mineCadence) * team * crit * (1 + o.mineZone) * coreBonus(state) * fervor(state) * (1 + 0.01 * state.relics.miner) * (1 + successBonus(state).mdmg) * (state.ev && state.ev.id === 'source' ? 1.5 : 1);
}

export function upgradeCost(state, code) {
  const u = ALL_UPGRADES[code];
  const lvl = state.up[code];
  const discount = code === 'B3' || code.startsWith('C3') ? (surfaceOwned(state, 8) ? 0.8 : 1) : 1;
  return Math.ceil(u.base * u.growth ** lvl * discount);
}

export function palierUnlocked(state, code) {
  const u = ALL_UPGRADES[code];
  if (palierOf(depthM(state)) < u.unlock) return false;
  if (u.after && state.up[u.after[0]] < u.after[1]) return false;
  if (u.needMiner && state.miners < 1) return false;
  if (u.minMiners && state.miners < u.minMiners) return false;
  if (u.needTrained && state.trained[u.needTrained] < 1) return false;
  if (u.needStage && minerStage(state) < u.needStage) return false;
  return true;
}

// Milestones : niveau 10 ×2, 25 ×4, 50 ×8, 100 ×16 sur l'effet de l'option.
export function milestone(level) {
  return 2 ** [10, 25, 50, 100].filter((t) => level >= t).length;
}

// Achat multiple (×1, ×10, max) : même monnaie, même plafond, même déblocage qu'un achat simple.
export function buyUpgradeN(state, code, n) {
  const limit = n === 'max' ? Infinity : n;
  let bought = 0;
  while (bought < limit && buyUpgrade(state, code)) bought += 1;
  return bought;
}
// Plan d'achat : coût total pour n niveaux, et combien sont payables avec le portefeuille.
export function upgradePlan(state, code, n) {
  const u = ALL_UPGRADES[code];
  const lvl0 = state.up[code] || 0;
  const disc = (code === 'B3' || code.startsWith('C3')) && surfaceOwned(state, 8) ? 0.8 : 1;
  const remaining = Math.max(0, u.max - lvl0);
  const wanted = n === 'max' ? remaining : Math.min(n, remaining);
  let budget = Number.isFinite(state.wallet[u.cur]) ? state.wallet[u.cur] : 0;
  let totalAll = 0, totalAff = 0, affordable = 0, broke = false;
  for (let i = 0; i < wanted; i++) {
    const c = Math.ceil(u.base * u.growth ** (lvl0 + i) * disc);
    totalAll += c;
    if (!broke && budget >= c) { budget -= c; totalAff += c; affordable += 1; } else broke = true;
  }
  return { wanted, affordable, totalAll, totalAff };
}
export function buyUpgrade(state, code) {
  const u = ALL_UPGRADES[code];
  if (!u || state.up[code] >= u.max || !palierUnlocked(state, code)) return false;
  const cost = upgradeCost(state, code);
  if (!Number.isFinite(state.wallet[u.cur]) || state.wallet[u.cur] < cost) return false;
  state.wallet[u.cur] -= cost;
  state.up[code] += 1;
  return true;
}

export function minerCost(n) {
  return Math.ceil(M.mineur.cost * M.mineur.growth ** n);
}
export function buyMiner(state) {
  const cost = minerCost(state.miners);
  if (!Number.isFinite(state.wallet.cuivre) || state.wallet.cuivre < cost) return false;
  state.wallet.cuivre -= cost;
  state.miners += 1;
  return true;
}

// Spécialisation (C3) : un mineur libre, niveau 5 de mineur I (A2), formation B3 faite, palier P2.
export function specCost(state) {
  return Math.ceil(M.spec.cost * (surfaceOwned(state, 8) ? 0.8 : 1));
}
export function canSpecialize(state) {
  return state.up.B3 >= 1 && state.up.A2 >= M.train.level && untrainedMiners(state) > 0 && palierOf(depthM(state)) >= 2;
}
export function buySpec(state, spec) {
  if (!(spec in M.spec.weights) || !canSpecialize(state)) return false;
  const cost = specCost(state);
  if (!Number.isFinite(state.wallet.or) || state.wallet.or < cost) return false;
  state.wallet.or -= cost;
  state.trained[spec] += 1;
  return true;
}

export function buySurface(state, id) {
  const node = SURFACE.find((n) => n.id === id);
  if (!node || surfaceOwned(state, id)) return false;
  if (node.req && !surfaceOwned(state, node.req)) return false;
  if (state.crystals < node.cost) return false;
  state.crystals -= node.cost;
  state.surface[id] = true;
  return true;
}

export const GOALS = [
  { id: 'dug100', label: 'Miner 100 minerais', test: (s) => s.totalMined >= 100 },
  { id: 'drills10', label: 'Avoir 10 mineurs', test: (s) => s.miners >= 10 },
  { id: 'p1', label: 'Atteindre P1 (50 m)', test: (s) => depthM(s) >= 50 },
];

export function checkGoals(state) {
  const claimed = [];
  for (const g of GOALS) {
    if (state.goals[g.id] || !g.test(state)) continue;
    state.goals[g.id] = true;
    deposit(state, Math.max(10, M.goalRewardSec * minerDps(state)));
    claimed.push(g.id);
  }
  return claimed;
}

// Un pas fixe de 100 ms : les mineurs frappent des cases vivantes au hasard.
export const FERVEUR = { duration: 30, cooldown: 300 };

export function boostActive(state) {
  return state.fervent > 0 || state.surch > 0 || state.ruee > 0;
}
export function activateSurch(state) {
  if (boostActive(state) || state.surchCd > 0) return false;
  state.surch = 10; state.surchCd = 180;
  return true;
}
export function activateRuee(state) {
  if (boostActive(state) || state.rueeCd > 0) return false;
  state.ruee = 20; state.rueeCd = 240;
  return true;
}
export function activateFerveur(state) {
  if (boostActive(state) || state.ferveurCd > 0) return false;
  state.fervent = FERVEUR.duration;
  state.ferveurCd = FERVEUR.cooldown;
  return true;
}

// Régénération : après 10 s sans coup, +5 % des PV max par seconde.
function regen(state) {
  if (!state.maxRows) return;
  for (let r = 0; r < state.rows.length; r++) {
    for (let c = 0; c < COLS; c++) {
      const hp = state.rows[r][c];
      const max = state.maxRows[r][c];
      if (hp <= 0 || hp >= max) { state.idleRows[r][c] = 0; continue; }
      state.idleRows[r][c] += TICK_SEC;
      if (state.idleRows[r][c] >= 10) state.rows[r][c] = Math.min(max, hp + max * 0.05 * TICK_SEC);
    }
  }
}

// ---- Trésors sous les cailloux (DECISIONS : « Trésors sous les cailloux ») ----
// Tirage par caillou détruit, selon le palier. Le reste (« rien ») complète chaque ligne à 100 %.
export const TREASURE_TABLE = [
  { fossile: 0.04, bourse: 0.01 },
  { fossile: 0.03, gemme: 0.02, geode: 0.01, bourse: 0.02, coffre: 0.01, rune: 0.01 },
  { fossile: 0.03, gemme: 0.02, geode: 0.02, bourse: 0.02, coffre: 0.02, 'pepite-geante': 0.005, rune: 0.02, relique: 0.015 },
  { fossile: 0.02, gemme: 0.02, geode: 0.02, bourse: 0.02, coffre: 0.02, 'pepite-geante': 0.005, rune: 0.02, relique: 0.035 },
];
export const TREASURE_ORDER = ['fossile', 'gemme', 'geode', 'bourse', 'coffre', 'pepite-geante', 'rune', 'relique'];
export const GEM_SLOTS = [0, 2, 3, 3];
export const MUSEUM_SLOTS = 3;
export const RELIC_MAX = 6;
export const RUNE_S = 30;
export const RELIC_KINDS = ['tap', 'miner', 'filon'];
export const RELIC_LABEL = { tap: 'dégâts du tap', miner: 'dégâts des mineurs', filon: 'chance de filon' };

export function rollTreasure(state, pal, noNothing = false) {
  const t = { ...TREASURE_TABLE[pal] };
  const boussole = 0.0025 * (state.up.X6 || 0);
  if (boussole) { if (t['pepite-geante']) t['pepite-geante'] += boussole; if (t.relique) t.relique += boussole; }
  const sum = Object.values(t).reduce((a, b) => a + b, 0);
  const lampe = 0.0025 * (state.up.X2 || 0) + 0.005 * (state.up.T6 || 0);   // lampe et Flair I : chance totale, répartie au prorata
  if (t.geode) t.geode += Math.min(0.1, 0.01 * state.trained.prospecteur);   // géodes : +1 % par prospecteur, plafond 10 %
  const factor = (sum + lampe) / sum;
  const total = sum * factor;
  // noNothing : tirage parmi les trésors seuls (jalons, GDD §10)
  let x = nextRandom(state) * (noNothing ? total : 1);
  for (const k of TREASURE_ORDER) {
    const p = (t[k] || 0) * factor;
    if (x < p) return k;
    x -= p;
  }
  return null;
}

// Effet immédiat d'un trésor. Doublons de fossile ou gemme : 50 minerais du palier ; relique au-delà de 6 : 100.
export function applyTreasure(state, kind, pal) {
  const ore = ORES[pal];
  const pv = layerHp(state.rowsCleared);
  const ev = { kind, pal, dup: false, text: '' };
  if (kind === 'fossile') {
    if (state.museum[pal] < MUSEUM_SLOTS) { state.museum[pal] += 1; ev.text = 'Fossile !'; }
    else { state.wallet[ore] += 50; ev.dup = true; ev.text = 'Fossile en double'; }
  } else if (kind === 'gemme') {
    if (state.gems[pal] < GEM_SLOTS[pal]) { state.gems[pal] += 1; ev.text = 'Gemme !'; }
    else { state.wallet[ore] += 50; ev.dup = true; ev.text = 'Gemme en double'; }
  } else if (kind === 'geode') {
    state.wallet[ore] += 100; ev.text = 'Géode : +100';
  } else if (kind === 'bourse') {
    state.wallet[ore] += 0.5 * pv; ev.text = 'Bourse !';
  } else if (kind === 'coffre') {
    deposit(state, 2 * pv); ev.text = 'Coffre !';
  } else if (kind === 'pepite-geante') {
    deposit(state, 5 * pv); ev.text = 'Pépite géante !';
  } else if (kind === 'rune') {
    state.veineLeft = RUNE_S; ev.text = 'Rune : ×2 !';
  } else if (kind === 'relique') {
    const total = RELIC_KINDS.reduce((a, k) => a + state.relics[k], 0);
    if (total >= RELIC_MAX) { state.wallet[ore] += 100; ev.dup = true; ev.text = 'Relique en double'; }
    else {
      // Choix automatique : la catégorie la moins fournie (à confirmer par le game designer).
      const k = RELIC_KINDS.reduce((best, x) => (state.relics[x] < state.relics[best] ? x : best), RELIC_KINDS[0]);
      state.relics[k] += 1;
      ev.text = `Relique : ${RELIC_LABEL[k]}`;
      if (total + 1 === RELIC_MAX && !state.relicDone) { state.relicDone = true; state.crystals += 3; ev.text += ' · 3 diamants !'; }
    }
  }
  return ev;
}

// Bonus de collection pour un minerai (index i) : musée complet +5 %, gemmes +1 % par gemme (max 8 %), plafond +20 %.
export function collectionBonus(state, i) {
  const museum = state.museum[i] >= MUSEUM_SLOTS ? 0.05 : 0;
  const gems = Math.min(8, state.gems.reduce((a, b) => a + b, 0)) * 0.01;
  return Math.min(0.2, museum + gems);
}

// ---- Succès (spec v4 §4) : bonus permanents, gardés au prestige ----
export const SUCCESS = [
  { id: 'premier', test: (s) => s.stat.taps >= 100, bonus: { dmg: 0.01 } },
  { id: 'casseur', test: (s) => s.stat.stones >= 1000, bonus: { min: 0.02 } },
  { id: 'critique', test: (s) => s.stat.crits >= 500, bonus: { crit: 0.01 } },
  { id: 'chaine', test: (s) => s.stat.chain >= 100, bonus: { neigh: 0.01 } },
  { id: 'equipe', test: (s) => s.miners >= 10, bonus: { mdmg: 0.02 } },
  { id: 'p1', test: (s) => s.maxDepth >= 50, bonus: { min: 0.03 } },
  { id: 'p2', test: (s) => s.maxDepth >= 200, bonus: { min: 0.03 } },
  { id: 'p3', test: (s) => s.maxDepth >= 500, bonus: { min: 0.03 } },
];
export function successBonus(state) {
  const b = { dmg: 0, min: 0, crit: 0, neigh: 0, mdmg: 0 };
  for (const s of SUCCESS) if (state.stat.done[s.id]) for (const k of Object.keys(s.bonus)) b[k] += s.bonus[k];
  b.min = Math.min(0.15, b.min);   // plafond +15 % minerais
  b.dmg = Math.min(0.10, b.dmg);   // plafond +10 % dégâts
  return b;
}
export function checkSuccess(state) {
  for (const s of SUCCESS) if (!state.stat.done[s.id] && s.test(state)) state.stat.done[s.id] = true;
}

// Effets calculés une fois par action : critiques, autoclick, voisins, explosifs, mineurs.
export const ORTHO = [[-1, 0], [1, 0], [0, -1], [0, 1]];
export const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
export function optEffects(state) {
  const u = state.up;
  const m = (c) => milestone(u[c] || 0);
  const sb = successBonus(state);
  const critChance = Math.min(0.5, 0.05 + 0.02 * u.A4 * m('A4') + 0.03 * u.B4 * m('B4') + sb.crit);
  let critMult = 2 + 0.25 * u.A5 * m('A5') + 0.5 * u.B4 * m('B4');
  if (state.ruee > 0) critMult *= 2;                       // Ruée
  let autoRate = u.A6 > 0 ? 0.5 + 0.1 * u.A6 * m('A6') + 0.2 * u.B5 * m('B5') : 0;
  autoRate = Math.min(3.5, autoRate);                      // plafond de cadence
  if (state.surch > 0) autoRate *= 2;                      // Surchauffe
  const neighChance = Math.min(0.6, 0.03 * u.A7 * m('A7') + 0.03 * u.B6 * m('B6') + sb.neigh);
  return {
    critChance, critMult, autoRate, neighChance,
    diag: u.B6 > 0,
    mineCrit: Math.min(0.5, 0.03 + 0.01 * u.M1 * m('M1') + 0.02 * u.M3 * m('M3')),
    mineCritMult: 2 + 0.5 * u.M3 * m('M3'),
    mineZone: 0.02 * u.M2 * m('M2'),
    mineCadence: 0.01 * u.M4 * m('M4') + 0.1 * (u.X5 || 0),
    boomEvery: Math.max(30, 60 - 5 * (u.X1 || 0)),
  };
}

// Un coup du joueur (ou de l'autoclick) : critique, voisins, explosifs. Cases cassées : rien.
export function performTap(state, r, c) {
  const o = optEffects(state);
  let power = tapPower(state);
  let crit = false;
  if (nextRandom(state) < o.critChance) {
    crit = true;
    power = Math.max(1, Math.round(power * o.critMult));
    state.stat.crits += 1;
  }
  const res = dig(state, r, c, power, { tap: true });
  res.crit = crit;
  res.neigh = [];
  res.treasures = res.treasure ? [res.treasure] : [];
  if (state.taupe && state.taupe.r === r && state.taupe.c === c) {   // taupe : 5 × PV max de minerais
    deposit(state, 5 * layerHp(state.rowsCleared));
    res.taupe = true;
    endEvent(state);
  }
  if (res.hit <= 0) return res;                           // case déjà cassée : rien
  state.stat.taps += 1;
  // Voisins (4 cases, 8 avec B6), chance par case, même dégât
  if (o.neighChance > 0) {
    for (const [dr, dc] of o.diag ? [...ORTHO, ...DIAG] : ORTHO) {
      if (nextRandom(state) >= o.neighChance) continue;
      const hit = strike(state, r + dr, c + dc, power, res);
      if (hit) { res.neigh.push(hit); state.stat.chain += 1; }
    }
  }
  // Explosifs (X1) : tous les N coups réussis, 2 × dégâts sur les 4 cases voisines
  state.boomCount = (state.boomCount || 0) + 1;
  if (state.boomCount >= o.boomEvery) {
    state.boomCount = 0;
    for (const [dr, dc] of ORTHO) {
      const hit = strike(state, r + dr, c + dc, power * 2, res);
      if (hit) { hit.boom = true; res.neigh.push(hit); state.stat.chain += 1; }
    }
  }
  return res;
}

// Frappe une case voisine. Renvoie {r,c,dmg} si quelque chose a été touché.
function strike(state, r, c, power, res) {
  if (r < 0 || c < 0 || c >= COLS || r >= state.rows.length) return null;
  const d = dig(state, r, c, power, { tap: true });
  if (d.gain) res.gain += d.gain;
  if (d.rowDone) res.rowDone = true;
  if (d.pepite) res.pepite = (res.pepite || 0) + d.pepite;
  if (d.treasure) res.treasures.push(d.treasure);
  if (d.hit <= 0) return null;
  return { r, c, dmg: d.hit, filon: d.filon, crit: false, boom: false };
}

// ---- Types de mineurs (GDD §11) : passifs, actives automatiques, synergies ----
export function minerPassive(state) {
  const u = state.up, m = (c) => milestone(u[c] || 0);
  const untr = untrainedMiners(state);
  const team = Math.min(0.15, 0.005 * Math.max(0, untr - 1)) + 0.005 * (u.T1 * m('T1') + u.T2 * m('T2'));
  const binome = state.trained.foreur >= 5 && state.trained.prospecteur >= 5 ? 0.10 : 0;   // synergie Binôme
  return 1 + team + binome;
}
export function minerCapMultiplier(state) {
  const u = state.up, m = (c) => milestone(u[c] || 0);
  const fmul = 1 + 0.05 * u.T3 * m('T3') + 0.05 * u.T4 * m('T4');
  return { foreur: fmul * (state.capT && state.capT.forageLeft > 0 ? 2 : 1) };   // Forage : ×2 pendant sa durée
}
// Équipe complète (5 de base, 5 foreurs, 5 prospecteurs) : +5 % de minerais.
export function teamSynergy(state) {
  const t = state.trained, untr = untrainedMiners(state);
  return untr >= 5 && t.foreur >= 5 && t.prospecteur >= 5 ? 1.05 : 1;
}
// Actives automatiques (stade 2 et plus) : Coup d'équipe et Forage. Le Détecteur n'a pas d'effet pour l'instant.
export function tickCapacities(state) {
  const out = [];
  if (!state.capT || state.miners < 1) return out;
  const stage = minerStage(state);
  if (stage < 2) return out;
  const cap = state.capT;
  // Forage : durée puis recharge (90 s)
  if (cap.forageLeft > 0) cap.forageLeft = Math.max(0, cap.forageLeft - TICK_SEC);
  else {
    cap.forage -= TICK_SEC;
    if (cap.forage <= 0) {
      cap.forageLeft = (stage >= 3 ? 20 : 15) + (state.up.T5 || 0);
      cap.forage = 90;
    }
  }
  // Coup d'équipe : 3 coups sur une case (stade 2), recharge 30 s ; 25 s au stade 3 ; ligne de 4 au stade 4
  cap.team -= TICK_SEC;
  if (cap.team <= 0) {
    cap.team = stage >= 3 ? 25 : 30;
    const power = tapPower(state);
    if (stage >= 4) {
      const ri = Math.floor(nextRandom(state) * state.rows.length);
      const start = Math.floor(nextRandom(state) * (COLS - 3));
      for (let c = start; c < start + 4; c++) {
        if (!state.rows[ri] || state.rows[ri][c] <= 0) continue;
        const d = dig(state, ri, c, power, { tap: true });
        if (d.hit > 0) out.push({ r: ri, c, dmg: d.hit, filon: d.filon, crit: false, auto: true });
      }
    } else {
      const alive = aliveCells(state);
      if (alive.length) {
        const p = alive[Math.floor(nextRandom(state) * alive.length)];
        for (let k = 0; k < 3; k++) {
          const d = dig(state, p.r, p.c, power, { tap: true });
          if (d.hit > 0) out.push({ r: p.r, c: p.c, dmg: d.hit, filon: d.filon, crit: false, auto: true });
        }
      }
    }
  }
  return out;
}

// ---- Profondeur : couches, jalons, événements (GDD §10) ----
export const LAYERS = [
  { from: 0, name: 'Terre arable' },
  { from: 50, name: 'Argile et grès' },
  { from: 200, name: 'Calcaire karstique' },
  { from: 500, name: 'Cristal profond' },
];
export const SUB_NAMES = ['Terre brune', 'Argile rouge', 'Grès ocre', 'Strates blanches', 'Sable gris', 'Schiste noir', 'Marne bleue', 'Calcaire crème', 'Craie pâle', 'Gypse', 'Basalte', 'Obsidienne'];
// Couche, sous-couche (une par 50 m), prochaine couche et distance.
export function layerInfo(depth) {
  let cur = LAYERS[0];
  for (const L of LAYERS) if (depth >= L.from) cur = L;
  const k = Math.floor(depth / 50);
  const nextL = LAYERS.find((L) => L.from > depth);
  return {
    layer: cur.name,
    sub: SUB_NAMES[k % SUB_NAMES.length],
    nextLayer: nextL ? nextL.name : null,
    nextM: nextL ? nextL.from - depth : null,
    nextMilestone: (k + 1) * 50,
  };
}
// Record : +1 % de minerais par 50 m au-delà de 500 m, plafond +10 %.
export function recordBonusPct(state) {
  return Math.min(10, Math.floor(Math.max(0, state.maxDepth - 500) / 50));
}
// Jalon de 50 m : 60 s de production des mineurs + un trésor garanti (sans « Rien »).
// Tous les 100 m : +1 % de dégâts permanent dans la partie (plafond +10 %).
export function claimMilestone(state, m) {
  const pal = palierOf(m);
  deposit(state, minerDps(state) * 60);
  if (m % 100 === 0) state.dmg100 = Math.min(10, (state.dmg100 || 0) + 1);
  const kind = rollTreasure(state, pal, true);
  const treasure = kind ? applyTreasure(state, kind, pal) : null;
  return { m, dmg100: m % 100 === 0, treasure };
}
// Événements rares (GDD §10) : un seul à la fois, tirés à chaque tableau cassé.
export const EVENTS = {
  eboulement: { pal: 1, chance: 0.03, dur: 10, name: 'Éboulement' },
  filon: { pal: 1, chance: 0.02, dur: 30, name: 'Filon de fer' },
  source: { pal: 2, chance: 0.015, dur: 60, name: 'Source souterraine' },
  taupe: { pal: 2, chance: 0.01, dur: 5, name: 'Taupe' },
  veine: { pal: 3, chance: 0.01, dur: 45, name: 'Veine de cristal' },
  geode: { pal: 3, chance: 0.005, dur: 0, name: 'Géode géante' },
};
const EVENT_ORDER = ['eboulement', 'filon', 'source', 'taupe', 'veine', 'geode'];
export function endEvent(state) {
  state.ev = { id: null, left: 0 };
  state.taupe = null;
}
export function rollEvent(state) {
  if (state.ev && state.ev.id) return null;
  const pal = palierOf(depthM(state));
  for (const id of EVENT_ORDER) {
    const e = EVENTS[id];
    if (pal < e.pal) continue;
    if (nextRandom(state) < e.chance) { startEvent(state, id); return id; }
  }
  return null;
}
function startEvent(state, id) {
  const e = EVENTS[id];
  state.ev = { id, left: e.dur };
  if (id === 'eboulement') {
    // PV des cailloux de la grille +30 %, sans minerai ajouté
    for (const row of state.rows) for (let c = 0; c < row.length; c++) if (row[c] > 0) row[c] = Math.ceil(row[c] * 1.3);
  }
  if (id === 'taupe') {
    const alive = aliveCells(state);
    if (alive.length) {
      const p = alive[Math.floor(nextRandom(state) * alive.length)];
      state.taupe = { r: p.r, c: p.c, t: e.dur };
    } else endEvent(state);
  }
}
export function tickEvent(state) {
  if (!state.ev || !state.ev.id || state.ev.id === 'geode') return;   // la géode finit au tableau suivant
  state.ev.left = Math.max(0, state.ev.left - TICK_SEC);
  if (state.ev.left <= 0) endEvent(state);
}

export function tick(state) {
  ensureBoard(state);
  state.tick += 1;
  let rowsDone = 0;
  const pepites = [];
  const dt = TICK_SEC;
  state.goldenLeft = Math.max(0, state.goldenLeft - dt);
  state.fervent = Math.max(0, state.fervent - dt);
  state.ferveurCd = Math.max(0, state.ferveurCd - dt);
  state.veineLeft = Math.max(0, state.veineLeft - dt);
  state.surch = Math.max(0, state.surch - dt); state.surchCd = Math.max(0, state.surchCd - dt);
  state.ruee = Math.max(0, state.ruee - dt); state.rueeCd = Math.max(0, state.rueeCd - dt);
  regen(state);
  state.minerAcc += minerDps(state) * TICK_SEC;
  const hits = [];
  const treasures = [];
  while (state.minerAcc >= 1 - 1e-9) {
    const alive = aliveCells(state);
    if (!alive.length) break;
    const p = alive[Math.floor(nextRandom(state) * alive.length)];
    // Dégâts groupés : un coup prend tout le dégât disponible, plafonné aux PV restants (perf : pas un coup par PV)
    const take = Math.max(1, Math.min(Math.floor(state.minerAcc + 1e-9), state.rows[p.r][p.c]));
    state.minerAcc -= take;
    const r = dig(state, p.r, p.c, take, { luckBoost: 1 });
    hits.push({ r: p.r, c: p.c, dmg: r.hit, filon: r.filon, variant: pickVariant(state) });
    if (r.rowDone) rowsDone += 1;
    if (r.pepite) pepites.push(r.pepite);
    if (r.treasure) treasures.push(r.treasure);
  }
  // Autoclick (A6, B5, boost Surchauffe) : coups du joueur sur des cases vivantes
  const opt = optEffects(state);
  state.autoAcc = (state.autoAcc || 0) + opt.autoRate * TICK_SEC;
  const alive = state.autoAcc >= 1 - 1e-9 ? aliveCells(state) : [];
  while (state.autoAcc >= 1 - 1e-9) {
    state.autoAcc -= 1;
    if (!alive.length) break;
    const p = alive[Math.floor(nextRandom(state) * alive.length)];
    const res = performTap(state, p.r, p.c);
    hits.push({ r: p.r, c: p.c, dmg: res.hit, filon: res.filon, crit: res.crit, auto: true });
    if (res.rowDone) rowsDone += 1;
    if (res.pepite) pepites.push(res.pepite);
    for (const t of res.treasures) treasures.push(t);
  }
  // Tunnelier (X3) : toutes les 20 s, une ligne frappée pour 1 dégât par niveau de Pioche I
  if ((state.up.X3 || 0) > 0) {
    state.tunnelT = (state.tunnelT ?? 20) - TICK_SEC;
    if (state.tunnelT <= 0) {
      state.tunnelT = 20;
      const ri = Math.floor(nextRandom(state) * state.rows.length);
      const dmg = Math.max(1, state.up.A1);
      for (let c = 0; c < COLS; c++) {
        if (!state.rows[ri] || state.rows[ri][c] <= 0) continue;
        const d = dig(state, ri, c, dmg, { tap: false });
        state.stat.taps += 1; state.stat.chain += 1;
        if (d.hit > 0) hits.push({ r: ri, c, dmg: d.hit, filon: false, crit: false, auto: true });
        if (d.rowDone) rowsDone += 1;
        if (d.treasure) treasures.push(d.treasure);
      }
    }
  }
  state.maxDepth = Math.max(state.maxDepth, depthM(state));
  // Jalons : chaque 50 m atteint dans cette partie
  const jalons = [];
  const jal = Math.floor(depthM(state) / 50);
  while (state.jalon < jal) { state.jalon += 1; jalons.push(claimMilestone(state, state.jalon * 50)); }
  tickEvent(state);
  hits.push(...tickCapacities(state));
  if (state.taupe) { state.taupe.t -= TICK_SEC; if (state.taupe.t <= 0) endEvent(state); }
  checkSuccess(state);
  const goals = checkGoals(state);
  return { rowsDone, goals, pepites, hits, treasures, jalons };
}

export function applyAction(state, action) {
  switch (action.type) {
    case 'tap': {
      const r = Math.floor(action.cell / COLS);
      const c = action.cell % COLS;
      return performTap(state, r, c);
    }
    case 'buyUpgrade': return { bought: buyUpgrade(state, action.code) };
    case 'buyMiner': return { bought: buyMiner(state) };
    case 'buySpec': return { bought: buySpec(state, action.spec) };
    case 'buySurface': return { bought: buySurface(state, action.id) };
    case 'buyUpgradeN': return { bought: buyUpgradeN(state, action.code, action.n) };
    case 'surch': return { bought: activateSurch(state) };
    case 'ruee': return { bought: activateRuee(state) };
    case 'ferveur': return { bought: activateFerveur(state) };
    default: return {};
  }
}

export function crystalsFor(depth) {
  return Math.floor(Math.sqrt(depth / M.crystalUnitM));
}
export function prestigePreview(state) {
  const depth = Math.max(state.maxDepth, depthM(state));
  const bonus = surfaceOwned(state, 10) ? 1.1 : 1;
  const total = Math.floor(crystalsFor(depth) * bonus);
  return { depth, total, gain: total, allowed: depth >= PRESTIGE_MIN_M };   // gain = diamants de cette remontée
}

// Remontée : garde diamants, arbre, objectifs, profondeur max. Mineurs et améliorations repartent.
export function prestige(state) {
  const p = prestigePreview(state);
  if (!p.allowed) return null;
  const next = createState(state.seed, {
    crystals: state.crystals + p.total,   // le solde existant (diamants dépensés compris) reste ; on ajoute seulement le gain
    maxDepth: p.depth,
    goals: state.goals,
    surface: state.surface,
    lastSeen: state.lastSeen,
    museum: state.museum,
    gems: state.gems,
    relicDone: state.relicDone,
    stat: state.stat,
  });
  return { state: next, gain: p.gain };
}

// M7 : hors-ligne, les mineurs produisent selon la table, plafonné à 8 h (12 h avec le nœud 6).
export function offline(state, elapsedMs) {
  const cap = surfaceOwned(state, 6) ? 12 * 3600 : M.offlineCapSec;
  const sec = Math.min(Math.max(0, elapsedMs) / 1000, cap);
  const produced = minerDps(state) * sec * multiplier(state);
  deposit(state, produced);
  state.maxDepth = Math.max(state.maxDepth, depthM(state));
  return { sec, produced };
}

// Skins des mineurs (GDD §9) : score = somme des niveaux de toutes les améliorations de mineurs.
const MINER_SCORE_CODES = ['A2', 'B2', 'C2', 'M1', 'M2', 'M3', 'M4', 'X4', 'X5', 'E1', 'E2', 'E3', 'E4'];
export function minerScore(state) {
  return MINER_SCORE_CODES.reduce((a, c) => a + (state.up[c] || 0), 0);
}
// Stade 0 à 4 : seuils 10, 25, 50, 100 (mêmes que les milestones, à la somme près).
export function minerStage(state) {
  const s = minerScore(state);
  if (s >= 100) return 4;
  if (s >= 50) return 3;
  if (s >= 25) return 2;
  if (s >= 10) return 1;
  return 0;
}
// Variante d'un coup de mineur, tirée selon la répartition libres / foreurs / prospecteurs.
export function pickVariant(state) {
  const u = untrainedMiners(state), f = state.trained.foreur, p = state.trained.prospecteur;
  const total = u + f + p;
  if (total <= 0) return 'base';
  const x = nextRandom(state) * total;
  return x < u ? 'base' : x < u + f ? 'foreur' : 'prospecteur';
}
