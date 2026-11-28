import { AreaMazeModel } from './AreaMazeModel.js';
import { AreaMazeSolver, needsReasoning } from './AreaMazeSolver.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const HALF_DIMS = [2.5, 3.5, 4.5, 5.5, 6.5];

function pickHalfPair() {
  const a = pick(HALF_DIMS);
  const b = pick(HALF_DIMS.filter(x => x !== a && Number.isInteger(a + x)));
  return [a, b];
}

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

function passesBasicQuality(model, strict) {
  const targetRect = model.rects.find(r => r.id === model.question.targetId);
  const sol = model.solution;
  if (!Number.isInteger(sol) || sol <= 1 || sol > 220) return false;
  for (const r of model.rects) {
    const a = r.w * r.h;
    if (!Number.isInteger(a) || a < 6 || a > 220) return false;
  }
  if (strict && targetRect) {
    for (const n of model.rects) {
      if (n.id !== targetRect.id && isTouching(targetRect, n)) {
        if (sol === n.w * n.h) return false;
        if (model.question.type === 'area' && (sol === n.w || sol === n.h)) return false;
      }
    }
  }
  return true;
}

export class AreaMazeGenerator {
  /**
   * Generates a procedurally generated Area Maze puzzle calibrated to the target difficulty tier.
   * @param {string} difficulty - 'Easy' | 'Medium' | 'Hard' | 'Expert' | 'Grandmaster'
   * @returns {AreaMazeModel}
   */
  static generate(difficulty = 'Medium') {
    const maxAttempts = difficulty === 'Grandmaster' ? 45 : (difficulty === 'Expert' ? 40 : 35);
    const solveCap = difficulty === 'Easy' ? 1 : (difficulty === 'Medium' ? 2 : (difficulty === 'Hard' ? 3 : 4));
    let bestCandidate = null;

    for (let attempts = 1; attempts <= maxAttempts; attempts++) {
      const geom = this.generateLayout(difficulty);
      const rects = geom.rects;
      const allSpans = (geom.spans || []).filter(sp => Number.isInteger(sp.value) && sp.value > 0 && sp.value <= 36);
      if (!rects || rects.length < 3) continue;
      if (difficulty === 'Grandmaster' && !isNonRectangular(rects)) continue;

      const targetRect = pick(rects);
      const qTypes = [];
      if (Number.isInteger(targetRect.w * targetRect.h)) qTypes.push('area', 'area');
      if (Number.isInteger(targetRect.w)) qTypes.push('w');
      if (Number.isInteger(targetRect.h)) qTypes.push('h');
      if (qTypes.length === 0) continue;
      const qType = pick(qTypes);
      const question = { targetId: targetRect.id, type: qType };
      const solution = qType === 'area' ? targetRect.w * targetRect.h : (qType === 'w' ? targetRect.w : targetRect.h);

      const allClues = {};
      let validAreas = true;
      for (const r of rects) {
        const a = r.w * r.h;
        if (!Number.isInteger(a) || a < 6 || a > 220) { validAreas = false; break; }
        allClues[`${r.id}_area`] = a;
        if (Number.isInteger(r.w)) allClues[`${r.id}_w`] = r.w;
        if (Number.isInteger(r.h)) allClues[`${r.id}_h`] = r.h;
      }
      if (!validAreas) continue;
      delete allClues[`${targetRect.id}_${qType}`];

      const activeClues = { ...allClues };
      let activeSpans = allSpans.map(sp => ({ ...sp }));

      // Fast path for Expert/Grandmaster: try dropping all single-rect edge clues in one shot!
      if ((difficulty === 'Grandmaster' || difficulty === 'Expert') && activeSpans.length > 0) {
        const areaOnlyClues = {};
        for (const [k, v] of Object.entries(activeClues)) {
          if (k.endsWith('_area')) areaOnlyClues[k] = v;
        }
        const probe = new AreaMazeModel({ id: 'p', difficulty, rects, clues: areaOnlyClues, spans: activeSpans, question, solution });
        const probeRes = new AreaMazeSolver(probe).solve({ maxTier: solveCap });
        if (probeRes.isSolved && probeRes.solution === solution) {
          for (const k of Object.keys(activeClues)) {
            if (!k.endsWith('_area')) delete activeClues[k];
          }
        }
      }

      // Prune remaining clues: own clues first, then single-rect edges, then areas & spans
      const ownKeys = shuffle(Object.keys(activeClues).filter(k => k.startsWith(`${targetRect.id}_`)));
      const edgeKeys = shuffle(Object.keys(activeClues).filter(k => !k.startsWith(`${targetRect.id}_`) && !k.endsWith('_area')));
      const areaKeys = shuffle(Object.keys(activeClues).filter(k => !k.startsWith(`${targetRect.id}_`) && k.endsWith('_area')));
      const pruneItems = [
        ...ownKeys.map(k => ({ kind: 'clue', key: k })),
        ...edgeKeys.map(k => ({ kind: 'clue', key: k })),
        ...shuffle([
          ...areaKeys.map(k => ({ kind: 'clue', key: k })),
          ...activeSpans.map(sp => ({ kind: 'span', id: sp.id }))
        ])
      ];

      for (const item of pruneItems) {
        let nextClues = activeClues;
        let nextSpans = activeSpans;
        if (item.kind === 'clue') {
          if (activeClues[item.key] === undefined) continue;
          nextClues = { ...activeClues };
          delete nextClues[item.key];
        } else {
          nextSpans = activeSpans.filter(s => s.id !== item.id);
        }
        const testModel = new AreaMazeModel({
          id: `gen_${Date.now()}_${attempts}`,
          title: `${difficulty} パズル #${Math.floor(Math.random() * 900 + 100)}`,
          difficulty,
          rects,
          clues: nextClues,
          spans: nextSpans,
          question,
          solution
        });
        const res = new AreaMazeSolver(testModel).solve({ maxTier: solveCap });
        if (res.isSolved && res.solution === solution) {
          if (item.kind === 'clue') delete activeClues[item.key];
          else activeSpans = nextSpans;
        }
      }

      const finalModel = new AreaMazeModel({
        id: `gen_${Date.now()}_${attempts}`,
        title: `${difficulty} パズル #${Math.floor(Math.random() * 900 + 100)}`,
        difficulty,
        rects,
        clues: activeClues,
        spans: activeSpans,
        question,
        solution
      });

      if (!passesBasicQuality(finalModel, difficulty === 'Expert' || difficulty === 'Grandmaster')) continue;
      if (!needsReasoning(finalModel)) continue;

      const finalRes = new AreaMazeSolver(finalModel).solve({ maxTier: 4 });
      if (!finalRes.isSolved || finalRes.solution !== solution) continue;

      // Difficulty-specific quality gates
      if (difficulty === 'Hard') {
        if (finalRes.maxTier < 2 || finalRes.steps.length < 5) continue;
        if (new AreaMazeSolver(finalModel).solve({ maxTier: 1 }).isSolved) continue;
      } else if (difficulty === 'Expert') {
        if (finalRes.tier1StartDivisions > 0 || finalRes.maxTier < 3 || finalRes.steps.length < 7) continue;
        if (new AreaMazeSolver(finalModel).solve({ maxTier: 2 }).isSolved) continue;
      } else if (difficulty === 'Grandmaster') {
        if (finalRes.tier1StartDivisions > 0 || finalRes.maxTier < 4 || finalRes.steps.length < 10) continue;
        if (finalRes.tierCounts[3] + finalRes.tierCounts[4] < 3) continue;
        if (new AreaMazeSolver(finalModel).solve({ maxTier: 3 }).isSolved) continue;
      }

      if (!bestCandidate || finalRes.cognitiveScore > bestCandidate.res.cognitiveScore) {
        bestCandidate = { model: finalModel, res: finalRes };
      }

      // Stop early once we find a solid match for this difficulty
      if (difficulty !== 'Grandmaster' || finalRes.cognitiveScore >= 75) {
        return finalModel;
      }
    }

    return bestCandidate ? bestCandidate.model : this.getFallbackModel(difficulty);
  }

  static generateLayout(difficulty) {
    if (difficulty === 'Easy') {
      const w1 = pick([3, 4, 5]);
      const w2 = pick([4, 5, 6]);
      const h1 = pick([3, 4, 5]);
      const h2 = pick([3, 4, 5]);
      return {
        rects: [
          { id: 'A1', x: 0, y: 0, w: w1, h: h1 },
          { id: 'A2', x: w1, y: 0, w: w2, h: h1 },
          { id: 'A3', x: 0, y: h1, w: w1 + w2, h: h2 }
        ],
        spans: []
      };
    }

    if (difficulty === 'Medium') {
      const w1 = pick([3, 4, 5]);
      const w2 = pick([4, 5, 6]);
      const h1 = pick([3, 4]);
      const h2 = pick([4, 5]);
      return {
        rects: [
          { id: 'A1', x: 0, y: 0, w: w1, h: h1 },
          { id: 'A2', x: w1, y: 0, w: w2, h: h1 },
          { id: 'A3', x: 0, y: h1, w: w1, h: h2 },
          { id: 'A4', x: w1, y: h1, w: w2, h: h2 }
        ],
        spans: []
      };
    }

    if (difficulty === 'Hard') {
      const w1 = pick([4, 6, 8]);
      const w2 = pick([4, 6, 8].filter(x => x !== w1));
      const w3 = pick([4, 6, 8].filter(x => x !== w2));
      const [h1, h2] = pickHalfPair();
      const h3 = pick([3, 4, 5, 6]);
      return {
        rects: [
          { id: 'A1', x: 0, y: 0, w: w1, h: h1 },
          { id: 'A2', x: w1, y: 0, w: w2, h: h1 },
          { id: 'A3', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'A4', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'A5', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'A6', x: w1, y: h1 + h2, w: w2 + w3, h: h3 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A1', 'A2'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'h', rectIds: ['A1', 'A4'], side: 'left', value: h1 + h2 },
          { id: 'S3', axis: 'w', rectIds: ['A5', 'A6'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }

    if (difficulty === 'Expert') {
      const w1 = pick([4, 6, 8]);
      const w2 = pick([4, 6, 8, 10].filter(x => x !== w1));
      const w3 = pick([4, 6, 8].filter(x => x !== w2));
      const [h1, h2] = pickHalfPair();
      const [h3, h4] = pickHalfPair();
      return {
        rects: [
          { id: 'A1', x: 0, y: 0, w: w1, h: h1 },
          { id: 'A2', x: w1, y: 0, w: w2, h: h1 },
          { id: 'A3', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'A4', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'A5', x: w1, y: h1, w: w2, h: h2 },
          { id: 'A6', x: w1, y: h1 + h2, w: w2 + w3, h: h3 },
          { id: 'A7', x: 0, y: h1 + h2 + h3, w: w1 + w2, h: h4 },
          { id: 'A8', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A1', 'A2'], side: 'top', value: w1 + w2 },
          { id: 'S2', axis: 'w', rectIds: ['A1', 'A2', 'A3'], side: 'top', value: w1 + w2 + w3 },
          { id: 'S3', axis: 'h', rectIds: ['A1', 'A4', 'A7'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S4', axis: 'h', rectIds: ['A6', 'A8'], side: 'right', value: h3 + h4 }
        ]
      };
    }

    // Grandmaster: 4 diverse non-rectangular 9-10 rect layouts
    const variant = Math.floor(Math.random() * 4);
    const w1 = pick([4, 6, 8]);
    const w2 = pick([4, 6, 8].filter(x => x !== w1));
    const w3 = pick([4, 6, 8].filter(x => x !== w2));
    const w4 = pick([4, 6, 8].filter(x => x !== w3));
    const [h1, h2] = pickHalfPair();
    const [h3, h4] = pickHalfPair();

    if (variant === 0) {
      // Hollow Courtyard
      return {
        rects: [
          { id: 'A1', x: 0, y: 0, w: w1, h: h1 },
          { id: 'A2', x: w1, y: 0, w: w2 + w3, h: h1 },
          { id: 'A3', x: w1 + w2 + w3, y: 0, w: w4, h: h1 + h2 },
          { id: 'A4', x: 0, y: h1, w: w1, h: h2 + h3 },
          { id: 'A5', x: w1 + w2, y: h1, w: w3, h: h2 },
          { id: 'A6', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'A7', x: w1 + w2, y: h1 + h2, w: w3 + w4, h: h3 },
          { id: 'A8', x: 0, y: h1 + h2 + h3, w: w1 + w2, h: h4 },
          { id: 'A9', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 },
          { id: 'A10', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A1', 'A2', 'A3'], side: 'top', value: w1 + w2 + w3 + w4 },
          { id: 'S2', axis: 'h', rectIds: ['A1', 'A4', 'A8'], side: 'left', value: h1 + h2 + h3 + h4 },
          { id: 'S3', axis: 'h', rectIds: ['A3', 'A7'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'h', rectIds: ['A7', 'A10'], side: 'right', value: h3 + h4 },
          { id: 'S5', axis: 'w', rectIds: ['A8', 'A9'], side: 'bottom', value: w1 + w2 + w3 }
        ]
      };
    }

    if (variant === 1) {
      // Stepped Citadel
      return {
        rects: [
          { id: 'A1', x: w1, y: 0, w: w2, h: h1 },
          { id: 'A2', x: w1 + w2, y: 0, w: w3, h: h1 + h2 },
          { id: 'A3', x: w1 + w2 + w3, y: 0, w: w4, h: h1 },
          { id: 'A4', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'A5', x: w1 + w2 + w3, y: h1, w: w4, h: h2 + h3 },
          { id: 'A6', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'A7', x: w1, y: h1 + h2, w: w2, h: h3 + h4 },
          { id: 'A8', x: w1 + w2, y: h1 + h2, w: w3, h: h3 },
          { id: 'A9', x: 0, y: h1 + h2 + h3, w: w1, h: h4 },
          { id: 'A10', x: w1 + w2, y: h1 + h2 + h3, w: w3, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A1', 'A2', 'A3'], side: 'top', value: w2 + w3 + w4 },
          { id: 'S2', axis: 'h', rectIds: ['A4', 'A6', 'A9'], side: 'left', value: h2 + h3 + h4 },
          { id: 'S3', axis: 'h', rectIds: ['A3', 'A5'], side: 'right', value: h1 + h2 + h3 },
          { id: 'S4', axis: 'w', rectIds: ['A9', 'A7', 'A10'], side: 'bottom', value: w1 + w2 + w3 },
          { id: 'S5', axis: 'h', rectIds: ['A6', 'A9'], side: 'left', value: h3 + h4 }
        ]
      };
    }

    if (variant === 2) {
      // Offset Cross
      return {
        rects: [
          { id: 'A1', x: w1, y: 0, w: w2, h: h1 },
          { id: 'A2', x: w1 + w2, y: 0, w: w3, h: h1 },
          { id: 'A3', x: 0, y: h1, w: w1 + w2, h: h2 },
          { id: 'A4', x: w1 + w2, y: h1, w: w3, h: h2 + h3 },
          { id: 'A5', x: w1 + w2 + w3, y: h1, w: w4, h: h2 },
          { id: 'A6', x: 0, y: h1 + h2, w: w1, h: h3 },
          { id: 'A7', x: w1, y: h1 + h2, w: w2, h: h3 },
          { id: 'A8', x: w1 + w2 + w3, y: h1 + h2, w: w4, h: h3 },
          { id: 'A9', x: w1, y: h1 + h2 + h3, w: w2 + w3, h: h4 },
          { id: 'A10', x: w1 + w2 + w3, y: h1 + h2 + h3, w: w4, h: h4 }
        ],
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A1', 'A2'], side: 'top', value: w2 + w3 },
          { id: 'S2', axis: 'w', rectIds: ['A3', 'A4', 'A5'], side: 'top', value: w1 + w2 + w3 + w4 },
          { id: 'S3', axis: 'h', rectIds: ['A3', 'A6'], side: 'left', value: h2 + h3 },
          { id: 'S4', axis: 'h', rectIds: ['A5', 'A8', 'A10'], side: 'right', value: h2 + h3 + h4 },
          { id: 'S5', axis: 'w', rectIds: ['A9', 'A10'], side: 'bottom', value: w2 + w3 + w4 },
          { id: 'S6', axis: 'h', rectIds: ['A1', 'A3'], side: 'left', value: h1 + h2 }
        ]
      };
    }

    // Variant 3: Asymmetric Pinwheel with Notches
    const [pw1, pw2] = pickHalfPair();
    const [pw3, pw4] = pickHalfPair();
    const ph1 = pick([4, 6, 8]);
    const ph2 = pick([4, 6, 8].filter(x => x !== ph1));
    const ph3 = pick([4, 6, 8].filter(x => x !== ph2));
    const ph4 = pick([4, 6, 8].filter(x => x !== ph3));
    return {
      rects: [
        { id: 'A1', x: 0, y: 0, w: pw1 + pw2, h: ph1 },
        { id: 'A2', x: pw1 + pw2, y: 0, w: pw3, h: ph1 + ph2 },
        { id: 'A3', x: 0, y: ph1, w: pw1, h: ph2 + ph3 },
        { id: 'A4', x: pw1, y: ph1, w: pw2, h: ph2 },
        { id: 'A5', x: pw1 + pw2 + pw3, y: ph1, w: pw4, h: ph2 },
        { id: 'A6', x: pw1, y: ph1 + ph2, w: pw2 + pw3, h: ph3 },
        { id: 'A7', x: pw1 + pw2 + pw3, y: ph1 + ph2, w: pw4, h: ph3 + ph4 },
        { id: 'A8', x: pw1, y: ph1 + ph2 + ph3, w: pw2, h: ph4 },
        { id: 'A9', x: pw1 + pw2, y: ph1 + ph2 + ph3, w: pw3, h: ph4 }
      ],
      spans: [
        { id: 'S1', axis: 'w', rectIds: ['A1', 'A2'], side: 'top', value: pw1 + pw2 + pw3 },
        { id: 'S2', axis: 'h', rectIds: ['A1', 'A3'], side: 'left', value: ph1 + ph2 + ph3 },
        { id: 'S3', axis: 'h', rectIds: ['A5', 'A7'], side: 'right', value: ph2 + ph3 + ph4 },
        { id: 'S4', axis: 'w', rectIds: ['A8', 'A9', 'A7'], side: 'bottom', value: pw2 + pw3 + pw4 }
      ]
    };
  }

  static getFallbackModel(difficulty) {
    if (difficulty === 'Grandmaster') {
      // Verified Tier-4 Hollow Courtyard fallback (tier1StartDivisions = 0, unsolvable at Tier 3)
      return new AreaMazeModel({
        id: 'fallback_grandmaster',
        title: '達人 パズル',
        difficulty: 'Grandmaster',
        rects: [
          { id: 'A', x: 0, y: 0, w: 4, h: 3.5 },
          { id: 'B', x: 4, y: 0, w: 14, h: 3.5 },
          { id: 'C', x: 18, y: 0, w: 6, h: 8 },
          { id: 'D', x: 0, y: 3.5, w: 4, h: 9 },
          { id: 'E', x: 10, y: 3.5, w: 8, h: 4.5 },
          { id: 'F', x: 4, y: 8, w: 6, h: 4.5 },
          { id: 'G', x: 10, y: 8, w: 14, h: 4.5 },
          { id: 'H', x: 0, y: 12.5, w: 10, h: 3.5 },
          { id: 'I', x: 10, y: 12.5, w: 8, h: 3.5 },
          { id: 'J', x: 18, y: 12.5, w: 6, h: 3.5 }
        ],
        clues: {
          A_area: 14,
          B_area: 49,
          C_area: 48,
          E_area: 36,
          G_area: 63,
          H_area: 35,
          I_area: 28,
          J_area: 21
        },
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: 24 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D', 'H'], side: 'left', value: 16 },
          { id: 'S3', axis: 'h', rectIds: ['G', 'J'], side: 'right', value: 8 }
        ],
        question: { targetId: 'F', type: 'area' },
        solution: 27
      });
    }

    if (difficulty === 'Expert') {
      return new AreaMazeModel({
        id: 'fallback_expert',
        title: '上級 パズル',
        difficulty: 'Expert',
        rects: [
          { id: 'A', x: 0, y: 0, w: 4, h: 3.5 },
          { id: 'B', x: 4, y: 0, w: 6, h: 3.5 },
          { id: 'C', x: 10, y: 0, w: 8, h: 8 },
          { id: 'D', x: 0, y: 3.5, w: 4, h: 9 },
          { id: 'E', x: 4, y: 3.5, w: 6, h: 4.5 },
          { id: 'F', x: 4, y: 8, w: 14, h: 4.5 },
          { id: 'G', x: 0, y: 12.5, w: 10, h: 3.5 },
          { id: 'H', x: 10, y: 12.5, w: 8, h: 3.5 }
        ],
        clues: {
          A_area: 14,
          B_area: 21,
          C_area: 64,
          E_area: 27,
          F_area: 63,
          H_area: 28
        },
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B', 'C'], side: 'top', value: 18 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D', 'G'], side: 'left', value: 16 },
          { id: 'S3', axis: 'h', rectIds: ['F', 'H'], side: 'right', value: 8 }
        ],
        question: { targetId: 'G', type: 'area' },
        solution: 35
      });
    }

    if (difficulty === 'Hard') {
      return new AreaMazeModel({
        id: 'fallback_hard',
        title: '中級 パズル',
        difficulty: 'Hard',
        rects: [
          { id: 'A', x: 0, y: 0, w: 4, h: 3.5 },
          { id: 'B', x: 4, y: 0, w: 6, h: 3.5 },
          { id: 'C', x: 10, y: 0, w: 8, h: 8 },
          { id: 'D', x: 0, y: 3.5, w: 10, h: 4.5 },
          { id: 'E', x: 0, y: 8, w: 4, h: 5 },
          { id: 'F', x: 4, y: 8, w: 14, h: 5 }
        ],
        clues: {
          A_area: 14,
          B_area: 21,
          C_area: 64,
          D_area: 45,
          E_area: 20,
          E_h: 5
        },
        spans: [
          { id: 'S1', axis: 'w', rectIds: ['A', 'B'], side: 'top', value: 10 },
          { id: 'S2', axis: 'h', rectIds: ['A', 'D'], side: 'left', value: 8 }
        ],
        question: { targetId: 'F', type: 'area' },
        solution: 70
      });
    }

    return new AreaMazeModel({
      id: `fallback_${difficulty.toLowerCase()}`,
      title: `${difficulty} パズル`,
      difficulty,
      rects: [
        { id: 'A1', x: 0, y: 0, w: 4, h: 3 },
        { id: 'A2', x: 4, y: 0, w: 6, h: 3 },
        { id: 'A3', x: 0, y: 3, w: 10, h: 4 }
      ],
      clues: {
        A1_area: 12,
        A1_h: 3,
        A2_area: 18,
        A3_area: 40
      },
      question: { targetId: 'A3', type: 'h' },
      solution: 4
    });
  }
}
