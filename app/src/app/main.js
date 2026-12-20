// APP : boucle à pas fixe, file d'actions, saisie, boutique, sauvegarde, hors-ligne.
import {
  TICK_SEC, applyAction, tick, createState, depthM, GOALS, prestige, prestigePreview, offline,
  filonChance, tapPower, minerDps, minerCost, upgradeCost, palierUnlocked, UPGRADES, SURFACE,
  ALL_UPGRADES, minerStage, layerInfo, EVENTS, surfaceOwned, canSpecialize, specCost, untrainedMiners, M, COLS, ORES, oreShares, palierOf, FERVEUR,
  MINER_UPGRADES, minerFilonChance,
} from '../core/game.js';
import { fmt } from '../core/bignum.js';
import { loadState, saveState } from '../save/save.js';
import { ASSETS } from '../render/theme.js';
import { MUSEUM_SLOTS, GEM_SLOTS, RELIC_MAX, collectionBonus, SUCCESS, activateSurch, activateRuee } from '../core/game.js';
import { drawMine, cellAt, cellSize } from '../render/view.js';
import { drawGauge, drawFloaters, spawnImpact, stepImpact, drawImpact, drawPicks, spawnPick, stepFly, drawFly, drawMarkers, spawnMinerVisit, stepVisits, drawMinerVisits } from '../render/hud-fx.js';

const $ = (id) => document.getElementById(id);
const canvas = $('view');
const ctx = canvas.getContext('2d');

// Minerai-monnaie : icône par ordre ORES (cuivre, fer, or, cristal)
const ORE_ICON = {
  cuivre: 'assets/v4-etalon/ore-copper.svg',
  fer: 'assets/v4-etalon/ore-iron.svg',
  or: 'assets/v4-etalon/ore-gold.svg',
  cristal: 'assets/v4-etalon/ore-crystal.svg',
};
const ORE_COLOR = { cuivre: '#FF8A3D', fer: '#4FC3FF', or: '#FFD93D', cristal: '#D68CFF' };
const ORE_LABEL = { cuivre: 'cuivre', fer: 'fer', or: 'or', cristal: 'cristal' };

const loadImage = (src) =>
  new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ok(null);
    img.src = src;
  });

const images = { rock: [], ores: [], ore: null, drill: null, miner: null, pick: [], minerSkins: [], minerPose: {}, gaugeFrame: null, gaugeArt: {} };
let state;
const queue = [];
const QUEUE_MAX = 64;                         // B6 : les taps en trop sont jetés
function enqueue(a) {
  if (queue.length < QUEUE_MAX) queue.push(a);
}
const fx = { floaters: [], slide: 0, hits: [], shards: [], shake: 0, flash: 0, picks: [] };
let acc = 0;
let last = performance.now();
let lastSave = 0;
let lastBoards = 0;
let bannerTimer = null;

// ---- saisie ----
// Saisie multi-pointeurs (B4, B5) : un état par pointeur, capture pour ne pas perdre le doigt.
const pointers = new Map();
function cellFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  return { cell: cellAt(x, y, canvas.clientWidth, 0, state.rows.length), x, y };
}
function hit(cell, x, y) {
  if (cell >= 0) enqueue({ type: 'tap', cell, x, y });
}
canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  canvas.setPointerCapture?.(e.pointerId);
  const { cell, x, y } = cellFromEvent(e);
  hit(cell, x, y);
  const p = { cell, x, y, timer: null };
  p.timer = setInterval(() => {
    if (p.cell >= 0) enqueue({ type: 'tap', cell: p.cell, x: p.x, y: p.y });
  }, 250);
  pointers.set(e.pointerId, p);
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const { cell, x, y } = cellFromEvent(e);
  p.x = x;
  p.y = y;
  if (cell !== p.cell) {
    p.cell = cell;
    hit(cell, x, y);
  }
});
const endPointer = (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  clearInterval(p.timer);
  pointers.delete(e.pointerId);
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);

// ---- boutique ----
$('shopBtn').addEventListener('click', () => openShop(true));
$('shopClose').addEventListener('click', () => openShop(false));
document.querySelectorAll('[data-stab]').forEach((b) =>
  b.addEventListener('click', () => {
    shopTab = b.dataset.stab;
    renderShop();
  }),
);
$('shop').addEventListener('click', (e) => {
  if (e.target === $('shop')) return openShop(false);
  const up = e.target.closest('[data-up]');
  if (up && !up.disabled) enqueue({ type: 'buyUpgrade', code: up.dataset.up });
  if (e.target.closest('[data-miner]') && !e.target.closest('[data-miner]').disabled) enqueue({ type: 'buyMiner' });
  const sp = e.target.closest('[data-spec]');
  if (sp && !sp.disabled) enqueue({ type: 'buySpec', spec: sp.dataset.spec });
  if (e.target.closest('[data-ferveur]')) enqueue({ type: 'ferveur' });
  if (e.target.closest('[data-surch]')) enqueue({ type: 'surch' });
  if (e.target.closest('[data-ruee]')) enqueue({ type: 'ruee' });
  const sf = e.target.closest('[data-surface]');
  if (sf && !sf.disabled) enqueue({ type: 'buySurface', id: Number(sf.dataset.surface) });
  if (e.target.closest('[data-prestige]')) doPrestige();
});
function openShop(open) {
  $('shop').hidden = !open;
  if (open) renderShop();
}
function doPrestige() {
  const r = prestige(state);
  if (!r) return;
  queue.length = 0;
  state = r.state;
  lastBoards = state.rowsCleared;
  openShop(false);
  showBanner(`Remontée · +${r.gain} diamant${r.gain > 1 ? 's' : ''}`);
  persist();
}
$('offlineOk').addEventListener('click', () => ($('offline').hidden = true));

function showBanner(text) {
  const b = $('banner');
  b.textContent = text;
  b.hidden = false;
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => (b.hidden = true), 1800);
}

// ---- interface ----
const r1 = (x) => (Math.round(x * 10) / 10).toString().replace('.', ',');
const pct = (x) => `${Math.round(x * 100)} %`;

function renderHud() {
  for (const ore of ORES) $(`w-${ore}`).textContent = fmt(Math.floor(state.wallet[ore]));
  $('crystals').textContent = String(state.crystals);
  const d = depthM(state);
  const next = [50, 200, 500].find((p) => p > d) ?? 500;
  $('depth').textContent = `${d} m`;
  const info = layerInfo(d);
  const ev = state.ev && state.ev.id ? ` · ${EVENTS[state.ev.id].name}` : '';
  $('depthNext').textContent = `${info.layer} · ${info.sub}${ev} — jalon ${info.nextMilestone} m`
    + (info.nextLayer ? ` — ${info.nextLayer} à ${info.nextM} m` : '');
}

// Effet « maintenant → après » pour une amélioration.
function previewText(code) {
  const lvl = state.up[code];
  const s2 = { ...state, up: { ...state.up, [code]: lvl + 1 } };
  if (['A1', 'B1', 'C1', 'D2'].includes(code)) return `${tapPower(state)} → ${tapPower(s2)} dégâts de tap`;
  if (['A2', 'B2', 'C2'].includes(code)) return `${r1(minerDps(state))} → ${r1(minerDps(s2))} dégâts/s`;
  if (code === 'D1') return `${pct(filonChance(state))} → ${pct(filonChance(s2))} de filon`;
  if (code === 'E2') return `${pct(minerFilonChance(state))} → ${pct(minerFilonChance(s2))} de filon (mineurs)`;
  if (code.startsWith('E')) return `${r1(minerDps(state))} → ${r1(minerDps(s2))} dégâts/s`;
  if (code === 'B3') return 'Débloque la spécialisation des mineurs';
  return '';
}

function costTag(cur, cost, ok) {
  return `<span class="cost ${ok ? '' : 'short'}"><img src="${ORE_ICON[cur]}" alt="" width="20" height="20">${fmt(cost)}</span>`;
}

function upgradeRow(code) {
  const u = ALL_UPGRADES[code];
  const lvl = state.up[code];
  const max = lvl >= u.max;
  const unlocked = palierUnlocked(state, code);
  const cost = upgradeCost(state, code);
  const ok = !max && unlocked && state.wallet[u.cur] >= cost;
  const status = max ? 'max' : !unlocked ? `🔒 dès P${u.unlock}` : `niv ${lvl}/${u.max}`;
  return `
    <article class="card ${unlocked ? '' : 'locked'}">
      <img src="${ORE_ICON[u.cur]}" alt="" width="44" height="44">
      <div class="grow">
        <b>${u.name} · <span class="lvl">${status}</span></b>
        <small>${previewText(code)}</small>
      </div>
      <button class="buy ${ok ? 'b-primary' : 'b-off'}" data-up="${code}" ${ok ? '' : 'disabled'}>${costTag(u.cur, cost, ok)}</button>
    </article>`;
}

let shopTab = 'mineurs';
let lastEvent = null;

function boostBusy() {
  return state.fervent > 0 || state.surch > 0 || state.ruee > 0;
}

function renderShop() {
  const mCost = minerCost(state.miners);
  const mOk = state.wallet.cuivre >= mCost;
  const free = untrainedMiners(state);
  const sCost = specCost(state);
  const sOk = canSpecialize(state) && state.wallet.or >= sCost;
  const specBtn = (spec, label, desc) =>
    `<button class="node ${sOk ? 'can' : 'locked'}" data-spec="${spec}" ${sOk ? '' : 'disabled'}>
      <b>${label}</b><small>${desc}</small><span class="ncost">${costTag('or', sCost, sOk)}</span></button>`;

  // Onglet Mineurs : tout ce qui travaille seul
  const mineurs = `
    <p class="help">Les mineurs creusent seuls, même quand tu ne touches pas l'écran.</p>
    <article class="card">
      <span class="emoji">🤖</span>
      <div class="grow">
        <b>Mineur · ${state.miners} au total</b>
        <small>${r1(minerDps(state))} dégâts/s · ${free} libre${free > 1 ? 's' : ''}</small>
      </div>
      <button class="buy ${mOk ? 'b-primary' : 'b-off'}" data-miner ${mOk ? '' : 'disabled'}>${costTag('cuivre', mCost, mOk)}</button>
    </article>
    ${['A2', 'B2', 'C2', 'B3'].map(upgradeRow).join('')}
    <h3 class="tree">Spécialisation</h3>
    <p class="help">${canSpecialize(state)
      ? `Un mineur libre à spécialiser (${free} libre${free > 1 ? 's' : ''}).`
      : 'Demande : Formation achetée, Mineur I au niveau 5, palier P2 atteint, et un mineur libre.'}</p>
    <div class="nodes">
      ${specBtn('foreur', 'Foreur', '+50 % dégâts/s')}
      ${specBtn('prospecteur', 'Prospecteur', 'Filons ×2, −20 % dégâts/s')}
    </div>
    <p class="goalsTitle">Améliorations des mineurs</p>
    ${['E1', 'E2', 'E3', 'E4', 'M1', 'M2', 'M3', 'M4', 'X4', 'X5', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'].map(upgradeRow).join('')}`;

  // Onglet Pioche : tout ce qui améliore le clic
  const pioche = `
    <p class="help">Chaque coup de la pioche donne des minerais. Ces améliorations rendent chaque coup plus fort ou plus rare à rater.</p>
    ${['A1', 'B1', 'C1', 'D2', 'D1', 'A4', 'A5', 'A6', 'A7', 'B4', 'B5', 'B6', 'X1', 'X2', 'X3', 'X6'].map(upgradeRow).join('')}
    <p class="goalsTitle">Ferveur</p>
    <button class="buy wide ${state.fervent > 0 || state.ferveurCd > 0 ? 'b-off' : 'b-secondary'}" data-ferveur ${state.fervent > 0 || state.ferveurCd > 0 ? 'disabled' : ''}>
      ${state.fervent > 0 ? `Active : ${Math.ceil(state.fervent)} s` : state.ferveurCd > 0 ? `Recharge : ${Math.ceil(state.ferveurCd)} s` : `Ferveur : +50 % dégâts pendant ${FERVEUR.duration} s`}
    </button>
    <p class="goalsTitle">Boosts (un seul à la fois)</p>
    <button class="buy wide ${state.surch > 0 || state.surchCd > 0 || boostBusy() ? 'b-off' : 'b-secondary'}" data-surch ${state.surch > 0 || state.surchCd > 0 || boostBusy() ? 'disabled' : ''}>
      ${state.surch > 0 ? `Surchauffe active : ${Math.ceil(state.surch)} s` : state.surchCd > 0 ? `Surchauffe : ${Math.ceil(state.surchCd)} s` : 'Surchauffe : autoclick ×2 pendant 10 s'}
    </button>
    <button class="buy wide ${state.ruee > 0 || state.rueeCd > 0 || boostBusy() ? 'b-off' : 'b-secondary'}" data-ruee ${state.ruee > 0 || state.rueeCd > 0 || boostBusy() ? 'disabled' : ''}>
      ${state.ruee > 0 ? `Ruée active : ${Math.ceil(state.ruee)} s` : state.rueeCd > 0 ? `Ruée : ${Math.ceil(state.rueeCd)} s` : 'Ruée : critiques ×2 pendant 20 s'}
    </button>
    <p class="goalsTitle">Objectifs</p>
    <ul class="goals">${GOALS.map((g) => `<li class="${state.goals[g.id] ? 'done' : ''}">${state.goals[g.id] ? '✔' : '○'} ${g.label}</li>`).join('')}</ul>`;

  setIfChanged($('mineurs'), mineurs);
  setIfChanged($('pioche'), pioche);
  document.querySelectorAll('[data-stab]').forEach((b) => b.classList.toggle('on', b.dataset.stab === shopTab));
  $('mineurs').hidden = shopTab !== 'mineurs';
  $('pioche').hidden = shopTab !== 'pioche';
  $('prestige').hidden = shopTab !== 'prestige';
  $('collection').hidden = shopTab !== 'collection';
  if (shopTab === 'prestige') renderPrestigeTab();
  if (shopTab === 'collection') renderCollection();
}

function renderPrestigeTab() {
  const p = prestigePreview(state);
  const bonusNow = Math.round((1 + 0.1 * state.crystals - 1) * 100);
  const bonusAfter = Math.round(p.total * 0.1 * 100);
  setIfChanged($('prestige'), `
    <img src="assets/v5-ui/icon-prestige-recraft.webp" alt="" width="56" height="56" style="display:block;margin:0 auto 6px">
    <p class="help">Remonter en surface remet la mine à zéro. Tu gardes tes <b>diamants</b> (+10 % de minerais chacun) et l'arbre.</p>
    <article class="card">
      <span class="emoji">💎</span>
      <div class="grow">
        <b>Diamants : ${state.crystals} (bonus +${bonusNow} %)</b>
        <small>Profondeur max : ${p.depth} m</small>
        <small>Après remontée : bonus +${bonusAfter} %</small>
      </div>
    </article>
    <button class="buy wide ${p.allowed ? 'b-danger' : 'b-off'}" data-prestige ${p.allowed ? '' : 'disabled'}>
      ${p.allowed ? `Remonter : +${p.gain} diamant${p.gain > 1 ? 's' : ''}` : 'Atteins P1 (50 m) pour remonter'}
    </button>
    <h3 class="tree">Arbre de surface</h3>
    <div class="nodes">${SURFACE.map((n) => {
      const owned = surfaceOwned(state, n.id);
      const reqOk = !n.req || surfaceOwned(state, n.req);
      const can = !owned && reqOk && n.live && state.crystals >= n.cost;
      const cls = owned ? 'owned' : can ? 'can' : 'locked';
      return `<button class="node ${cls}" data-surface="${n.id}" ${can ? '' : 'disabled'}>
        <b>${owned ? '✔ ' : ''}${n.name}</b>
        <small>${n.effect}${n.live ? '' : ' (bientôt)'}</small>
        <span class="ncost">${owned ? 'acquis' : n.cost + ' 💎'}</span>
      </button>`;
    }).join('')}</div>`);
}

// Ne réécrit le DOM que si le contenu change : sinon le bouton sous le doigt disparaît avant le clic (iOS).
function setIfChanged(el, html) {
  if (el.dataset.html !== html) {
    el.dataset.html = html;
    el.innerHTML = html;
  }
}

// ---- boucle ----
function frameBody(now) {
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  acc += dt;
  while (acc >= TICK_SEC) {
    acc -= TICK_SEC;
    while (queue.length) {
      const a = queue.shift();
      const res = applyAction(state, a);
      if (a.type === 'tap' && res.hit > 0) {
        const cs = cellSize(canvas.clientWidth);
        const r = Math.floor(a.cell / COLS);
        const c = a.cell % COLS;
        const cx = c * cs + cs / 2;
        const cy = r * cs + cs / 2;
        spawnImpact(fx, cx, cy, res.hit, state.rows[r] ? state.rows[r][c] : 0, res.filon);
        // Pas de "+N" sur la pierre : le gain part vers le compteur du HUD (pioche animée à la place)
        const lvl = ['A1', 'B1', 'C1', 'D2'].filter((k) => state.up[k] > 0).length;
        spawnPick(fx, cx - cs * 0.6, cy + cs * 0.7, Math.max(0, lvl - 1), cs); // pivot du manche, la tête frappe la case
        fx.jolt = { r, c, t: 0 };
        if (res.treasure) fx.floaters.push({ x: cx, y: cy - cs * 0.3, life: 1.6, vy: -0.8, text: res.treasure.text, crit: true });
        if (res.pepite) navigator.vibrate?.(18);
        flyOre(res.gain, cx, cy);
      }
    }
    const r = tick(state);
    for (const j of r.jalons) showBanner(`Jalon ${j.m} m : +60 s de production${j.dmg100 ? ' · +1 % dégâts' : ''}${j.treasure ? ' · ' + j.treasure.text : ''}`);
    if (state.ev && state.ev.id !== lastEvent) { lastEvent = state.ev.id; if (lastEvent) showBanner(`Événement : ${EVENTS[lastEvent].name}`); }
    if (r.pepites.length) navigator.vibrate?.(18);
    // coups des mineurs : éclats + petit mineur qui frappe (limité pour rester fluide)
    const cs0 = cellSize(canvas.clientWidth);
    for (const h of r.hits.slice(0, 3)) {
      const cx = h.c * cs0 + cs0 / 2;
      const cy = h.r * cs0 + cs0 / 2;
      spawnMinerVisit(fx, cx, cy, h.variant);
      if (fx.shards.length < 80) spawnImpact(fx, cx, cy, h.dmg, state.rows[h.r] ? state.rows[h.r][h.c] : 0, h.filon, false);
    }
    for (const id of r.goals) showBanner(`Objectif : ${GOALS.find((g) => g.id === id).label}`);
  }
  if (state.rowsCleared !== lastBoards) {
    showBanner(`Niveau ${state.rowsCleared} · ${depthM(state)} m`);
    lastBoards = state.rowsCleared;
  }

  stepImpact(fx, dt);
  stepFly(fx, dt);
  stepVisits(fx, dt);
  for (const p of fx.floaters) {
    p.y += p.vy;
    p.life -= dt * 1.4;
  }
  fx.floaters = fx.floaters.filter((p) => p.life > 0);

  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const sh = fx.shake || 0;
  if (sh > 0.1) ctx.translate((Math.random() - 0.5) * sh * 2, (Math.random() - 0.5) * sh * 2);

  const pal = palierOf(depthM(state));
  images.ore = images.ores[pal] ?? images.ores[0];

  drawMine(ctx, w, h, state, images, fx);
  drawMarkers(ctx, w, state, now);
  const stage = minerStage(state);
  // Chaque coup de mineur prend la skin de sa variante (base, foreur, prospecteur) au stade courant
  const poseFor = (variant) => ({
    rest: images.minerSkinsBy?.[variant]?.[stage] || images.miner,
    // Poses de frappe : seulement pour la variante base (les autres : animation légère)
    ...(variant === 'base' ? images.minerPose[stage] || {} : {}),
  });
  drawMinerVisits(ctx, fx, cellSize(w), poseFor);
  drawImpact(ctx, fx);
  drawPicks(ctx, fx, images.pick);
  drawFly(ctx, fx);
  drawFloaters(ctx, fx);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawGauge(ctx, w, h, depthM(state), 90, images.gaugeFrame, state.maxDepth, images.gaugeArt);

  renderHud();
  if (now - lastSave > 5000) {
    lastSave = now;
    persist();
  }
}

// B1 : une exception dans une image ne doit pas arrêter la boucle.
function frame(now) {
  try {
    frameBody(now);
  } catch (err) {
    console.error('DeepMine : erreur dans la boucle de rendu', err);
  }
  requestAnimationFrame(frame);
}

function persist() {
  try {
    state.lastSeen = Date.now();
    saveState(localStorage, state);
  } catch {
    // stockage plein ou désactivé
  }
}

setInterval(() => {
  if (!$('shop').hidden) renderShop();
}, 400);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) persist();
});
addEventListener('pagehide', persist);

// ---- démarrage ----
async function start() {
  state = loadState(localStorage) ?? createState();
  lastBoards = state.rowsCleared;
  images.rock = await Promise.all(ASSETS.rock.map((vs) => Promise.all(vs.map(loadImage))));
  // Variante a par palier : PNG v5 si présent, sinon SVG v4
  for (let p = 0; p < ASSETS.rockPngA.length; p++) {
    const png = await loadImage(ASSETS.rockPngA[p]);
    if (png) images.rock[p][0] = png;
  }
  images.ores = await Promise.all(ORES.map((o) => loadImage(ORE_ICON[o])));
  images.drill = await loadImage(ASSETS.drill);
  images.miner = await loadImage(ASSETS.miner);
  // Skins mineur par stade : PNG v5, repli sur le SVG v4 image par image
  images.minerSkinsBy = {};
  for (const [variant, list] of Object.entries(ASSETS.minerSkinVar)) {
    const skins = await Promise.all(list.map(loadImage));
    images.minerSkinsBy[variant] = skins.map((img) => img || images.miner);
  }
  images.minerSkins = images.minerSkinsBy.base;
  images.minerPose = {};
  images.gaugeFrame = ASSETS.gaugeFrame ? await loadImage(ASSETS.gaugeFrame) : null; // habillage de la jauge (optionnel)
  images.gaugeArt = {};
  for (const [k, p] of Object.entries(ASSETS.gaugeArt)) images.gaugeArt[k] = await loadImage(p);
  for (const [st, p] of Object.entries(ASSETS.minerPose)) {
    images.minerPose[st] = { up: await loadImage(p.up), hit: await loadImage(p.hit) };
  }
  // Pioches : PNG v5 si présents, sinon SVG v4 (repli image par image)
  const pngs = await Promise.all(ASSETS.pickaxePng.map(loadImage));
  const svgs = await Promise.all(ASSETS.pickaxe.map(loadImage));
  images.pick = pngs.map((img, i) => img || svgs[i]).filter(Boolean);
  if (state.lastSeen && Date.now() - state.lastSeen > 60_000) {
    const r = offline(state, Date.now() - state.lastSeen);
    if (r.produced > 0) {
      const h = (r.sec / 3600).toFixed(1).replace('.', ',');
      $('offlineTxt').textContent = `Absence : ${h} h (plafond 8 h). Tes mineurs ont récolté +${fmt(r.produced)} minerais.`;
      $('offline').hidden = false;
    }
  }
  requestAnimationFrame((t) => {
    last = t;
    requestAnimationFrame(frame);
  });
}
start();

// Icône du minerai qui part de la case et vole vers le compteur du HUD.
function flyOre(gain, x, y) {
  const key = ORES[palierOf(depthM(state))];
  const chip = document.getElementById(`w-${key}`)?.closest('.ore');
  const rect = canvas.getBoundingClientRect();
  if (!chip || !gain) return;
  const cr = chip.getBoundingClientRect();
  fx.fly = fx.fly || [];
  fx.fly.push({
    x, y, t: 0,
    tx: cr.left + cr.width / 2 - rect.left,
    ty: cr.top + cr.height / 2 - rect.top,
    img: images.ores[ORES.indexOf(key)],
  });
  chip.classList.remove('bump');
  void chip.offsetWidth;
  chip.classList.add('bump');
}

// Onglet Collection : musée (fossiles), gemmes, reliques, et bonus actifs.
const TREASURE_NAME = { fossile: 'Fossile', gemme: 'Gemme', geode: 'Géode', bourse: 'Bourse', coffre: 'Coffre', 'pepite-geante': 'Pépite géante', rune: 'Rune', relique: 'Relique' };
function renderCollection() {
  const slot = (src, on) => `<span class="slot ${on ? '' : 'off'}">${on ? `<img src="${src}" alt="" width="40" height="40">` : '?'}</span>`;
  const museum = ORES.map((ore, i) => {
    const n = state.museum[i];
    const row = Array.from({ length: MUSEUM_SLOTS }, (_, k) => slot(ASSETS.treasure.fossile, k < n)).join('');
    const bonus = n >= MUSEUM_SLOTS ? '+5 % ✔' : `${n}/${MUSEUM_SLOTS}`;
    return `<div class="crow"><b>Musée P${i}</b><span class="slots">${row}</span><em>${bonus}</em></div>`;
  }).join('');
  const gemTotal = state.gems.reduce((a, b) => a + b, 0);
  const gems = [1, 2, 3].map((p) => {
    const row = Array.from({ length: GEM_SLOTS[p] }, (_, k) => slot(ASSETS.treasure.gemme, k < state.gems[p])).join('');
    return `<div class="crow"><b>Gemmes P${p}</b><span class="slots">${row}</span></div>`;
  }).join('');
  const relicN = RELIC_MAX;
  const relicTotal = state.relics.tap + state.relics.miner + state.relics.filon;
  const relics = `<div class="crow"><b>Reliques</b><span class="slots">${Array.from({ length: relicN }, (_, k) => slot(ASSETS.treasure.relique, k < relicTotal)).join('')}</span><em>${state.relicDone ? '3 ◆ reçus' : relicTotal + '/' + relicN}</em></div>`;
  const bonusTxt = ORES.map((ore, i) => `${ore} +${Math.round(collectionBonus(state, i) * 100)} %`).join(' · ');
  setIfChanged($('collection'), `
    <p class="hint">Bonus actifs : ${bonusTxt} · Gemmes : ${gemTotal}</p>
    ${museum}${gems}${relics}
    <p class="hint">Les fossiles et les gemmes restent après le prestige. Les reliques repartent à zéro.</p>${succesList()}`);
}

// Succès (spec v4 §4) : liste et état, dans l'onglet Collection.
const SUCC_NAME = { premier: 'Premier coup (100 coups)', casseur: 'Casseur (1 000 cailloux)', critique: 'Critique (500 critiques)', chaine: 'Chaîne (100 coups voisins)', equipe: 'Équipe (10 mineurs)', p1: 'Palier P1 atteint', p2: 'Palier P2 atteint', p3: 'Palier P3 atteint' };
function succesList() {
  return `<p class="goalsTitle">Succès</p><ul class="goals">${SUCCESS.map((s) => `<li class="${state.stat.done[s.id] ? 'done' : ''}">${state.stat.done[s.id] ? '✔' : '○'} ${SUCC_NAME[s.id]}</li>`).join('')}</ul>`;
}

// Service worker (hors-ligne, mise à jour contrôlée). Absent dans un aperçu sans HTTPS : on ignore l'échec.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
