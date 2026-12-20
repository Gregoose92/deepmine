// Répétition « maintenir appuyé » : logique pure, testable.
// Renvoie combien de répétitions sont dues entre lastMs et nowMs, et le nouvel instant de référence.
// cap limite les répétitions par passage (évite une rafale après un arrêt de l'onglet).
export function tapsDue(lastMs, nowMs, intervalMs, cap = 5) {
  const elapsed = nowMs - lastMs;
  if (!(elapsed >= intervalMs)) return { count: 0, last: lastMs };
  const raw = Math.floor(elapsed / intervalMs);
  if (raw > cap) return { count: cap, last: nowMs };   // trop d'attente : on repart de maintenant
  return { count: raw, last: lastMs + raw * intervalMs };
}
