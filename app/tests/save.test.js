// Sauvegarde : validation, corruption, repli sur la copie, copies datées (audit S1, B3, S2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, buyUpgrade } from '../src/core/game.js';
import { serialize, deserialize, saveState, loadState, SAVE_KEY, BACKUP_KEY, HOURLY_KEYS } from '../src/save/save.js';

const memStore = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), _m: m };
};

test('sauvegarde valide : aller-retour sans erreur', () => {
  const s = createState(7);
  const back = deserialize(serialize(s));
  assert.equal(back.seed, s.seed);
});

test('fichier tronqué : rejeté', () => {
  const text = serialize(createState(7));
  assert.throws(() => deserialize(text.slice(0, text.length - 20)));
});

test('saveVersion absent : rejeté', () => {
  assert.throws(() => deserialize(JSON.stringify({ state: createState(7) })), /saveVersion/);
});

test('valeur null à la place d un nombre (NaN sérialisé) : rejetée', () => {
  const doc = JSON.parse(serialize(createState(7)));
  doc.state.wallet.cuivre = null;
  assert.throws(() => deserialize(JSON.stringify(doc)));
});

test('NaN en mémoire : saveState refuse d écrire et garde l ancienne sauvegarde', () => {
  const st = memStore();
  const good = createState(7);
  saveState(st, good, 0);
  const before = st.getItem(SAVE_KEY);
  const bad = createState(7);
  bad.wallet.fer = NaN;
  assert.throws(() => saveState(st, bad, 10));
  assert.equal(st.getItem(SAVE_KEY), before);
});

test('sauvegarde principale corrompue : repli sur la copie', () => {
  const st = memStore();
  const first = createState(7);
  saveState(st, first, 0);
  saveState(st, createState(8), 10);          // la copie reçoit la version précédente
  st.setItem(SAVE_KEY, '{"saveVersion":12,"state":{');
  const back = loadState(st);
  assert.ok(back);
  assert.equal(back.seed, first.seed);
});

test('copies datées : une par heure, rotation sur 3', () => {
  const st = memStore();
  const H = 3600 * 1000;
  saveState(st, createState(1), 0);
  saveState(st, createState(2), 1);             // même heure : pas de copie datée
  assert.equal(st.getItem(HOURLY_KEYS[0]), null);
  saveState(st, createState(3), H + 1);         // une heure plus tard : copie
  assert.ok(st.getItem(HOURLY_KEYS[0]));
  saveState(st, createState(4), 2 * H + 2);
  saveState(st, createState(5), 3 * H + 3);
  saveState(st, createState(6), 4 * H + 4);
  assert.ok(st.getItem(HOURLY_KEYS[2]), 'la troisième copie existe après rotation');
  assert.ok(st.getItem(BACKUP_KEY));
});

test('achat refusé si le portefeuille est NaN', () => {
  const s = createState(7);
  s.wallet.cuivre = NaN;
  s.up.A1 = 0;
  assert.equal(buyUpgrade(s, 'A1'), false);
  assert.equal(s.up.A1, 0);
});
