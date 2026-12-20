import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tapsDue } from '../src/app/hold.js';

test('maintenir 1 s à 150 ms donne 6 coups, sans rafale', () => {
  const r = tapsDue(0, 1000, 150, 5);
  assert.equal(r.count, 5);                       // plafonné à 5 par passage
  const r2 = tapsDue(0, 450, 150, 5);
  assert.equal(r2.count, 3);
  assert.equal(r2.last, 450);
});

test('pas de répétition avant l’intervalle', () => {
  assert.deepEqual(tapsDue(100, 200, 150), { count: 0, last: 100 });
});

test('après un long arrêt, on repart de maintenant sans rafale', () => {
  const r = tapsDue(0, 10000, 150, 5);
  assert.equal(r.count, 5);
  assert.equal(r.last, 10000);
});
