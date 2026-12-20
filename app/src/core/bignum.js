// M9 : affichage K, M, B, T puis 1,2e15. Phase 1 : valeurs en number (précis jusqu'à ~9e15).
// Avant la phase 2, remplacer le corps par break_infinity.js (mantisse + exposant).
export function fmt(n) {
  if (!Number.isFinite(n)) return '0';   // NaN / Infinity : jamais affiché
  const v = Math.floor(n);
  if (v < 1e3) return String(v);
  if (v < 1e6) return (v / 1e3).toFixed(1).replace('.', ',') + ' K';
  if (v < 1e9) return (v / 1e6).toFixed(1).replace('.', ',') + ' M';
  if (v < 1e12) return (v / 1e9).toFixed(1).replace('.', ',') + ' B';
  if (v < 1e15) return (v / 1e12).toFixed(1).replace('.', ',') + ' T';
  const [m, e] = v.toExponential(1).split('e');
  return m.replace('.', ',') + 'e' + Number(e);
}
