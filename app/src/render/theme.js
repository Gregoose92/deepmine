// Tokens visuels (ART.md §2, version cartoon). Un seul endroit à modifier pour changer la palette.
export const THEME = {
  bgTop: '#2A1B5E',        // violet nuit (fond mine, moins de gris)
  bgBottom: '#133E6B',     // bleu profond
  surface: '#3B2A8A',      // panneaux UI
  text: '#FFFFFF',
  outline: '#140C2E',      // contour épais de tout élément
  outlineWidth: 4,         // px
  hole: '#3A2415',         // trou creusé (terre sombre)
  dirt: '#7A5230',         // fond de terre continu : pas de grille visible
  dirtDark: '#5C3B22',     // taches de terre
  // Boutons de jeu : relief = fond + ombre basse + contour
  btn: {
    primary: { fill: '#3DE07A', shade: '#1E9E52' },  // acheter, creuser
    secondary: { fill: '#FFB020', shade: '#C97A00' }, // améliorer
    danger: { fill: '#FF5C7A', shade: '#B82C4A' },    // prestige / reset
  },
  action: '#3DE07A',       // barre de vie et accents
  // Boutique (v4) : fond de roche + voile, texte des boutons en contour sombre
  shop: { bg: 'assets/v4-etalon/shop-bg.svg', veil: 'rgba(20,12,46,0.6)', buyText: '#140C2E', buyDisabledOpacity: 0.8 },
  ore: { copper: '#FF8A3D', iron: '#4FC3FF', gold: '#FFD93D', crystal: '#D68CFF' },
};

export const ASSETS = {
  // Jeu d'assets v4 (étalon validé par Greg, 2026-12-19)
  // 3 variantes par palier (DA) ; la variante se choisit par hash de la case.
  rock: [0, 1, 2, 3].map((p) => ['a', 'b', 'c'].map((v) => `assets/v4-etalon/pebble-p${p}-${v}.svg`)),
  // Variante a : PNG Gemini v5 (repli sur le SVG v4 si absent). Variantes b et c : SVG v4 en attendant.
  rockPngA: [0, 1, 2, 3].map((p) => `assets/v5-gemini/pebble-p${p}-a.png`),
  ore: { copper: 'assets/v4-etalon/ore-copper.svg' },
  drill: 'assets/v4-etalon/machine-drill.svg',
  miner: 'assets/v4-etalon/miner.svg',
  // Habillage de la jauge de profondeur : mettre le PNG ici quand il existe (null = jauge simple).
  gaugeFrame: 'assets/v5-ui/gauge-frame.png',
  // Pièces de la jauge (DA) : remplissage, curseur, panneau de jalon, couronne de record
  gaugeArt: { fill: 'assets/v5-ui/gauge-fill.png', cursor: 'assets/v5-ui/gauge-cursor.png', milestone: 'assets/v5-ui/gauge-milestone.png', record: 'assets/v5-ui/gauge-record.png' },
  // Skins par stade (GDD §9) : clé miner_<variante>_<stade>, PNG v5 ; repli sur miner.svg
  minerSkin: [0, 1, 2, 3, 4].map((s) => `assets/v5-gemini/miner_base_${s}.png`),
  // Skins par variante et stade : clé miner_<variante>_<stade>
  minerSkinVar: {
    base: [0, 1, 2, 3, 4].map((s) => `assets/v5-gemini/miner_base_${s}.png`),
    foreur: [0, 1, 2, 3, 4].map((s) => `assets/v5-gemini/miner_foreur_${s}.png`),
    prospecteur: [0, 1, 2, 3, 4].map((s) => `assets/v5-gemini/miner_prospecteur_${s}.png`),
  },
  // Poses de frappe par stade (pioche levée, impact). Stades sans pose : animation légère.
  minerPose: { 1: { up: 'assets/v5-gemini/miner_base_1_up.png', hit: 'assets/v5-gemini/miner_base_1_hit.png' } },
  treasure: { fossile: 'assets/v4-etalon/treasures/fossile.svg', gemme: 'assets/v4-etalon/treasures/gemme.svg', geode: 'assets/v4-etalon/treasures/geode.svg', bourse: 'assets/v4-etalon/treasures/bourse.svg', coffre: 'assets/v4-etalon/treasures/coffre.svg', 'pepite-geante': 'assets/v4-etalon/treasures/pepite-geante.svg', rune: 'assets/v4-etalon/treasures/rune.svg', relique: 'assets/v4-etalon/treasures/relique.svg' },
  pickaxePng: ['assets/v5-gemini/pickaxe-1.png', 'assets/v5-gemini/pickaxe-2.png', 'assets/v5-gemini/pickaxe-3.png', 'assets/v5-gemini/pickaxe-4.png'],
  pickaxe: ['assets/v4-etalon/pickaxe-1.svg', 'assets/v4-etalon/pickaxe-2.svg', 'assets/v4-etalon/pickaxe-3.svg', 'assets/v4-etalon/pickaxe-4.svg'],
};

// Seuils de palier en mètres (GDD §5).
export const PALIER_M = [0, 50, 200, 500];

export function palierIndex(depthM) {
  let p = 0;
  for (let k = 0; k < PALIER_M.length; k++) if (depthM >= PALIER_M[k]) p = k;
  return p;
}
