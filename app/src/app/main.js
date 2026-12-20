// APP : boucle à pas fixe, file d'actions, saisie, boutique, sauvegarde, hors-ligne.
import { TICK_SEC, applyAction, tick, createState, depthM, GOALS, prestige, prestigePreview, offline, filonChance, tapPower, minerDps, minerCost, upgradeCost, palierUnlocked, UPGRADES, SURFACE, ALL_UPGRADES, minerStage, layerInfo, EVENTS, surfaceOwned, canSpecialize, specCost, untrainedMiners, M, COLS, ORES, oreShares, palierOf, FERVEUR, MINER_UPGRADES, minerFilonChance, upgradePlan, rebuildRows } from '../core/game.js';
import { fmt } from '../core/bignum.js';
import { loadState, saveState } from '../save/save.js';
import { ASSETS } from '../render/theme.js';
import { MUSEUM_SLOTS, GEM_SLOTS, RELIC_MAX, collectionBonus, SUCCESS, activateSurch, activateRuee } from '../core/game.js';
import { drawMine, cellAt, gridDims, pointToCell, GRID_RESERVE } from '../render/view.js';
// Répétition « maintenir » : même logique que src/app/hold.js (testée là-bas).
// Inlinée ici : un fichier de module manquant sur le dépôt bloquait tout le jeu au démarrage.
function tapsDue(lastMs, nowMs, intervalMs, cap = 5) {
  const elapsed = nowMs - lastMs;
  if (!(elapsed >= intervalMs)) return { count: 0, last: lastMs };
  const raw = Math.floor(elapsed / intervalMs);
  if (raw > cap) return { count: cap, last: nowMs };
  return { count: raw, last: lastMs + raw * intervalMs };
}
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

// ---- journal d'erreurs (visible dans Réglages, sans console sur iPhone) ----
const ERR_KEY = 'deepmine.errors';
const errLog = (() => {
  try { return JSON.parse(localStorage.getItem(ERR_KEY) || '[]'); } catch { return []; }
})();
function logError(where, err) {
  const msg = (err && (err.stack || err.message)) || String(err);
  errLog.push({ t: new Date().toISOString().slice(11, 19), where, msg: String(msg).slice(0, 300) });
  while (errLog.length > 30) errLog.shift();
  try { localStorage.setItem(ERR_KEY, JSON.stringify(errLog.slice(-20))); } catch { /* stockage plein */ }
  renderErrLog();
}
function renderErrLog() {
  const el = document.getElementById('errLog');
  if (el) el.textContent = errLog.length ? errLog.map((e) => `${e.t} [${e.where}] ${e.msg}`).join('\n') : 'Aucune erreur.';
}

const loadImage = (src) =>
  new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => { logError('image', src); ok(null); };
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
  return pointToCell(e.clientX, e.clientY, canvas.getBoundingClientRect(), canvas.clientWidth, state.rows.length, 0, canvas.clientHeight - GRID_RESERVE);
}
function hit(cell, x, y) {
  if (cell >= 0) enqueue({ type: 'tap', cell, x, y });
}
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  canvas.setPointerCapture?.(e.pointerId);
  const { cell, x, y } = cellFromEvent(e);
  hit(cell, x, y);
  const p = { cell, x, y, last: performance.now() };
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
  pointers.delete(e.pointerId);
};
// Un seul minuteur pour tous les doigts : 150 ms entre deux coups maintenus.
const HOLD_TAP_MS = 150;
function holdTick() {
  const now = performance.now();
  for (const p of pointers.values()) {
    if (p.cell < 0) continue;
    const r = tapsDue(p.last, now, HOLD_TAP_MS);
    for (let i = 0; i < r.count; i++) enqueue({ type: 'tap', cell: p.cell, x: p.x, y: p.y });
    p.last = r.last;
  }
  // Achat maintenu : après 400 ms, un achat toutes les 110 ms.
  if (buyHold) {
    const r = tapsDue(buyHold.last, now, 110, 3);
    for (let i = 0; i < r.count; i++) enqueue({ type: 'buyUpgradeN', code: buyHold.code, n: buyHold.n });
    buyHold.last = r.last;
  }
}
setInterval(holdTick, 40);
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);

// ---- boutique ----
// Maintenir un bouton d'achat : un achat immédiat, puis répétition après 400 ms.
let buyHold = null;
$('shop').addEventListener('pointerdown', (e) => {
  const bu = e.target.closest('[data-buy]');
  if (!bu || bu.disabled) return;
  const n = bu.dataset.n === 'max' ? 'max' : Number(bu.dataset.n);
  enqueue({ type: 'buyUpgradeN', code: bu.dataset.buy, n });
  const row = bu.closest('.urow');
  if (row) {
    row.classList.remove('flash');
    void row.offsetWidth;                        // redémarre l'animation
    row.classList.add('flash');
  }
  const now = performance.now();
  buyHold = { code: bu.dataset.buy, n, last: now + 290 };   // premier répétition à 400 ms
});
const stopBuyHold = () => { buyHold = null; };
document.addEventListener('pointerup', stopBuyHold);
document.addEventListener('pointercancel', stopBuyHold);
$('shop').addEventListener('animationend', (e) => {
  if (e.target.classList && e.target.classList.contains('urow')) e.target.classList.remove('flash');
});
// Poignée de la boutique : glisser vers le haut = 75 %, vers le bas = 50 % ou fermer.
let gripDrag = null;
$('shopGrip').addEventListener('pointerdown', (e) => {
  gripDrag = { y: e.clientY, tall: $('shop').classList.contains('tall') };
  $('shopGrip').setPointerCapture?.(e.pointerId);
});
$('shopGrip').addEventListener('pointerup', (e) => {
  if (!gripDrag) return;
  const dy = e.clientY - gripDrag.y;
  const tall = gripDrag.tall;
  gripDrag = null;
  if (dy < -40) $('shop').classList.add('tall');
  else if (dy > 40 && tall) $('shop').classList.remove('tall');
  else if (dy > 80) openShop(false);
});
$('shopGrip').addEventListener('pointercancel', () => { gripDrag = null; });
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
  const md = e.target.closest('[data-mode]');
  if (md) { const c = md.dataset.mode; rowMode.set(c, nextMode(rowMode.get(c) || 1)); renderShop(); return; }
  const fl = e.target.closest('[data-filter]');
  if (fl) { shopFilter = fl.dataset.filter; renderShop(); return; }
  // L'achat part au pointerdown (voir plus bas) ; le clic clavier reste pris en charge ici.
  const bu = e.target.closest('[data-buy]');
  if (bu && !bu.disabled && e.detail === 0) enqueue({ type: 'buyUpgradeN', code: bu.dataset.buy, n: bu.dataset.n === 'max' ? 'max' : Number(bu.dataset.n) });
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
  // Une seule ligne courte : la couche, puis le prochain jalon.
  $('depthNext').textContent = `${info.layer}${ev} · jalon ${info.nextMilestone} m`;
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
  // Repli : l'effet défini dans game.js (niveau actuel → niveau suivant), toujours une ligne.
  const u = ALL_UPGRADES[code];
  if (u && typeof u.eff === 'function') {
    const a = u.eff(lvl);
    const b = u.eff(lvl + 1);
    return a === b ? `${b}` : `${a} → ${b}`;
  }
  return 'Effet à venir';
}

function costTag(cur, cost, ok) {
  return `<span class="cost ${ok ? '' : 'short'}"><img src="${ORE_ICON[cur]}" alt="" width="20" height="20">${fmt(cost)}</span>`;
}

// ---- Boutique variante C : filtre, tri par prix, achat ×1 / ×10 / max ----
const MINEUR_RE = /^(A2|B2|C2|B3|E\d|M\d|T\d)$/;
const MINEUR_CODES = Object.keys(ALL_UPGRADES).filter((c) => MINEUR_RE.test(c));
const PIOCHE_CODES = Object.keys(ALL_UPGRADES).filter((c) => !MINEUR_RE.test(c));
let shopFilter = 'achetables';            // 'achetables' | 'tout'
const rowMode = new Map();                // code → 1 | 10 | 'max'
const nextMode = (m) => (m === 1 ? 10 : m === 10 ? 'max' : 1);
const seenBuyable = new Set();
const newMark = {};

// Informations d'une ligne : état, prochain coût, achat possible pour le mode choisi.
function rowInfo(code) {
  const u = ALL_UPGRADES[code];
  const lvl = state.up[code];
  const max = lvl >= u.max;
  const unlocked = palierUnlocked(state, code);
  const mode = rowMode.get(code) || 1;
  const plan = upgradePlan(state, code, mode);
  const cost1 = upgradeCost(state, code);
  const buyable = !max && unlocked && state.wallet[u.cur] >= cost1;
  return { u, lvl, max, unlocked, mode, plan, cost1, buyable, cur: u.cur };
}

function filterBar(codes) {
  const nb = codes.filter((c) => rowInfo(c).buyable).length;
  const on = (f) => (shopFilter === f ? 'on' : '');
  return `<div class="seg">
    <button class="${on('achetables')}" data-filter="achetables">Achetables${nb ? ` · ${nb}` : ''}</button>
    <button class="${on('tout')}" data-filter="tout">Tout</button>
  </div>
  <small class="sortnote">Tri : prix croissant</small>`;
}

// Rendu d'une section : lignes visibles, triées par prix croissant.
function renderSection(codes) {
  const infos = codes.map((c) => ({ c, i: rowInfo(c) }));
  const nextLocked = infos.find((x) => !x.i.unlocked && !x.i.max);
  let rows = infos.filter(({ c, i }) => shopFilter === 'tout'
    || (i.unlocked && !i.max) || (nextLocked && nextLocked.c === c));
  rows.sort((a, b) => (a.i.max - b.i.max) || (a.i.cost1 - b.i.cost1));
  return rows.map(({ c, i }) => urow(c, i)).join('');
}

function urow(code, i) {
  const { u, lvl, max, unlocked, mode, plan } = i;
  const status = max ? 'max' : !unlocked ? `🔒 dès P${u.unlock}` : `niv ${lvl}/${u.max}`;
  const ok = plan.affordable > 0;
  const modeLabel = mode === 'max' ? 'max' : `×${mode}`;
  const shown = ok ? plan.totalAff : plan.totalAll;
  const n = mode === 'max' ? 'max' : mode;
  return `
    <article class="card urow ${unlocked ? '' : 'locked'}">
      <img src="${ORE_ICON[u.cur]}" alt="" width="44" height="44">
      <div class="grow">
        <b>${u.name}</b>
        <small class="lvl">${status}</small>
        <small>${previewText(code)}</small>
      </div>
      ${max ? '' : `<button class="chip" data-mode="${code}" aria-label="Quantité">${modeLabel}</button>`}
      ${max ? '' : `<button class="buy ${ok ? 'b-primary' : 'b-off'}" data-buy="${code}" data-n="${n}" ${ok ? '' : 'disabled'}>${costTag(u.cur, shown, ok)}${ok && plan.affordable < plan.wanted ? `<span>${plan.affordable}/${plan.wanted}</span>` : ''}</button>`}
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
    <h3 class="tree">Spécialisation</h3>
    <p class="help">${canSpecialize(state)
      ? `Un mineur libre à spécialiser (${free} libre${free > 1 ? 's' : ''}).`
      : 'Demande : Formation achetée, Mineur I au niveau 5, palier P2 atteint, et un mineur libre.'}</p>
    <div class="nodes">
      ${specBtn('foreur', 'Foreur', '+50 % dégâts/s')}
      ${specBtn('prospecteur', 'Prospecteur', 'Filons ×2, −20 % dégâts/s')}
    </div>
    <p class="goalsTitle">Améliorations des mineurs</p>
    ${renderSection(MINEUR_CODES)}`;

  // Onglet Pioche : tout ce qui améliore le clic
  const pioche = `
    <p class="help">Chaque coup de la pioche donne des minerais. Ces améliorations rendent chaque coup plus fort ou plus rare à rater.</p>
    ${renderSection(PIOCHE_CODES)}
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

  // Pastilles : une amélioration devient achetable dans un onglet fermé
  for (const [tab, codes] of [['mineurs', MINEUR_CODES], ['pioche', PIOCHE_CODES]]) {
    const buyable = codes.filter((c) => rowInfo(c).buyable);
    if (shopTab === tab) { buyable.forEach((c) => seenBuyable.add(c)); newMark[tab] = false; }
    else if (buyable.some((c) => !seenBuyable.has(c))) newMark[tab] = true;
  }
  document.querySelectorAll('[data-stab]').forEach((b) => b.classList.toggle('dot', !!newMark[b.dataset.stab]));
  setIfChanged($('filterSlot'), shopTab === 'mineurs' ? filterBar(MINEUR_CODES) : shopTab === 'pioche' ? filterBar(PIOCHE_CODES) : '');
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
        const g = gridDims(canvas.clientWidth, canvas.clientHeight - GRID_RESERVE);
        const cs = g.cs;
        const r = Math.floor(a.cell / COLS);
        const c = a.cell % COLS;
        const cx = c * g.cw + g.cw / 2;
        const cy = r * g.ch + g.ch / 2;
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
    const g0 = gridDims(canvas.clientWidth, canvas.clientHeight - GRID_RESERVE);
    const cs0 = g0.cs;
    for (const h of r.hits.slice(0, 3)) {
      const cx = h.c * g0.cw + g0.cw / 2;
      const cy = h.r * g0.ch + g0.ch / 2;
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
  drawMarkers(ctx, gridDims(w, h - GRID_RESERVE), state, now);
  const stage = minerStage(state);
  // Chaque coup de mineur prend la skin de sa variante (base, foreur, prospecteur) au stade courant
  const poseFor = (variant) => ({
    rest: images.minerSkinsBy?.[variant]?.[stage] || images.miner,
    // Poses de frappe : seulement pour la variante base (les autres : animation légère)
    ...(variant === 'base' ? images.minerPose[stage] || {} : {}),
  });
  drawMinerVisits(ctx, fx, gridDims(w, h - GRID_RESERVE).cs, poseFor);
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

// B1 : une exception ne doit pas arrêter la boucle. Après 3 échecs de suite, une bannière propose de recharger la grille.
let frameFails = 0;
function frame(now) {
  try {
    frameBody(now);
    if (frameFails) { frameFails = 0; $('errBanner').hidden = true; }
  } catch (err) {
    frameFails += 1;
    logError('rendu', err);
    console.error('DeepMine : erreur dans la boucle de rendu', err);
    if (frameFails > 3) $('errBanner').hidden = false;
  }
  requestAnimationFrame(frame);
}
$('errFix').addEventListener('click', () => {
  try { rebuildRows(state); } catch (err) { logError('recharge', err); }
  frameFails = 0;
  $('errBanner').hidden = true;
});
$('errCopy').addEventListener('click', async () => {
  const text = document.getElementById('errLog').textContent;
  try { await navigator.clipboard.writeText(text); $('errCopy').textContent = 'Copié'; }
  catch { const r = document.createRange(); r.selectNodeContents(document.getElementById('errLog')); getSelection().removeAllRanges(); getSelection().addRange(r); }
});
renderErrLog();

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
  window.__deepmineStarted = true;   // la garde de index.html ne signale rien si le jeu tourne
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
