// Éléments HUD dessinés sur le canvas : jauge de profondeur et textes de gain « +X ».
import { PALIER_M } from './theme.js';
import { COLS } from '../core/game.js';

const PALIER_COL = ['#FF8A3D', '#4FC3FF', '#FFD93D', '#D68CFF']; // couleur du minerai du palier
const OUTLINE = '#140C2E';

// Jauge verticale à droite : une section par palier, remplie selon la profondeur.
export function drawGauge(ctx, w, h, depth, bottomReserved = 90) {
  const x = w - 26;
  const top = 64;
  const bottom = h - bottomReserved;
  const H = bottom - top;
  const seg = H / 4;
  const bounds = [...PALIER_M, Infinity];

  ctx.save();
  ctx.lineWidth = 3;
  ctx.strokeStyle = OUTLINE;
  for (let i = 0; i < 4; i++) {
    const y0 = bottom - (i + 1) * seg;
    const start = bounds[i];
    const end = bounds[i + 1];
    const span = end === Infinity ? 500 : end - start;
    const frac = Math.max(0, Math.min(1, (depth - start) / span));
    ctx.fillStyle = 'rgba(20,12,46,.7)';
    ctx.fillRect(x, y0, 14, seg);
    ctx.fillStyle = PALIER_COL[i];
    ctx.fillRect(x, y0 + seg * (1 - frac), 14, seg * frac);
    ctx.strokeRect(x, y0, 14, seg);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 11px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`P${i}`, x - 6, y0 + seg / 2);
  }
  // curseur de profondeur
  const label = `${depth} m`;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = OUTLINE;
  ctx.fillText(label, x + 12, top - 12);
  ctx.restore();
}

// Textes « +X » qui montent au-dessus des coups. Or et gras si filon.
export function drawFloaters(ctx, fx) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const p of fx.floaters) {
    if (!p.text) continue;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.font = `800 ${p.crit ? 22 : 17}px system-ui, sans-serif`;
    ctx.lineWidth = 4;
    ctx.strokeStyle = OUTLINE;
    ctx.strokeText(p.text, p.x, p.y - 22);
    ctx.fillStyle = p.crit ? '#FFD93D' : '#FFFFFF';
    ctx.fillText(p.text, p.x, p.y - 22);
  }
  ctx.restore();
}

// ---- game feel : impact, éclats, dégâts sur le caillou ----
// fx.hits : { x, y, dmg, rem, life } ; fx.shards : { x, y, vx, vy, life, col, s }
export function spawnImpact(fx, x, y, dmg, rem, crit, shake = true) {
  fx.hits.push({ x, y, dmg, rem, life: 1, crit });
  fx.flash = Math.min(1, (fx.flash || 0) + 0.35);
  const n = crit ? 14 : 7;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 60 + Math.random() * 120;
    fx.shards.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80,
      life: 0.6 + Math.random() * 0.4,
      col: Math.random() < 0.6 ? '#C8783A' : '#FFFFFF',
      s: 2 + Math.random() * 3,
    });
  }
  if (shake) fx.shake = Math.min(6, (fx.shake || 0) + (crit ? 4 : 1.5));
}

export function stepImpact(fx, dt) {
  for (const k of fx.picks || []) k.t += dt;
  fx.picks = (fx.picks || []).filter((k) => k.t < PICK_DUR);
  for (const s of fx.shards) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vy += 420 * dt;
    s.life -= dt * 1.8;
  }
  fx.shards = fx.shards.filter((s) => s.life > 0);
  for (const h of fx.hits) {
    h.life -= dt * 1.3;
  }
  fx.hits = fx.hits.filter((h) => h.life > 0);
  fx.flash = Math.max(0, (fx.flash || 0) - dt * 4);
  fx.shake = Math.max(0, (fx.shake || 0) - dt * 30);
}

export function drawImpact(ctx, fx) {
  ctx.save();
  // flash blanc léger sur l'impact
  for (const h of fx.hits) {
    const r = 26 * (1.2 - h.life * 0.2);
    const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, r);
    g.addColorStop(0, `rgba(255,255,255,${(h.life * 0.7).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(h.x, h.y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // éclats
  for (const s of fx.shards) {
    ctx.globalAlpha = Math.max(0, Math.min(1, s.life));
    ctx.fillStyle = s.col;
    ctx.fillRect(s.x - s.s / 2, s.y - s.s / 2, s.s, s.s);
  }
  // nombres : dégâts infligés et PV restants
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const h of fx.hits) {
    ctx.globalAlpha = Math.max(0, Math.min(1, h.life * 1.5));
    const y = h.y - 14 - (1 - h.life) * 26;
    ctx.font = `900 ${h.crit ? 22 : 17}px system-ui, sans-serif`;
    ctx.lineWidth = 4;
    ctx.strokeStyle = OUTLINE;
    ctx.strokeText(`-${h.dmg}`, h.x, y);
    ctx.fillStyle = h.crit ? '#FFD93D' : '#FF5C7A';
    ctx.fillText(`-${h.dmg}`, h.x, y);
    ctx.font = '800 12px system-ui, sans-serif';
    ctx.lineWidth = 3;
    ctx.strokeText(`${h.rem} PV`, h.x, h.y + 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`${h.rem} PV`, h.x, h.y + 12);
  }
  ctx.restore();
}

// Marqueurs : filon doré (or, pulsant) et sonar (cyan). Posés sur la case, pas sur les PV.
export function drawMarkers(ctx, w, state, now) {
  const cs = Math.floor(w / COLS);
  const pulse = 0.6 + 0.4 * Math.sin(now / 180);
  const mark = (cell, col, label) => {
    if (!cell) return;
    const cx = cell.c * cs + cs / 2;
    const cy = cell.r * cs + cs / 2;
    ctx.save();
    ctx.globalAlpha = pulse;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, cs * 0.6);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, cs * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.font = '900 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = OUTLINE;
    ctx.strokeText(label, cx, cy);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(label, cx, cy);
    ctx.restore();
  };
  mark(state.golden, 'rgba(255,217,61,0.9)', '★');
  mark(state.sonar, 'rgba(79,195,255,0.9)', '◉');
}

// Mineurs automatiques : un petit mineur arrive sur la case, frappe avec sa pioche, puis repart.
// fx.visits : { x, y, t, side } ; t en secondes, durée VISIT_S.
const VISIT_S = 0.35;
export function spawnMinerVisit(fx, x, y) {
  fx.visits = fx.visits || [];
  if (fx.visits.length > 12) return;
  fx.visits.push({ x, y, t: 0, side: Math.random() < 0.5 ? -1 : 1 });
}

export function stepVisits(fx, dt) {
  for (const v of fx.visits || []) v.t += dt;
  fx.visits = (fx.visits || []).filter((v) => v.t < VISIT_S);
}

export function drawMinerVisits(ctx, fx, cs, img) {
  for (const v of fx.visits || []) {
    const k = v.t / VISIT_S;                       // 0 → 1
    const s = cs * 0.8;
    const ease = Math.sin(k * Math.PI);            // arrive, frappe, repart
    const ox = v.side * cs * 0.55 * (1 - ease);     // se rapproche de la case
    const swing = Math.sin(k * Math.PI * 4) * 0.7; // coup de pioche
    ctx.save();
    ctx.globalAlpha = Math.min(1, (1 - k) * 2.5);
    ctx.translate(v.x + ox, v.y);
    ctx.rotate(swing * v.side * 0.4);
    if (img) ctx.drawImage(img, -s / 2, -s / 2, s, s);
    ctx.restore();
  }
}

// Pioche : frappe à chaque tap. Pivot du manche (16,56) dans un viewBox 64.
export const PICK_DUR = 0.22;
export function spawnPick(fx, x, y, lvl, cs) {
  fx.picks = fx.picks || [];
  fx.picks.push({ x, y, t: 0, lvl, size: cs * 0.9 });
}
export function drawPicks(ctx, fx, imgs) {
  for (const k of fx.picks || []) {
    const img = imgs[Math.min(imgs.length - 1, Math.max(0, k.lvl))];
    if (!img) continue;
    const u = Math.min(1, k.t / PICK_DUR);
    const ease = u < 0.6 ? u / 0.6 : 1 - (u - 0.6) / 0.4 * 0.3;
    const ang = -1.1 + 1.45 * ease;               // lève puis frappe
    const s = k.size / 64;
    ctx.save();
    ctx.globalAlpha = 1 - Math.max(0, (u - 0.85) / 0.15);
    ctx.translate(k.x, k.y);
    ctx.rotate(ang);
    ctx.drawImage(img, -16 * s, -56 * s, 64 * s, 64 * s);
    ctx.restore();
  }
}

// Icônes de minerai en vol vers le HUD (fx.fly : {x,y,tx,ty,t,img}).
export const FLY_DUR = 0.45;
export function stepFly(fx, dt) {
  for (const f of fx.fly || []) f.t += dt;
  fx.fly = (fx.fly || []).filter((f) => f.t < FLY_DUR);
}
export function drawFly(ctx, fx) {
  for (const f of fx.fly || []) {
    if (!f.img) continue;
    const u = Math.min(1, f.t / FLY_DUR);
    const e = u * u;
    const x = f.x + (f.tx - f.x) * e;
    const y = f.y + (f.ty - f.y) * e - Math.sin(u * Math.PI) * 30;
    const s = 22 * (1 - 0.4 * u);
    ctx.save();
    ctx.globalAlpha = 1 - Math.max(0, (u - 0.8) / 0.2);
    ctx.drawImage(f.img, x - s / 2, y - s / 2, s, s);
    ctx.restore();
  }
}
