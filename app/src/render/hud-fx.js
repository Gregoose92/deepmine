// Éléments HUD dessinés sur le canvas : jauge de profondeur et textes de gain « +X ».
import { PALIER_M } from './theme.js';
import { COLS } from '../core/game.js';

const PALIER_COL = ['#FF8A3D', '#4FC3FF', '#FFD93D', '#D68CFF']; // couleur du minerai du palier
const OUTLINE = '#140C2E';

// Jauge verticale à droite : une section par palier, remplie selon la profondeur.
// Jauge de profondeur : sa propre colonne à droite (GAUGE_W), jamais sur la grille.
// frame : image optionnelle d'habillage (ASSETS.gaugeFrame), dessinée derrière la jauge.
export function drawGauge(ctx, w, h, depth, bottomReserved = 90, frame = null, best = 0, art = null) {
  const x = w - 22;
  if (frame) ctx.drawImage(frame, w - 30, 56, 30, h - bottomReserved - 56 + 10);
  const top = 64;
  const bottom = h - bottomReserved;
  const H = bottom - top;
  const seg = H / 4;
  const bounds = [...PALIER_M, Infinity];
  const yOf = (i, m) => {
    const start = bounds[i];
    const span = bounds[i + 1] === Infinity ? 500 : bounds[i + 1] - start;
    return bottom - (i + 1) * seg + seg * (1 - Math.max(0, Math.min(1, (m - start) / span)));
  };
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
    if (frac > 0) {
      // remplissage : bande de couches du DA, découpée à la profondeur courante
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y0 + seg * (1 - frac), 14, seg * frac);
      ctx.clip();
      if (art && art.fill) ctx.drawImage(art.fill, x, y0, 14, seg);
      else { ctx.fillStyle = '#FFD23F'; ctx.fillRect(x, y0, 14, seg); }   // repli : aplat si le PNG manque
      ctx.restore();
    } else {
      ctx.fillStyle = PALIER_COL[i];
      ctx.fillRect(x, y0 + seg * (1 - frac), 14, seg * frac);
    }
    ctx.strokeRect(x, y0, 14, seg);
    // ticks à chaque jalon de 50 m ; le jalon de 100 m a son panneau
    ctx.fillStyle = '#FFFFFF';
    for (let m = start + 50; m < start + span; m += 50) {
      const y = yOf(i, m);
      if (m % 100 === 0 && art && art.milestone) ctx.drawImage(art.milestone, x - 17, y - 8, 16, 16);
      else ctx.fillRect(x - 3, y - 1, 3, 2);
    }
  }
  // record : marqueur à la meilleure profondeur
  if (best > 0) {
    for (let i = 0; i < 4; i++) {
      if (best >= bounds[i] && best < bounds[i + 1]) {
        const y = yOf(i, best);
        if (art && art.record) ctx.drawImage(art.record, x - 4, y - 14, 22, 14);
        else { ctx.fillStyle = '#FFE066'; ctx.fillRect(x - 6, y - 1, 6, 2); }
        break;
      }
    }
  }
  // position actuelle
  for (let i = 0; i < 4; i++) {
    if (depth >= bounds[i] && depth < bounds[i + 1]) {
      if (art && art.cursor) ctx.drawImage(art.cursor, x - 6, yOf(i, depth) - 11, 24, 22);
      else {
        const cy = yOf(i, depth);                                       // repli : petit triangle
        ctx.fillStyle = '#FFE066';
        ctx.beginPath(); ctx.moveTo(x - 6, cy - 6); ctx.lineTo(x + 10, cy); ctx.lineTo(x - 6, cy + 6); ctx.closePath(); ctx.fill();
      }
      break;
    }
  }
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
  if (shake) { fx.shake = Math.max(fx.shake || 0, crit ? 6 : 4); fx.shakeRate = fx.shake / 0.12; }
}

export function stepImpact(fx, dt) {
  for (const k of fx.picks || []) k.t += dt;
  if (fx.jolt) { fx.jolt.t += dt; if (fx.jolt.t > 0.12) fx.jolt = null; }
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
  fx.shake = Math.max(0, (fx.shake || 0) - dt * (fx.shakeRate || 0));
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
  }
  ctx.restore();
}

// Marqueurs : filon doré (or, pulsant) et sonar (cyan). Posés sur la case, pas sur les PV.
export function drawMarkers(ctx, g, state, now) {
  const cs = g.cs;                                   // taille du sprite (plus petit côté)
  const pulse = 0.6 + 0.4 * Math.sin(now / 180);
  const mark = (cell, col, label) => {
    if (!cell) return;
    const cx = cell.c * g.cw + g.cw / 2;
    const cy = cell.r * g.ch + g.ch / 2;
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
const VISIT_S = 0.6;
export function spawnMinerVisit(fx, x, y, variant = 'base') {
  fx.visits = fx.visits || [];
  if (fx.visits.length > 6) return;
  fx.visits.push({ x, y, t: 0, variant, side: Math.random() < 0.5 ? -1 : 1, delay: Math.random() * 0.08 }); // décalage : pas tous synchro
}

export function stepVisits(fx, dt) {
  for (const v of fx.visits || []) v.t += dt;
  fx.visits = (fx.visits || []).filter((v) => v.t < VISIT_S);
}

// pose : { rest, up, hit }. Si up/hit manquent, animation légère sur l'image de repos.
// Pose : repos → levée (0,06–0,14 s) → impact (0,14–0,22 s, avec petit élan) → repos, fondu à 0,6 s.
export function drawMinerVisits(ctx, fx, cs, poseFor) {
  for (const v of fx.visits || []) {
    const pose = poseFor(v.variant);
    const tt = v.t - (v.delay || 0);
    if (tt < 0) continue;
    const k = tt / VISIT_S;                        // 0 → 1
    if (k > 1) continue;
    // Mineur ×1,7 (était 0,7 cs) ; le bas du sprite reste à la même hauteur (pieds ancrés).
    const s = cs * 1.2;
    const lift = -(s - cs * 0.7) / 2;
    const img = pose?.rest;
    const alpha = k < 0.7 ? 1 : Math.max(0, (1 - k) / 0.3);
    ctx.save();
    ctx.globalAlpha = alpha;
    if (pose && pose.up && pose.hit) {
      // glisse depuis le côté pendant 0,06 s, puis pose
      const slide = v.side * cs * 0.6 * Math.max(0, 1 - tt / 0.06);
      let frame = pose.rest, lunge = 0, rot = 0;
      if (tt >= 0.06 && tt < 0.14) { frame = pose.up; rot = -0.15 * v.side; }
      else if (tt >= 0.14 && tt < 0.22) { frame = pose.hit; lunge = cs * 0.06; rot = 0.12 * v.side; }
      ctx.translate(v.x + slide, v.y + lunge);
      ctx.rotate(rot);
      if (frame) ctx.drawImage(frame, -s / 2, -s / 2 + lift, s, s);
    } else {
      // animation légère (stades sans pose) : arrive, frappe, repart
      const ease = Math.sin(k * Math.PI);
      const ox = v.side * cs * 0.6 * (1 - ease);
      const swing = Math.sin(k * Math.PI * 2) * 0.5;
      ctx.translate(v.x + ox, v.y);
      ctx.rotate(swing * v.side * 0.4);
      if (img) ctx.drawImage(img, -s / 2, -s / 2 + lift, s, s);
    }
    ctx.restore();
  }
}

// Pioche : frappe à chaque tap. Pivot du manche (16,56) dans un viewBox 64.
export const PICK_DUR = 0.15;
const PICK_MAX = 8;
// Pioche : une par clic. Pivot du manche à 25 % / 87,5 % de la boîte (16,56 sur 64).
export function spawnPick(fx, x, y, lvl, cs) {
  fx.picks = fx.picks || [];
  if (fx.picks.length >= PICK_MAX) fx.picks.shift();
  fx.picks.push({ x, y, t: 0, lvl, size: cs * 1.5 });
}
export function drawPicks(ctx, fx, imgs) {
  for (const k of fx.picks || []) {
    const u = Math.min(1, k.t / PICK_DUR);
    // levée (0 → 0,4), frappe nette (0,4 → 0,6), rebond (0,6 → 1)
    let ang;
    if (u < 0.4) ang = -1.0 * (1 - u / 0.4);             // levée : tête à gauche/haut
    else if (u < 0.6) ang = 0.15 * ((u - 0.4) / 0.2);    // frappe : tête sur la case
    else ang = 0.15 - 0.4 * ((u - 0.6) / 0.4);           // rebond : retour léger
    const img = imgs[Math.min(imgs.length - 1, Math.max(0, k.lvl))];
    if (!img) continue;                                   // pas de pioche chargée : pas de dessin
    const S = k.size;
    ctx.save();
    ctx.globalAlpha = 1 - Math.max(0, (u - 0.85) / 0.15);
    ctx.translate(k.x, k.y);
    ctx.rotate(ang);
    if (img && img.complete && img.naturalWidth) {
      ctx.drawImage(img, -0.25 * S, -0.875 * S, S, S);
    } else {
      const s = S / 64;
      ctx.strokeStyle = '#140C2E'; ctx.lineCap = 'round'; ctx.lineWidth = 0.14 * S;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(26 * s, -32 * s); ctx.stroke();
      ctx.strokeStyle = '#B8C2D6'; ctx.lineWidth = 0.08 * S;
      ctx.beginPath(); ctx.moveTo(14 * s, -40 * s); ctx.quadraticCurveTo(36 * s, -46 * s, 44 * s, -24 * s); ctx.stroke();
    }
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
