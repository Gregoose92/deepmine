// Sauvegarde versionnée (ARCHITECTURE §7). Une migration par version, en chaîne.
import { rebuildRows, ensureBoard, SEED0 } from '../core/game.js';

export const SAVE_VERSION = 13;
export const SAVE_KEY = 'deepmine';

// migrations[v] transforme un document de version v en version v+1.
// v1 : une seule colonne. v2 : grille de cailloux. v3 : pioche, convoyeurs, cristaux, objectifs, lastSeen (M1-M8).
export const migrations = {
  12: (d) => ({
    saveVersion: 13,
    savedAt: d.savedAt,
    // v13 : types de mineurs (T1–T8) et états de capacités
    state: {
      ...d.state,
      up: { T1: 0, T2: 0, T3: 0, T4: 0, T5: 0, T6: 0, T7: 0, T8: 0, ...d.state.up },
      capT: d.state.capT ?? { team: 30, forage: 90, forageLeft: 0 },
    },
  }),
  11: (d) => {
    // v12 : profondeur (jalons, bonus 100 m, événements, taupe). Jalons déjà passés = pas de récompense rétroactive.
    const depth = d.state.rowsCleared * 5;
    return {
      saveVersion: 12,
      savedAt: d.savedAt,
      state: {
        ...d.state,
        jalon: Math.floor(depth / 50),
        dmg100: Math.min(10, Math.floor(depth / 100)),
        ev: { id: null, left: 0 },
        taupe: null,
      },
    };
  },
  10: (d) => ({
    saveVersion: 11,
    savedAt: d.savedAt,
    // v11 : spec v4 et v5 (options, boosts, succès, autoclick, tunnelier)
    state: {
      ...d.state,
      up: { A4: 0, A5: 0, A6: 0, A7: 0, B4: 0, B5: 0, B6: 0, M1: 0, M2: 0, M3: 0, M4: 0, X1: 0, X2: 0, X3: 0, X4: 0, X5: 0, X6: 0, ...d.state.up },
      stat: d.state.stat ?? { taps: 0, stones: 0, crits: 0, chain: 0, done: {} },
      surch: 0, surchCd: 0, ruee: 0, rueeCd: 0, autoAcc: 0, tunnelT: 20, boomCount: 0,
    },
  }),
  9: (d) => ({
    saveVersion: 10,
    savedAt: d.savedAt,
    // v10 : trésors, musée, gemmes, reliques, rune
    state: {
      ...d.state,
      museum: [0, 0, 0, 0], gems: [0, 0, 0, 0],
      relics: { tap: 0, miner: 0, filon: 0 }, relicDone: false, veineLeft: 0,
    },
  }),
  8: (d) => ({
    saveVersion: 9,
    savedAt: d.savedAt,
    state: { ...d.state, up: { E1: 0, E2: 0, E3: 0, E4: 0, ...d.state.up } },
  }),
  7: (d) => {
    // v7 → v8 : grille 6 × 8. Le tableau en cours est régénéré ; profondeur et ressources sont gardées.
    const state = rebuildRows({ ...d.state, rows: [] });
    return { saveVersion: 8, savedAt: d.savedAt, state };
  },
  6: (d) => {
    // v6 → v7 : régénération, sonar, filon doré, Ferveur
    const s = d.state;
    const state = {
      ...s,
      maxRows: s.rows.map((row) => row.slice()),
      idleRows: s.rows.map((row) => row.map(() => 0)),
      golden: null,
      sonar: null,
      goldenLeft: 0,
      fervent: 0,
      ferveurCd: 0,
    };
    return { saveVersion: 7, savedAt: d.savedAt, state };
  },
  5: (d) => {
    // v5 → v6 : brut → cuivre, argent supprimé, foreuses → mineurs, améliorations en catalogue
    const o = d.state;
    const up = { A1: Math.max(0, (o.pick ?? 1) - 1), A2: o.minerUp ?? 0, B1: 0, B2: 0, B3: 0, C1: 0, C2: 0, D1: 0, D2: 0 };
    const state = {
      wallet: { cuivre: Math.floor(o.ore ?? 0), fer: 0, or: 0, cristal: 0 },
      up,
      miners: (o.miners ?? 0) + (o.drills ?? 0),
      trained: { foreur: o.trained?.foreur ?? 0, prospecteur: o.trained?.prospecteur ?? 0 },
      minerAcc: 0,
      totalMined: o.totalDug ?? 0,
      tick: o.tick ?? 0,
      seed: o.seed,
      rowsCleared: o.rowsCleared ?? 0,
      rows: o.rows ?? [],
      crystals: o.crystals ?? 0,
      maxDepth: o.maxDepth ?? 0,
      goals: o.goals ?? { dug100: false, drills10: false, p1: false },
      surface: o.surface ?? {},
      lastSeen: o.lastSeen ?? null,
    };
    return { saveVersion: 6, savedAt: d.savedAt, state };
  },
  4: (d) => ({
    saveVersion: 5,
    savedAt: d.savedAt,
    state: { ...d.state, trained: { foreur: 0, prospecteur: 0, porteur: 0 } },
  }),
  3: (d) => ({
    saveVersion: 4,
    savedAt: d.savedAt,
    state: { ...d.state, miners: 0, minerUp: 0, minerAcc: 0, surface: {}, crystals: d.state.crystals ?? 0 },
  }),
  2: (d) => {
    const s = d.state;
    const state = {
      ...s,
      pick: 1,
      convs: 0,
      crystals: 0,
      maxDepth: (s.rowsCleared ?? 0) * 5,
      goals: { dug100: false, drills10: false, p1: false },
      lastSeen: Date.parse(d.savedAt) || null,
    };
    return { saveVersion: 3, savedAt: d.savedAt, state };
  },
  1: (d) => {
    const { layer = 0, hp, ...rest } = d.state;
    const state = rebuildRows({ ...rest, rowsCleared: layer, rows: [], seed: SEED0 });
    return { saveVersion: 2, savedAt: d.savedAt, state };
  },
};

export function migrate(doc) {
  let d = doc;
  while (d.saveVersion < SAVE_VERSION) {
    const step = migrations[d.saveVersion];
    if (!step) throw new Error(`Pas de migration depuis la version ${d.saveVersion}`);
    d = step(d);
  }
  if (d.saveVersion !== SAVE_VERSION) throw new Error('Sauvegarde d’une version future');
  return d;
}

export function serialize(state, now = new Date()) {
  return JSON.stringify({ saveVersion: SAVE_VERSION, savedAt: now.toISOString(), state });
}

// Valeurs acceptées à null : le reste doit être un nombre fini (ou un objet/tableau/texte).
const NULLABLE = new Set(['taupe', 'lastSeen', 'golden', 'sonar', 'id']);
export function assertValid(value, path = 'state', key = '') {
  if (value === null) {
    if (NULLABLE.has(key)) return;
    throw new Error(`valeur null inattendue : ${path}`);
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error(`nombre non fini : ${path}`);
    return;
  }
  if (typeof value === 'string' || typeof value === 'boolean') return;
  if (typeof value !== 'object') throw new Error(`type inattendu : ${path}`);
  for (const k of Object.keys(value)) assertValid(value[k], `${path}.${k}`, k);
}
export function deserialize(text) {
  const doc = JSON.parse(text);                       // lève si tronqué
  if (!doc || typeof doc.saveVersion !== 'number') throw new Error('saveVersion absent');
  assertValid(doc.state, 'state');                    // refuse null/NaN avant migration
  const state = migrate(doc).state;
  ensureBoard(state);                                 // grille vide ou abîmée : régénérée
  assertValid(state, 'state');                        // et après migration
  return state;
}

export const BACKUP_KEY = 'deepmine.backup';

// Charge la sauvegarde ; si elle est illisible, repart de la copie de secours.
export function loadState(storage) {
  for (const key of [SAVE_KEY, BACKUP_KEY, ...HOURLY_KEYS]) {
    try {
      const text = storage.getItem(key);
      if (text) return deserialize(text);
    } catch {
      // document illisible ou version inconnue : on essaie la copie suivante
    }
  }
  return null;
}

// Écrit la sauvegarde et garde l'ancienne version (si lisible) comme copie de secours.
export function saveState(storage, state, nowMs = Date.now()) {
  const text = serialize(state);
  assertValid(JSON.parse(text).state, 'state');       // jamais d'écriture d'un état invalide
  const previous = storage.getItem(SAVE_KEY);
  if (previous) {
    try {
      deserialize(previous);
      storage.setItem(BACKUP_KEY, previous);
      maybeHourlyBackup(storage, previous, nowMs);
    } catch {
      // l'ancienne sauvegarde est déjà illisible : on ne l'écrase pas en backup
    }
  }
  storage.setItem(SAVE_KEY, text);
}

// Copies datées : une par heure, 3 au total (rotation 0 → 1 → 2).
export const HOURLY_KEYS = ['deepmine.bak.0', 'deepmine.bak.1', 'deepmine.bak.2'];
const HOURLY_T = 'deepmine.bak.t';
function maybeHourlyBackup(storage, previous, nowMs) {
  const last = Number(storage.getItem(HOURLY_T) || 0);
  if (nowMs - last < 3600 * 1000) return;
  const b1 = storage.getItem(HOURLY_KEYS[1]);
  if (b1) storage.setItem(HOURLY_KEYS[2], b1);
  const b0 = storage.getItem(HOURLY_KEYS[0]);
  if (b0) storage.setItem(HOURLY_KEYS[1], b0);
  storage.setItem(HOURLY_KEYS[0], previous);
  storage.setItem(HOURLY_T, String(nowMs));
}
