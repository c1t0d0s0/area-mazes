// Generates the monthly challenge puzzle pack (src/engine/MonthlyPuzzles.js)
// Deterministically seeded from YYYY-MM (defaults to current JST year-month).
// Usage:
//   npm run generate:monthly
//   node scripts/generate-monthly.mjs --month=2026-12
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AreaMazeModel } from '../src/engine/AreaMazeModel.js';
import { AreaMazeSolver, needsReasoning } from '../src/engine/AreaMazeSolver.js';
import { PRESET_PUZZLES } from '../src/engine/PresetPuzzles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../src/engine/MonthlyPuzzles.js');

function resolveTargetMonth() {
  const arg = process.argv.find(a => a.startsWith('--month='));
  if (arg) {
    const val = arg.slice('--month='.length).trim();
    if (/^\d{4}-(0[1-9]|1[0-2])$/.test(val)) return val;
    throw new Error(`Invalid --month value "${val}". Expected YYYY-MM (e.g. 2026-12).`);
  }
  // Default to current year-month in JST (UTC+9)
  const jst = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const shuffle = (rng, arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function isNonRectangular(rects) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let unionArea = 0;
  for (const r of rects) {
    minX = Math.min(minX, r.x);
    minY = Math.min(minY, r.y);
    maxX = Math.max(maxX, r.x + r.w);
    maxY = Math.max(maxY, r.y + r.h);
    unionArea += r.w * r.h;
  }
  return unionArea < (maxX - minX) * (maxY - minY);
}

function isTouching(r1, r2) {
  const xOverlap = Math.min(r1.x + r1.w, r2.x + r2.w) - Math.max(r1.x, r2.x);
  const yOverlap = Math.min(r1.y + r1.h, r2.y + r2.h) - Math.max(r1.y, r2.y);
  if (xOverlap > 0 && (r1.y + r1.h === r2.y || r2.y + r2.h === r1.y)) return true;
  if (yOverlap > 0 && (r1.x + r1.w === r2.x || r2.x + r2.w === r1.x)) return true;
  return false;
}

function passesAntiGuessing(model, strict = true) {
  const targetId = model.question.targetId;
  const targetType = model.question.type;
  const targetRect = model.rects.find(r => r.id === targetId);
  const sol = model.solution;
  if (!Number.isInteger(sol) || sol <= 1 || sol > 200) return false;

  for (const r of model.rects) {
    const a = r.w * r.h;
    if (!Number.isInteger(a) || a < 6 || a > 200) return false;
  }
  for (const [k, v] of Object.entries(model.clues)) {
    if (!Number.isInteger(v) || v <= 1) return false;
    if (!k.endsWith('_area') && v > 32) return false;
    if (k.endsWith('_area') && v > 190) return false;
  }
  for (const sp of model.spans || []) {
    if (!Number.isInteger(sp.value) || sp.value <= 2 || sp.value > 36) return false;
  }

  if (targetRect) {
    const neighbors = model.rects.filter(r => r.id !== targetId && isTouching(targetRect, r));
    for (const n of neighbors) {
      const nArea = n.w * n.h;
      if (sol === nArea) return false;
      if (targetType === 'area' && (sol === n.w || sol === n.h)) return false;
    }
  }

  if (strict) {
    for (let i = 0; i < model.rects.length; i++) {
      for (let j = i + 1; j < model.rects.length; j++) {
        const r1 = model.rects[i];
        const r2 = model.rects[j];
        if (isTouching(r1, r2) && r1.w * r1.h === r2.w * r2.h) return false;
      }
    }
    const areaCounts = {};
    for (const r of model.rects) {
      const a = r.w * r.h;
      areaCounts[a] = (areaCounts[a] || 0) + 1;
      if (areaCounts[a] >= 3) return false;
    }
  }
  return true;
}

function verifyExactGroundTruth(model, res) {
  if (!res.isSolved || res.solution !== model.solution) return false;
  for (const [k, v] of Object.entries(res.knowns)) {
    const [, id, type] = k.match(/^(.*)_(area|w|h)$/);
    const r = model.rects.find(x => x.id === id);
    const actual = type === 'w' ? r.w : type === 'h' ? r.h : r.w * r.h;
    if (v !== actual) return false;
  }
  for (const bk of res.boxKnowns || []) {
    const actual = (bk.x2 - bk.x1) * (bk.y2 - bk.y1);
    if (bk.value !== actual) return false;
  }
  return true;
}

function boardEngagementRatio(model, res) {
  const touched = new Set([model.question.targetId]);
  for (const k of Object.keys(model.clues)) touched.add(k.replace(/_(area|w|h)$/, ''));
  for (const sp of model.spans || []) {
    for (const id of sp.rectIds) touched.add(id);
  }
  for (const s of res.steps) {
    if (s.rectId) touched.add(s.rectId);
    for (const id of s.highlightRectIds || []) touched.add(id);
    for (const id of s.refRectIds || []) touched.add(id);
  }
  return touched.size / model.rects.length;
}

const EVEN_DIMS = [4, 6, 8, 10, 12];
const MULT4_DIMS = [4, 8, 12];
const HALF_DIMS = [2.5, 3.5, 4.5, 5.5, 6.5, 7.5];
const QUARTER_DIMS = [2.25, 2.75, 3.25, 3.75, 4.25, 4.75, 5.25, 5.75];

function pickDimPairWithIntSum(rng, useQuarter = false) {
  if (useQuarter && rng() < 0.45) {
    const a = pick(rng, QUARTER_DIMS);
    const bCand = QUARTER_DIMS.filter(x => x !== a && Number.isInteger(a + x));
    return [a, pick(rng, bCand)];
  }
  const a = pick(rng, HALF_DIMS);
  const bCand = HALF_DIMS.filter(x => x !== a && Number.isInteger(a + x));
  return [a, pick(rng, bCand)];
}

// --- Templates per difficulty ---
const EASY_TEMPLATES = [
  {
    titleName: '基本トレーニング',
    build(rng) {
      const w1 = pick(rng, [3, 4, 5, 6]);
      const w2 = pick(rng, [3, 4, 5, 6, 7].filter(x => x !== w1));
      const h1 = pick(rng, [3, 4, 5]);
      const h2 = pick(rng, [3, 4, 5]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: 0, y: h1, w: w1 + w2, h: h2 }
        ],
        spans: []
      };
    }
  }
];

const MEDIUM_TEMPLATES = [
  {
    titleName: 'ステップアップ',
    build(rng) {
      const w1 = pick(rng, [3, 4, 5, 6]);
      const w2 = pick(rng, [4, 5, 6, 7, 8].filter(x => x !== w1));
      const h1 = pick(rng, [3, 4, 5, 6]);
      const h2 = pick(rng, [4, 5, 6, 7].filter(x => x !== h1));
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: 0, y: h1, w: w1, h: h2 },
          { id: 'D', x: w1, y: h1, w: w2, h: h2 }
        ],
        spans: []
      };
    }
  },
  {
    titleName: '面積比の入門',
    build(rng) {
      const w1 = pick(rng, [3, 4, 5, 6]);
      const w2 = pick(rng, [4, 5, 6, 7].filter(x => x !== w1));
      const h1 = pick(rng, [3, 4, 5]);
      const h2 = pick(rng, [4, 5, 6].filter(x => x !== h1));
      const h3 = pick(rng, [3, 4, 5]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 + h2 },
          { id: 'C', x: 0, y: h1, w: w1, h: h2 },
          { id: 'D', x: 0, y: h1 + h2, w: w1 + w2, h: h3 }
        ],
        spans: []
      };
    }
  }
];

const HARD_TEMPLATES = [
  {
    titleName: '合体長方形の扉',
    build(rng) {
      const w1 = pick(rng, EVEN_DIMS);
      const w2 = pick(rng, EVEN_DIMS.filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const h3 = pick(rng, [3, 4, 5, 6]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'D', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'E', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'F', x: w1, y: h1 + h2, w: w2 + w3, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D'], side: 'left', value: h1 + h2 },
          { id: 'S3', axis: 'w', rectIds: ['E', 'F'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }
  },
  {
    titleName: '風車スパイラル',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const h3 = pick(rng, [3, 4, 5, 6]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1 + w2, h: h1 },
          { id: 'B', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'C', x: 0, y: h1, w: w1, h: h2 },
          { id: 'D', x: w1, y: h1, w: w2, h: h2 },
          { id: 'E', x: 0, y: h1 + h2, w: w1 + w2, h: h3 },
          { id: 'F', x: w1 + w2, y: h1 + h2, w: w3, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'C', 'E'], side: 'left', value: h1 + h2 + h3 },
          { id: 'S3', axis: 'h', rectIds: ['B', 'F'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'w', rectIds: ['E', 'F'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }
  },
  {
    titleName: '面積比の交差点',
    build(rng) {
      const w1 = pick(rng, EVEN_DIMS);
      const w2 = pick(rng, EVEN_DIMS.filter(x => x !== w1));
      const w3 = pick(rng, EVEN_DIMS.filter(x => x !== w2));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const h3 = pick(rng, [4, 5, 6, 7]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: w1 + w2, y: 0, w: w3, h: h1 },
          { id: 'D', x: 0, y: h1, w: w1, h: h2 },
          { id: 'E', x: w1, y: h1, w: w2 + w3, h: h2 },
          { id: 'F', x: 0, y: h1 + h2, w: w1 + w2, h: h3 },
          { id: 'G', x: w1 + w2, y: h1 + h2, w: w3, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D'], side: 'left', value: h1 + h2 },
          { id: 'S3', axis: 'w', rectIds: ['F', 'G'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }
  },
  {
    titleName: '煉瓦の段差壁',
    build(rng) {
      const [w1, w2] = pickDimPairWithIntSum(rng, false);
      const w3 = pick(rng, [4, 5, 6, 7]);
      const h1 = pick(rng, [4, 6, 8]);
      const h2 = pick(rng, [4, 6, 8].filter(x => x !== h1));
      const h3 = pick(rng, [4, 6, 8].filter(x => x !== h2));
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'D', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'E', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'F', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'G', x: w1 + w2, y: h1 + h2, w: w3, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D', 'E'], side: 'left', value: h1 + h2 + h3 },
          { id: 'S3', axis: 'w', rectIds: ['E', 'F', 'G'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }
  }
];

const EXPERT_TEMPLATES = [
  {
    titleName: '二段交差の要塞',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8, 10].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const [h3, h4] = pickDimPairWithIntSum(rng, false);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'D', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'E', x: w1, y: h1, w: w2, h: h2 },
          { id: 'F', x: w1, y: h1 + h2, w: w2 + w3, h: h3 },
          { id: 'G', x: 0, y: h1 + h2 + h3, w: w1 + w2, h: h4 },
          { id: 'H', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S3', axis: 'h', rectIds: ['A', 'D', 'G'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S4', axis: 'h', rectIds: ['F', 'H'], side: 'right', value: h3 + h4 }
        ]
      };
    }
  },
  {
    titleName: 'ずらし煉瓦の迷廊',
    build(rng) {
      const [w1, w2] = pickDimPairWithIntSum(rng, false);
      const [w3, w4] = pickDimPairWithIntSum(rng, false);
      const h1 = pick(rng, [4, 6, 8]);
      const h2 = pick(rng, [4, 6, 8].filter(x => x !== h1));
      const h3 = pick(rng, [4, 6, 8].filter(x => x !== h2));
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: w1 + w2, y: 0, w: w3 + w4, h: h1 },
          { id: 'D', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'E', x: w1 + w2, y: h1, w: w3, h: h2 },
          { id: 'F', x: w1 + w2 + w3, y: h1, w: w4, h: h2 + h3 },
          { id: 'G', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'H', x: w1, y: h1 + h2, w: w2 + w3, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'w', rectIds: ['E', 'F'], side: 'top', value: w3 + w4 },
          { id: 'S3', axis: 'h', rectIds: ['A', 'D'], side: 'left', value: h1 + h2 },
          { id: 'S4', axis: 'h', rectIds: ['D', 'G'], side: 'left', value: h2 + h3 },
          { id: 'S5', axis: 'w', rectIds: ['G', 'H', 'F'], side: 'bottom', value: w1 + w2 + w3 + w4 }
        ]
      };
    }
  },
  {
    titleName: '四重風車の要塞',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const h3 = pick(rng, [4, 5, 6, 7]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1 + w2, h: h1 },
          { id: 'B', x: w1 + w2, y: 0, w: w3, h: h1 },
          { id: 'C', x: w1 + w2 + w3, y: 0, w: w4, h: h1 + h2 },
          { id: 'D', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'E', x: w1, y: h1, w: w2, h: h2 },
          { id: 'F', x: w1 + w2, y: h1, w: w3, h: h2 },
          { id: 'G', x: w1, y: h1 + h2, w: w2 + w3, h: h3 },
          { id: 'H', x: w1 + w2 + w3, y: h1 + h2, w: w4, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D'], side: 'left', value: h1 + h2 + h3 },
          { id: 'S3', axis: 'h', rectIds: ['C', 'H'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'w', rectIds: ['D', 'G', 'H'], side: 'bottom', value: w1 + w2 + w3 + w4 }
        ]
      };
    }
  },
  {
    titleName: '非整数比の回廊',
    build(rng) {
      const w1 = pick(rng, MULT4_DIMS);
      const w2 = pick(rng, [4, 8, 12].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8]);
      const [h1, h2] = pickDimPairWithIntSum(rng, true);
      const h3 = pick(rng, [3, 4, 5, 6]);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: 0, y: h1, w: w1, h: h2 },
          { id: 'D', x: w1, y: h1, w: w2 + w3, h: h2 },
          { id: 'E', x: 0, y: h1 + h2, w: w1 + w2, h: h3 },
          { id: 'F', x: w1 + w2, y: h1 + h2, w: w3, h: h3 },
          { id: 'G', x: w1 + w2, y: 0, w: w3, h: h1 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'C'], side: 'left', value: h1 + h2 },
          { id: 'S3', axis: 'h', rectIds: ['G', 'D', 'F'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'w', rectIds: ['E', 'F'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }
  }
];

const GRANDMASTER_TEMPLATES = [
  {
    titleName: '中空回廊の迷宮',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const [h3, h4] = pickDimPairWithIntSum(rng, false);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2 + w3, h: h1 },
          { id: 'C', x: w1 + w2 + w3, y: 0, w: w4, h: h1 + h2 },
          { id: 'D', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'E', x: w1 + w2, y: h1, w: w3, h: h2 },
          { id: 'F', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'G', x: w1 + w2, y: h1 + h2, w: w3 + w4, h: h3 },
          { id: 'H', x: 0, y: h1 + h2 + h3, w: w1 + w2, h: h4 },
          { id: 'I', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 },
          { id: 'J', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: w1 + w2 + w3 + w4 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D', 'H'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S3', axis: 'h', rectIds: ['C', 'G'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'h', rectIds: ['G', 'J'], side: 'right', value: h3 + h4 },
          { id: 'S5', axis: 'w', rectIds: ['H', 'I'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }
  },
  {
    titleName: '段差連鎖の迷宮',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const [h3, h4] = pickDimPairWithIntSum(rng, false);
      return {
        rects: [
          { id: 'A', x: w1, y: 0, w: w2, h: h1 },
          { id: 'B', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'C', x: w1 + w2 + w3, y: 0, w: w4, h: h1 },
          { id: 'D', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'E', x: w1 + w2 + w3, y: h1, w: w4, h: h2 + h3 },
          { id: 'F', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'G', x: w1, y: h1 + h2, w: w2, h: h3 + h4 },
          { id: 'H', x: w1 + w2, y: h1 + h2, w: w3, h: h3 },
          { id: 'I', x: 0, y: h1 + h2 + h3, w: w1, h: h4 },
          { id: 'J', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: w2 + w3 + w4 },
          { id: 'S2', axis: 'h', rectIds: ['D', 'F', 'I'], side: 'left', value: h2 + h3 + h4 },
          { id: 'S3', axis: 'h', rectIds: ['C', 'E'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'w', rectIds: ['I', 'G', 'J'], side: 'bottom', value: w1 + w2 + w3 },
          { id: 'S5', axis: 'h', rectIds: ['F', 'I'], side: 'left', value: h3 + h4 }
        ]
      };
    }
  },
  {
    titleName: '風車欠けの要塞',
    build(rng) {
      const [w1, w2] = pickDimPairWithIntSum(rng, false);
      const [w3, w4] = pickDimPairWithIntSum(rng, false);
      const h1 = pick(rng, [4, 6, 8]);
      const h2 = pick(rng, [4, 6, 8].filter(x => x !== h1));
      const h3 = pick(rng, [4, 6, 8].filter(x => x !== h2));
      const h4 = pick(rng, [4, 6, 8].filter(x => x !== h3));
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1 + w2, h: h1 },
          { id: 'B', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'C', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'D', x: w1, y: h1, w: w2, h: h2 },
          { id: 'E', x: w1 + w2 + w3, y: h1, w: w4, h: h2 },
          { id: 'F', x: w1, y: h1 + h2, w: w2 + w3, h: h3 },
          { id: 'G', x: w1 + w2 + w3, y: h1 + h2, w: w4, h: h3 + h4 },
          { id: 'H', x: w1, y: h1 + h2 + h3, w: w2, h: h4 },
          { id: 'I', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'C'], side: 'left', value: h1 + h2 + h3 },
          { id: 'S3', axis: 'h', rectIds: ['E', 'G'], side: 'right', value: h2 + h3 + h4 },
          { id: 'S4', axis: 'w', rectIds: ['H', 'I', 'G'], side: 'bottom', value: w2 + w3 + w4 }
        ]
      };
    }
  },
  {
    titleName: '二重L字の交差回廊',
    build(rng) {
      const w1 = pick(rng, MULT4_DIMS);
      const w2 = pick(rng, [4, 8, 12].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8]);
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, true);
      const h3 = pick(rng, [3, 4, 5, 6]);
      const h4 = pick(rng, [3, 4, 5, 6].filter(x => x !== h3));
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'D', x: w1, y: h1, w: w2 + w3, h: h2 },
          { id: 'E', x: w1 + w2 + w3, y: h1, w: w4, h: h2 },
          { id: 'F', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'G', x: w1 + w2, y: h1 + h2, w: w3, h: h3 + h4 },
          { id: 'H', x: w1 + w2 + w3, y: h1 + h2, w: w4, h: h3 },
          { id: 'I', x: 0, y: h1 + h2 + h3, w: w1 + w2, h: h4 },
          { id: 'J', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'w', rectIds: ['D', 'E'], side: 'top', value: w2 + w3 + w4 },
          { id: 'S3', axis: 'h', rectIds: ['A', 'C', 'I'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S4', axis: 'h', rectIds: ['E', 'H', 'J'], side: 'right', value: h2 + h3 + h4 },
          { id: 'S5', axis: 'w', rectIds: ['I', 'G', 'J'], side: 'bottom', value: w1 + w2 + w3 + w4 }
        ]
      };
    }
  },
  {
    titleName: 'ズレ十字の迷宮',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const [h3, h4] = pickDimPairWithIntSum(rng, false);
      return {
        rects: [
          { id: 'A', x: w1, y: 0, w: w2, h: h1 },
          { id: 'B', x: w1 + w2, y: 0, w: w3, h: h1 },
          { id: 'C', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'D', x: w1 + w2, y: h1, w: w3, h: h2 + h3 },
          { id: 'E', x: w1 + w2 + w3, y: h1, w: w4, h: h2 },
          { id: 'F', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'G', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'H', x: w1 + w2 + w3, y: h1 + h2, w: w4, h: h3 },
          { id: 'I', x: w1, y: h1 + h2 + h3, w: w2 + w3, h: h4 },
          { id: 'J', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w2 + w3 },
          { id: 'S2', axis: 'w', rectIds: ['C', 'D', 'E'], side: 'top', value: w1 + w2 + w3 + w4 },
          { id: 'S3', axis: 'h', rectIds: ['C', 'F'], side: 'left', value: h2 + h3 },
          { id: 'S4', axis: 'h', rectIds: ['E', 'H', 'J'], side: 'right', value: h2 + h3 + h4 },
          { id: 'S5', axis: 'w', rectIds: ['I', 'J'], side: 'bottom', value: w2 + w3 + w4 },
          { id: 'S6', axis: 'h', rectIds: ['A', 'C'], side: 'left', value: h1 + h2 }
        ]
      };
    }
  },
  {
    titleName: '階段カスケード極',
    build(rng) {
      const w1 = pick(rng, [4, 6, 8]);
      const w2 = pick(rng, [4, 6, 8].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8].filter(x => x !== w2));
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, false);
      const [h3, h4] = pickDimPairWithIntSum(rng, false);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2 + w3, h: h1 },
          { id: 'C', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'D', x: w1 + w2, y: h1, w: w3, h: h2 },
          { id: 'E', x: w1 + w2 + w3, y: h1, w: w4, h: h2 + h3 },
          { id: 'F', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'G', x: w1 + w2, y: h1 + h2, w: w3, h: h3 + h4 },
          { id: 'H', x: w1, y: h1 + h2 + h3, w: w2, h: h4 },
          { id: 'I', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 },
          { id: 'J', x: 0, y: h1 + h2, w: w1, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'C', 'J'], side: 'left', value: h1 + h2 + h3 },
          { id: 'S3', axis: 'h', rectIds: ['E', 'I'], side: 'right', value: h2 + h3 + h4 },
          { id: 'S4', axis: 'w', rectIds: ['H', 'G', 'I'], side: 'bottom', value: w2 + w3 + w4 },
          { id: 'S5', axis: 'h', rectIds: ['F', 'H'], side: 'left', value: h3 + h4 }
        ]
      };
    }
  },
  {
    titleName: 'コの字回廊の要塞',
    build(rng) {
      const [w1, w2] = pickDimPairWithIntSum(rng, false);
      const [w3, w4] = pickDimPairWithIntSum(rng, false);
      const h1 = pick(rng, [4, 6, 8]);
      const h2 = pick(rng, [4, 6, 8].filter(x => x !== h1));
      const h3 = pick(rng, [4, 6, 8].filter(x => x !== h2));
      const h4 = pick(rng, [4, 6, 8].filter(x => x !== h3));
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2 + w3, h: h1 },
          { id: 'C', x: w1 + w2 + w3, y: 0, w: w4, h: h1 },
          { id: 'D', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'E', x: w1 + w2, y: h1, w: w3, h: h2 },
          { id: 'F', x: 0, y: h1 + h2, w: w1, h: h3 + h4 },
          { id: 'G', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'H', x: w1 + w2, y: h1 + h2, w: w3, h: h3 },
          { id: 'I', x: w1, y: h1 + h2 + h3, w: w2 + w3, h: h4 },
          { id: 'J', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: w1 + w2 + w3 + w4 },
          { id: 'S2', axis: 'w', rectIds: ['D', 'E'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S3', axis: 'h', rectIds: ['A', 'D', 'F'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S4', axis: 'h', rectIds: ['E', 'H'], side: 'right', value: h2 + h3 },
          { id: 'S5', axis: 'w', rectIds: ['F', 'I', 'J'], side: 'bottom', value: w1 + w2 + w3 + w4 }
        ]
      };
    }
  },
  {
    titleName: '幾何学極致の迷宮',
    build(rng) {
      const w1 = pick(rng, MULT4_DIMS);
      const w2 = pick(rng, [4, 8, 12].filter(x => x !== w1));
      const w3 = pick(rng, [4, 6, 8]);
      const w4 = pick(rng, [4, 6, 8].filter(x => x !== w3));
      const [h1, h2] = pickDimPairWithIntSum(rng, true);
      const [h3, h4] = pickDimPairWithIntSum(rng, false);
      return {
        rects: [
          { id: 'A', x: 0, y: 0, w: w1, h: h1 },
          { id: 'B', x: w1, y: 0, w: w2, h: h1 },
          { id: 'C', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'D', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'E', x: w1, y: h1, w: w2, h: h2 },
          { id: 'F', x: w1 + w2 + w3, y: h1, w: w4, h: h2 },
          { id: 'G', x: w1 + w2, y: h1 + h2, w: w3 + w4, h: h3 },
          { id: 'H', x: 0, y: h1 + h2 + h3, w: w1 + w2, h: h4 },
          { id: 'I', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 },
          { id: 'J', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D', 'H'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S3', axis: 'h', rectIds: ['F', 'G', 'J'], side: 'right', value: h2 + h3 + h4 },
          { id: 'S4', axis: 'w', rectIds: ['H', 'I', 'J'], side: 'bottom', value: w1 + w2 + w3 + w4 },
          { id: 'S5', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: w1 + w2 }
        ]
      };
    }
  }
];

function synthesizeOne(rng, geom, difficulty, opts = {}) {
  const { rects, spans } = geom;
  const qRect = pick(rng, rects);
  const qTypes = [];
  if (Number.isInteger(qRect.w * qRect.h)) qTypes.push('area', 'area');
  if (Number.isInteger(qRect.w)) qTypes.push('w');
  if (Number.isInteger(qRect.h)) qTypes.push('h');
  if (qTypes.length === 0) return null;
  const qType = pick(rng, qTypes);
  const question = { targetId: qRect.id, type: qType };
  const solution = qType === 'area' ? qRect.w * qRect.h : (qType === 'w' ? qRect.w : qRect.h);

  const activeClues = {};
  for (const r of rects) {
    const a = r.w * r.h;
    if (!Number.isInteger(a) || a < 6 || a > 200) return null;
    activeClues[`${r.id}_area`] = a;
    if (Number.isInteger(r.w)) activeClues[`${r.id}_w`] = r.w;
    if (Number.isInteger(r.h)) activeClues[`${r.id}_h`] = r.h;
  }
  delete activeClues[`${qRect.id}_${qType}`];

  let activeSpans = (spans || []).filter(sp => Number.isInteger(sp.value) && sp.value > 0 && sp.value <= 36).map(sp => ({ ...sp }));
  const solveCap = opts.maxTier || 4;

  const baseModel = new AreaMazeModel({ id: 'tmp', difficulty, rects, clues: activeClues, spans: activeSpans, question, solution });
  if (!new AreaMazeSolver(baseModel).solve({ maxTier: solveCap }).isSolved) return null;

  if ((difficulty === 'Expert' || difficulty === 'Grandmaster') && activeSpans.length > 0) {
    const areaOnly = {};
    for (const [k, v] of Object.entries(activeClues)) {
      if (k.endsWith('_area')) areaOnly[k] = v;
    }
    const probe = new AreaMazeModel({ id: 'tmp', difficulty, rects, clues: areaOnly, spans: activeSpans, question, solution });
    const pr = new AreaMazeSolver(probe).solve({ maxTier: solveCap });
    if (pr.isSolved && pr.solution === solution) {
      for (const k of Object.keys(activeClues)) {
        if (!k.endsWith('_area')) delete activeClues[k];
      }
    }
  }

  const ownKeys = shuffle(rng, Object.keys(activeClues).filter(k => k.startsWith(`${qRect.id}_`)));
  const edgeKeys = shuffle(rng, Object.keys(activeClues).filter(k => !k.startsWith(`${qRect.id}_`) && !k.endsWith('_area')));
  const areaKeys = shuffle(rng, Object.keys(activeClues).filter(k => !k.startsWith(`${qRect.id}_`) && k.endsWith('_area')));

  const pruneOrder = [
    ...ownKeys.map(k => ({ kind: 'clue', key: k })),
    ...edgeKeys.map(k => ({ kind: 'clue', key: k })),
    ...shuffle(rng, [
      ...areaKeys.map(k => ({ kind: 'clue', key: k })),
      ...activeSpans.map(sp => ({ kind: 'span', id: sp.id }))
    ])
  ];

  for (const item of pruneOrder) {
    let nextClues = activeClues;
    let nextSpans = activeSpans;
    if (item.kind === 'clue') {
      if (activeClues[item.key] === undefined) continue;
      nextClues = { ...activeClues };
      delete nextClues[item.key];
    } else {
      nextSpans = activeSpans.filter(s => s.id !== item.id);
    }
    const testModel = new AreaMazeModel({ id: 'tmp', difficulty, rects, clues: nextClues, spans: nextSpans, question, solution });
    const res = new AreaMazeSolver(testModel).solve({ maxTier: solveCap });
    if (res.isSolved && res.solution === solution) {
      if (item.kind === 'clue') delete activeClues[item.key];
      else activeSpans = nextSpans;
    }
  }

  // Strict minimality pass
  for (const k of shuffle(rng, Object.keys(activeClues))) {
    const nextClues = { ...activeClues };
    delete nextClues[k];
    const testModel = new AreaMazeModel({ id: 'tmp', difficulty, rects, clues: nextClues, spans: activeSpans, question, solution });
    const res = new AreaMazeSolver(testModel).solve({ maxTier: solveCap });
    if (res.isSolved && res.solution === solution) delete activeClues[k];
  }
  for (const sp of shuffle(rng, activeSpans)) {
    const nextSpans = activeSpans.filter(s => s.id !== sp.id);
    const testModel = new AreaMazeModel({ id: 'tmp', difficulty, rects, clues: activeClues, spans: nextSpans, question, solution });
    const res = new AreaMazeSolver(testModel).solve({ maxTier: solveCap });
    if (res.isSolved && res.solution === solution) activeSpans = nextSpans;
  }

  const finalModel = new AreaMazeModel({
    id: 'cand',
    difficulty,
    rects: rects.map(r => ({ id: r.id, x: r.x, y: r.y, w: r.w, h: r.h, area: r.w * r.h })),
    clues: activeClues,
    spans: activeSpans,
    question,
    solution
  });

  if (!passesAntiGuessing(finalModel, opts.strictAntiGuess !== false)) return null;
  if (!needsReasoning(finalModel)) return null;

  const fullRes = new AreaMazeSolver(finalModel).solve({ maxTier: 4 });
  if (!verifyExactGroundTruth(finalModel, fullRes)) return null;

  return { model: finalModel, res: fullRes, engagement: boardEngagementRatio(finalModel, fullRes) };
}

function makeSignature(p) {
  return JSON.stringify(p.clues) + '|' + JSON.stringify(p.spans || []) + '|' + p.solution;
}

const month = resolveTargetMonth();
const monthSlug = month.replace('-', '_');
const rng = makeRng(hashSeed(`area-mazes-monthly:${month}`));
const seenSignatures = new Set(PRESET_PUZZLES.map(makeSignature));

function collectMonthly(templates, difficulty, count, acceptFn, maxAttempts = 280) {
  const orderedTemplates = shuffle(rng, templates);
  const picked = [];
  for (let slot = 0; slot < count; slot++) {
    const tpl = orderedTemplates[slot % orderedTemplates.length];
    let best = null;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const geom = tpl.build(rng);
      if (difficulty === 'Grandmaster' && !isNonRectangular(geom.rects)) continue;
      const cand = synthesizeOne(rng, geom, difficulty, {
        strictAntiGuess: difficulty === 'Expert' || difficulty === 'Grandmaster',
        maxTier: difficulty === 'Easy' ? 1 : (difficulty === 'Medium' ? 2 : (difficulty === 'Hard' ? 3 : 4))
      });
      if (!cand) continue;
      const sig = makeSignature(cand.model);
      if (seenSignatures.has(sig)) continue;
      if (!acceptFn(cand)) continue;
      if (!best || cand.res.cognitiveScore > best.res.cognitiveScore) {
        best = { ...cand, titleName: tpl.titleName, sig };
      }
      if (difficulty !== 'Grandmaster' || (cand.res.cognitiveScore >= 110 && cand.engagement >= 0.78)) break;
    }
    if (!best) throw new Error(`Failed to synthesize monthly ${difficulty} #${slot + 1} (${tpl.titleName})`);
    seenSignatures.add(best.sig);
    picked.push(best);
  }
  picked.sort((a, b) => a.res.cognitiveScore - b.res.cognitiveScore);
  return picked;
}

console.log(`Generating monthly puzzle pack for ${month}...`);

const easy = collectMonthly(EASY_TEMPLATES, 'Easy', 3, ({ res }) => res.steps.length >= 3 && res.maxTier === 1, 100);
const medium = collectMonthly(MEDIUM_TEMPLATES, 'Medium', 3, ({ res, engagement }) => res.steps.length >= 4 && res.maxTier <= 2 && engagement >= 0.75, 120);
const hard = collectMonthly(HARD_TEMPLATES, 'Hard', 3, ({ model, res, engagement }) => {
  if (res.maxTier < 2 || res.maxTier > 3 || res.steps.length < 6 || engagement < 0.7) return false;
  return !new AreaMazeSolver(model).solve({ maxTier: 1 }).isSolved;
}, 220);
const expert = collectMonthly(EXPERT_TEMPLATES, 'Expert', 3, ({ model, res, engagement }) => {
  if (res.tier1StartDivisions > 0 || res.maxTier < 3 || res.steps.length < 8 || res.cognitiveScore < 38 || engagement < 0.72) return false;
  return !new AreaMazeSolver(model).solve({ maxTier: 2 }).isSolved;
}, 260);
const grandmaster = collectMonthly(GRANDMASTER_TEMPLATES, 'Grandmaster', 3, ({ model, res, engagement }) => {
  const totalClues = Object.keys(model.clues).length + (model.spans || []).length;
  if (totalClues < 6 || engagement < 0.7 || res.tier1StartDivisions > 0 || res.maxTier < 4) return false;
  if (new AreaMazeSolver(model).solve({ maxTier: 3 }).isSolved) return false;
  const hardCount = (res.tierCounts[3] || 0) + (res.tierCounts[4] || 0);
  if (hardCount < 4 || (res.tierCounts[4] || 0) < 2 || res.distinctHardTechniques < 2) return false;
  return res.steps.length >= 11 && res.steps.length <= 26 && res.cognitiveScore >= 75;
}, 320);

const monthlyPuzzles = [];
let seq = 1;
const appendGroup = (list, prefixJa) => {
  list.forEach((item, idx) => {
    const obj = {
      id: `monthly_${monthSlug}_${seq++}`,
      title: `今月の${prefixJa} ${idx + 1}: ${item.titleName}`,
      difficulty: item.model.difficulty,
      rects: item.model.rects.map(r => ({ id: r.id, x: r.x, y: r.y, w: r.w, h: r.h, area: r.w * r.h })),
      clues: item.model.clues,
      question: item.model.question,
      solution: item.model.solution
    };
    if (item.model.spans && item.model.spans.length > 0) obj.spans = item.model.spans;
    monthlyPuzzles.push(obj);
    console.log(
      `  [${obj.id}] ${obj.title}: rects=${obj.rects.length} clues=${Object.keys(obj.clues).length} spans=${(obj.spans || []).length}` +
      ` steps=${item.res.steps.length} score=${item.res.cognitiveScore} tiers=${JSON.stringify(item.res.tierCounts)} t1Start=${item.res.tier1StartDivisions}`
    );
  });
};

appendGroup(easy, '入門');
appendGroup(medium, '初級');
appendGroup(hard, '中級');
appendGroup(expert, '上級');
appendGroup(grandmaster, '達人');

const fileContent = `// Auto-generated monthly puzzle pack. Regenerate with: npm run generate:monthly
import { AreaMazeModel } from './AreaMazeModel.js';

export const MONTHLY_PACK_MONTH = ${JSON.stringify(month)};

export const MONTHLY_PUZZLES = ${JSON.stringify(monthlyPuzzles, null, 2)};

export function getMonthlyModel(id) {
  const data = MONTHLY_PUZZLES.find(p => p.id === id);
  return data ? new AreaMazeModel(data) : null;
}
`;

fs.writeFileSync(OUT_PATH, fileContent, 'utf8');
console.log(`Wrote ${monthlyPuzzles.length} monthly puzzles for ${month} to ${OUT_PATH}`);
