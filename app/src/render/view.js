// RENDU canvas : grille de cailloux, défilement vertical (dépend du navigateur).
import { THEME, palierIndex } from './theme.js';
import { COLS, VISIBLE_ROWS, layerHp, depthM } from '../core/game.js';

// Zone réservée sous la grille (bouton boutique, UI-UX §6.2)
export const GRID_RESERVE = 72;

export const GAP = 2;             // 2 pt d’écart (UI-UX §3)

// Taille d'une case en pixels CSS : au moins 44 pt, en pratique ~78 pt sur iPhone.
// Colonne réservée à la jauge de profondeur (à droite) : la grille ne passe jamais dessous.
export const GAUGE_W = 30;
// Cases rectangulaires (décision Greg : grille 6 × 8 qui remplit l'écran) :
// largeur = W/6, hauteur = H/8. Les cailloux gardent leur ratio (cs = plus petit côté), centrés dans la case.
export function gridDims(w, h = Infinity) {
  const cw = (w - GAUGE_W) / COLS;
  const ch = Number.isFinite(h) ? h / VISIBLE_ROWS : cw;
  return { cw, ch, cs: Math.min(cw, ch) };
}
// Taille carrée (compatibilité : tests, cas sans hauteur).
export function cellSize(w, h = Infinity) {
  return Math.max(1, Math.floor(gridDims(w, h).cs));
}

// Hash déterministe (0..1) : même décor à chaque frame, pas de scintillement.
function hash01(a, b) {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Dessine la mine. fx : { floaters, slide } ; slide = décalage vertical en cours d'animation.
// Rendu organique : fond de terre continu, cailloux décalés/tournés, la grille ne se voit pas.
export function drawMine(ctx, w, h, state, images, fx) {
  ctx.fillStyle = THEME.dirt;
  ctx.fillRect(0, 0, w, h);

  const { cw, ch, cs: cell } = gridDims(w, h - GRID_RESERVE);
  const slide = fx.slide || 0;

  for (let r = 0; r < state.rows.length; r++) {
    const y = r * ch + slide;
    if (y + ch < 0 || y > h) continue;
    const absRow = state.rowsCleared + r;
    const variants = images.rock[palierIndex(depthM(state))] || [];
    const maxHp = layerHp(state.rowsCleared);
    for (let c = 0; c < COLS; c++) {
      const hp = state.rows[r][c];
      // Chaque case est décalée, tournée et étirée un peu.
      const seed1 = hash01(absRow, c);
      const seed2 = hash01(c, absRow + 7);
      const jolt = fx.jolt && fx.jolt.r === r && fx.jolt.c === c ? Math.sin(fx.jolt.t * 90) * 3.5 * (1 - fx.jolt.t / 0.12) : 0; // tressaillement au tap
      const cx = c * cw + cw / 2 + (seed2 - 0.5) * cell * 0.18 + jolt;
      const cy = y + ch / 2 + (seed1 - 0.5) * cell * 0.18;
      const sc = 0.95 + seed1 * 0.16;
      const rot = (seed2 - 0.5) * 0.7;
      const radius = cell * 0.5 * sc;

      if (hp <= 0) {
        // Trou irrégulier dans la terre
        // v4 : trou polygonal irrégulier (pas d'ellipse, pour ne pas faire cadran)
        ctx.fillStyle = THEME.hole;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = rot + (k * Math.PI) / 3 + (hash01(absRow * 7 + c, k) - 0.5) * 0.7;
          const rr = radius * (0.55 + hash01(k + c, absRow) * 0.3);
          const px = cx + Math.cos(a) * rr;
          const py = cy + Math.sin(a) * rr * 0.8;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        continue;
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(sc, sc);
      const img = variants[Math.floor(hash01(absRow * 3 + c, 17) * 3)] || null;
      if (img) ctx.drawImage(img, -cell / 2, -cell / 2, cell, cell);
      else {
        ctx.fillStyle = THEME.dirtDark;
        ctx.beginPath();
        ctx.arc(0, 0, cell * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // fissures : plus le caillou est entamé, plus il s'assombrit
      const dmg = 1 - Math.min(1, hp / maxHp);
      // v4 : fissures en traits brisés, décalés du centre (plus de halo elliptique)
      if (dmg > 0) {
        const n = dmg > 0.66 ? 3 : dmg > 0.33 ? 2 : 1;
        ctx.strokeStyle = 'rgba(20,12,46,0.85)';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'miter';
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const a = hash01(c * 3 + i, absRow + 11) * Math.PI * 2;
          const sx = cx + Math.cos(a) * radius * 0.35;
          const sy = cy + Math.sin(a) * radius * 0.35;
          const L = radius * (0.5 + dmg * 0.4);
          const b = a + (hash01(i + 5, c) - 0.5) * 1.2;
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + Math.cos(a) * L * 0.5, sy + Math.sin(a) * L * 0.5);
          ctx.lineTo(sx + Math.cos(b) * L, sy + Math.sin(b) * L);
        }
        ctx.stroke();
      }

    }
  }

  // minerais qui s'envolent après un coup
  for (const p of fx.floaters) {
    ctx.globalAlpha = Math.max(0, p.life);
    if (images.ore) ctx.drawImage(images.ore, p.x - 14, p.y - 14, 28, 28);
  }
  ctx.globalAlpha = 1;
}

// Convertit un point écran (clientX/Y) en case, à partir du rectangle réel du canevas.
// Le facteur d'échelle corrige la différence entre taille CSS et taille logique.
export function pointToCell(clientX, clientY, rect, logicalW, rowsCount, slide = 0, logicalH = Infinity) {
  const scale = rect.width > 0 ? logicalW / rect.width : 1;
  const x = (clientX - rect.left) * scale;
  const y = (clientY - rect.top) * scale;
  return { cell: cellAt(x, y, logicalW, slide, rowsCount, logicalH), x, y };
}

export function cellAt(x, y, w, slide, rowsCount, h = Infinity) {
  const { cw, ch } = gridDims(w, h);
  const c = Math.floor(x / cw);
  const r = Math.floor((y - slide) / ch);
  if (c < 0 || c >= COLS || r < 0 || r >= rowsCount) return -1;
  return r * COLS + c;
}

