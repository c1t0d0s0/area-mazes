import { t } from '../utils/i18n.js';

/**
 * Whether the puzzle is a real area maze: the answer must not be given as a clue, and must not follow
 * from the clues written on the question's own rectangle alone (that is just an area calculation).
 */
export function needsReasoning(model) {
  const { targetId, type } = model.question;
  if (model.clues[`${targetId}_${type}`] !== undefined) return false;
  const ownClues = Object.fromEntries(Object.entries(model.clues).filter(([key]) => key.startsWith(`${targetId}_`)));
  const ownOnly = new AreaMazeSolver({ ...model, clues: ownClues, spans: [] }).solve();
  return !ownOnly.isSolved;
}

const TIER_WEIGHTS = { 1: 1, 2: 3, 3: 7, 4: 15 };

function boxKey(vL, vR, hT, hB) {
  return `${vL},${vR},${hT},${hB}`;
}

export class AreaMazeSolver {
  constructor(model) {
    this.model = model;
  }

  /**
   * Solve the puzzle using a 4-tier human-like rule hierarchy.
   * Lower tiers are always exhausted before invoking higher tiers.
   * @param {Object} [options]
   * @param {number} [options.maxTier=4] - Maximum allowed rule tier (1..4)
   * @param {boolean} [options.stopOnSolved=true] - Stop once the question target is deduced
   */
  solve({ maxTier = 4, stopOnSolved = true } = {}) {
    const rects = this.model.rects;
    const rectById = new Map(rects.map(r => [r.id, r]));
    const question = this.model.question;
    const questionKey = question ? `${question.targetId}_${question.type}` : null;
    const spans = this.model.spans || [];

    // Only what is drawn may be used: two edges are "the same line" only when they lie on one
    // continuous line segment of the diagram. Lengths that merely look equal are never assumed equal.
    const lines = {
      w: new LineAxis(rects, 'x', 'w', 'y', 'h'),
      h: new LineAxis(rects, 'y', 'h', 'x', 'w')
    };

    // Fact store for dependency backtracing
    // Fact keys:
    //   - Atomic rect facts: `${rectId}_area`, `${rectId}_w`, `${rectId}_h`
    //   - Composite/virtual box area facts: `box:${vL},${vR},${hT},${hB}_area`
    //   - Line distance facts: `line:${dim}:${a}:${b}` (recorded as step ids inside LineAxis)
    const facts = new Map(); // factKey -> { value, stepIdx (-1 for initial clue), clueKey? }
    const allSteps = []; // Every deduced step before critical-path pruning
    const knowns = {}; // Drawn-rect knowns: `${rectId}_${area|w|h}` -> integer
    const boxAreas = new Map(); // boxKey -> { value, factKey, stepIdx }

    const recordClue = (factKey, val, clueKey) => {
      if (val === null || val === undefined || !Number.isInteger(val) || val <= 0) return;
      facts.set(factKey, { value: val, stepIdx: -1, clueKey });
    };

    // Build all geometrically supported boxes on the connected line-segment grid
    const boxes = buildSupportedBoxes(rects, lines);
    const boxByKey = new Map(boxes.map(b => [b.key, b]));
    const atomicBoxByRectId = new Map();
    for (const b of boxes) {
      if (b.kind === 'atomic') atomicBoxByRectId.set(b.rectId, b);
    }

    // Index boxes by row (hT, hB) and col (vL, vR) for fast merge/split/ratio lookups
    const byRow = new Map();
    const byCol = new Map();
    for (const b of boxes) {
      const rk = `${b.hT},${b.hB}`;
      const ck = `${b.vL},${b.vR}`;
      if (!byRow.has(rk)) byRow.set(rk, []);
      byRow.get(rk).push(b);
      if (!byCol.has(ck)) byCol.set(ck, []);
      byCol.get(ck).push(b);
    }

    // Load initial clues
    for (const [k, val] of Object.entries(this.model.clues || {})) {
      if (!Number.isInteger(val) || val <= 0) continue;
      knowns[k] = val;
      recordClue(k, val, k);
      const m = k.match(/^(.*)_(area|w|h)$/);
      if (!m) continue;
      const [, id, type] = m;
      const ab = atomicBoxByRectId.get(id);
      if (!ab) continue;
      if (type === 'area') {
        boxAreas.set(ab.key, { value: val, factKey: k, stepIdx: -1 });
      } else {
        const [a, b] = type === 'w' ? [ab.vL, ab.vR] : [ab.hT, ab.hB];
        lines[type].linkLines(a, b, val, { factKey: k, rectId: id, label: `${val} cm`, isClue: true });
      }
    }

    // Load initial span clues into LineAxis
    for (let idx = 0; idx < spans.length; idx++) {
      const sp = spans[idx];
      if (!sp || !Number.isInteger(sp.value) || sp.value <= 0 || !Array.isArray(sp.rectIds) || sp.rectIds.length < 2) continue;
      const axis = sp.axis === 'h' ? 'h' : 'w';
      const spannedBoxes = sp.rectIds.map(id => atomicBoxByRectId.get(id)).filter(Boolean);
      if (spannedBoxes.length !== sp.rectIds.length) continue;

      const segs = lines[axis].segments;
      let startLine = null;
      let endLine = null;
      for (const sb of spannedBoxes) {
        const [s, e] = axis === 'w' ? [sb.vL, sb.vR] : [sb.hT, sb.hB];
        if (startLine === null || segs[s].at < segs[startLine].at) startLine = s;
        if (endLine === null || segs[e].at > segs[endLine].at) endLine = e;
      }
      if (startLine !== null && endLine !== null && startLine !== endLine) {
        const clueKey = `span_${sp.id || idx}`;
        recordClue(clueKey, sp.value, clueKey);
        lines[axis].linkLines(startLine, endLine, sp.value, {
          factKey: clueKey,
          spanId: sp.id || `S${idx + 1}`,
          rectIds: sp.rectIds,
          label: `${sp.value} cm`,
          isClue: true
        });
      }
    }

    // Count how many immediate single-rect divisions/multiplications exist BEFORE any Tier 2+ reasoning
    const countTier1StartDivisions = () => {
      let count = 0;
      for (const r of rects) {
        const ab = atomicBoxByRectId.get(r.id);
        if (!ab) continue;
        const a = knowns[`${r.id}_area`];
        const w = knowns[`${r.id}_w`] !== undefined ? knowns[`${r.id}_w`] : (() => {
          const d = lines.w.between(ab.vL, ab.vR);
          if (d === undefined || d <= 0) return undefined;
          const p = lines.w.pathBetween(ab.vL, ab.vR);
          return p.length <= 2 ? d : undefined;
        })();
        const h = knowns[`${r.id}_h`] !== undefined ? knowns[`${r.id}_h`] : (() => {
          const d = lines.h.between(ab.hT, ab.hB);
          if (d === undefined || d <= 0) return undefined;
          const p = lines.h.pathBetween(ab.hT, ab.hB);
          return p.length <= 2 ? d : undefined;
        })();
        if (w !== undefined && h !== undefined && a === undefined) count++;
        if (a !== undefined && h !== undefined && w === undefined && a % h === 0) count++;
        if (a !== undefined && w !== undefined && h === undefined && a % w === 0) count++;
      }
      return count;
    };
    const tier1StartDivisions = countTier1StartDivisions();

    // Helper: describe a drawn rect or composite/virtual box in natural language
    const getRectDesc = (r) => {
      if (question && question.targetId === r.id) return t('rectWithQuestion');
      const area = knowns[`${r.id}_area`];
      const w = knowns[`${r.id}_w`];
      const h = knowns[`${r.id}_h`];
      if (area !== undefined) return t('rectWithArea', { area });
      if (w !== undefined && h !== undefined) return t('rectWithDim', { w, h });
      if (w !== undefined) return t('rectWithWidth', { w });
      if (h !== undefined) return t('rectWithHeight', { h });
      return t('rectHighlighted');
    };

    const getBoxDesc = (box) => {
      if (box.kind === 'atomic') return getRectDesc(rectById.get(box.rectId));
      const areaInfo = boxAreas.get(box.key);
      if (box.kind === 'composite') {
        const count = box.rectIds.length;
        return areaInfo
          ? t('boxCompositeWithArea', { count, area: areaInfo.value })
          : t('boxComposite', { count });
      }
      if (box.subKind === 'cut' && box.parentRectId) {
        const pDesc = getRectDesc(rectById.get(box.parentRectId));
        return areaInfo
          ? t('boxCutWithArea', { parent: pDesc, area: areaInfo.value })
          : t('boxCut', { parent: pDesc });
      }
      if (box.subKind === 'notch') {
        return areaInfo
          ? t('boxNotchWithArea', { area: areaInfo.value })
          : t('boxNotch');
      }
      return areaInfo
        ? t('boxVirtualWithArea', { area: areaInfo.value })
        : t('boxVirtual');
    };

    const getBoxHighlightIds = (box) => {
      if (box.kind === 'atomic') return [box.rectId];
      if (box.kind === 'composite') return [...box.rectIds];
      if (box.parentRectId) return [box.parentRectId];
      return [...box.overlappingRectIds];
    };

    const boxGeom = (box) => ({
      x: box.x1, y: box.y1, w: box.x2 - box.x1, h: box.y2 - box.y1
    });

    const getBoxArea = (box) => {
      const info = boxAreas.get(box.key);
      return info ? info.value : undefined;
    };

    const getBoxAreaFact = (box) => {
      const info = boxAreas.get(box.key);
      return info ? info.factKey : null;
    };

    const getDimDistance = (box, dim) => {
      if (box.kind === 'atomic' && knowns[`${box.rectId}_${dim}`] !== undefined) {
        return { value: knowns[`${box.rectId}_${dim}`], deps: [`${box.rectId}_${dim}`], pathLen: 0, path: [] };
      }
      const [a, b] = dim === 'w' ? [box.vL, box.vR] : [box.hT, box.hB];
      const d = lines[dim].between(a, b);
      if (d === undefined || d <= 0) return null;
      const path = lines[dim].pathBetween(a, b);
      const deps = path.map(e => e.factKey).filter(Boolean);
      return { value: d, deps, pathLen: path.length, path };
    };

    // Record a deduced step
    const addStep = (factKey, val, { tier, ruleCode, rule, rectId, highlightRectIds, refRectIds, highlightBox, auxLine, explanation, deps = [] }) => {
      if (!Number.isInteger(val) || val <= 0) return false;
      if (facts.has(factKey)) return false;

      const stepIdx = allSteps.length;
      const uniqueDeps = [...new Set(deps.filter(Boolean))];
      facts.set(factKey, { value: val, stepIdx });
      allSteps.push({
        stepIdx,
        key: factKey,
        value: val,
        tier,
        ruleCode,
        rule,
        rectId: rectId || (highlightRectIds && highlightRectIds[0]) || null,
        highlightRectIds: highlightRectIds || (rectId ? [rectId] : []),
        refRectIds: refRectIds || [],
        highlightBox: highlightBox || null,
        auxLine: auxLine || null,
        explanation,
        deps: uniqueDeps
      });
      return true;
    };

    const setAtomicVal = (rectId, type, val, meta) => {
      const key = `${rectId}_${type}`;
      if (knowns[key] !== undefined) return false;
      if (!addStep(key, val, { ...meta, rectId })) return false;
      knowns[key] = val;
      const ab = atomicBoxByRectId.get(rectId);
      if (ab) {
        if (type === 'area') {
          boxAreas.set(ab.key, { value: val, factKey: key, stepIdx: allSteps.length - 1 });
        } else {
          const [a, b] = type === 'w' ? [ab.vL, ab.vR] : [ab.hT, ab.hB];
          lines[type].linkLines(a, b, val, { factKey: key, rectId, label: `${val} cm` });
        }
      }
      return true;
    };

    const setBoxArea = (box, val, meta) => {
      if (box.kind === 'atomic') {
        return setAtomicVal(box.rectId, 'area', val, meta);
      }
      if (boxAreas.has(box.key)) return false;
      const fk = `box:${box.key}_area`;
      if (!addStep(fk, val, {
        ...meta,
        highlightRectIds: meta.highlightRectIds || getBoxHighlightIds(box),
        highlightBox: meta.highlightBox || boxGeom(box)
      })) return false;
      boxAreas.set(box.key, { value: val, factKey: fk, stepIdx: allSteps.length - 1 });
      return true;
    };

    const setBoxDim = (box, dim, val, meta) => {
      if (box.kind === 'atomic') {
        return setAtomicVal(box.rectId, dim, val, meta);
      }
      const [a, b] = dim === 'w' ? [box.vL, box.vR] : [box.hT, box.hB];
      if (lines[dim].between(a, b) !== undefined) return false;
      const fk = `line:${dim}:${a}:${b}`;
      if (!addStep(fk, val, {
        ...meta,
        highlightRectIds: meta.highlightRectIds || getBoxHighlightIds(box),
        highlightBox: meta.highlightBox || boxGeom(box)
      })) return false;
      lines[dim].linkLines(a, b, val, { factKey: fk, boxKey: box.key, label: `${val} cm` });
      return true;
    };

    const sameAxisLength = (b1, b2, dim) => {
      const [a1, e1] = dim === 'w' ? [b1.vL, b1.vR] : [b1.hT, b1.hB];
      const [a2, e2] = dim === 'w' ? [b2.vL, b2.vR] : [b2.hT, b2.hB];
      // Structural alignment via connected line segments (works even when length is unknown/fractional)
      const d1 = lines[dim].between(a1, a2);
      const d2 = lines[dim].between(e1, e2);
      if (d1 === 0 && d2 === 0) {
        return {
          aligned: true,
          getDeps: () => {
            const deps = [];
            if (a1 !== a2) deps.push(...lines[dim].pathBetween(a1, a2).map(x => x.factKey));
            if (e1 !== e2) deps.push(...lines[dim].pathBetween(e1, e2).map(x => x.factKey));
            return deps;
          }
        };
      }
      // Or equal known lengths on both boxes
      const l1 = lines[dim].between(a1, e1);
      const l2 = lines[dim].between(a2, e2);
      if (l1 !== undefined && l2 !== undefined && l1 === l2) {
        return {
          aligned: false,
          equalKnown: true,
          len: l1,
          getDeps: () => [
            ...lines[dim].pathBetween(a1, e1).map(x => x.factKey),
            ...lines[dim].pathBetween(a2, e2).map(x => x.factKey)
          ]
        };
      }
      return null;
    };

    // Known length difference between two boxes along `dim`: returns positive delta = len(b2) - len(b1)
    const lengthDiff = (b1, b2, dim) => {
      const [a1, e1] = dim === 'w' ? [b1.vL, b1.vR] : [b1.hT, b1.hB];
      const [a2, e2] = dim === 'w' ? [b2.vL, b2.vR] : [b2.hT, b2.hB];
      const dStart = lines[dim].between(a2, a1); // a1 - a2 (how much b2 extends before b1)
      const dEnd = lines[dim].between(e1, e2);   // e2 - e1 (how much b2 extends after b1)
      if (dStart === undefined || dEnd === undefined) return null;
      const delta = dStart + dEnd;
      if (delta <= 0) return null;
      return {
        delta,
        getDeps: () => {
          const deps = [];
          if (a2 !== a1) deps.push(...lines[dim].pathBetween(a2, a1).map(x => x.factKey));
          if (e1 !== e2) deps.push(...lines[dim].pathBetween(e1, e2).map(x => x.factKey));
          return deps;
        }
      };
    };

    const DIM_RULES = {
      w: { same: 'ruleSameWidth', span: 'ruleSpanWidth', sameExp: 'expSameWidth', chainExp: 'expChainWidth' },
      h: { same: 'ruleSameHeight', span: 'ruleSpanHeight', sameExp: 'expSameHeight', chainExp: 'expChainHeight' }
    };

    const formatPathExpr = (path) => {
      const plus = path.filter(e => e.sign > 0).map(e => e.label);
      const minus = path.filter(e => e.sign < 0).map(e => e.label);
      return [plus.join(' + '), ...minus].join(' − ');
    };

    const isSolvedNow = () => questionKey && knowns[questionKey] !== undefined;

    // -------------------------------------------------------------------------
    // TIER 1: Single-rect A=w*h / exact division + direct/2-step line lengths
    // -------------------------------------------------------------------------
    const runTier1 = () => {
      let progress = false;

      // T1a: Single atomic rectangle formula
      for (const r of rects) {
        const a = knowns[`${r.id}_area`];
        const w = knowns[`${r.id}_w`];
        const h = knowns[`${r.id}_h`];
        if (w !== undefined && h !== undefined && a === undefined) {
          if (setAtomicVal(r.id, 'area', w * h, {
            tier: 1, ruleCode: 'T1_AREA', rule: t('ruleAreaCalc'),
            explanation: t('expAreaCalc', { desc: getRectDesc(r), w, h, area: w * h }),
            deps: [`${r.id}_w`, `${r.id}_h`]
          })) progress = true;
        }
        if (a !== undefined && h !== undefined && w === undefined && a % h === 0) {
          if (setAtomicVal(r.id, 'w', a / h, {
            tier: 1, ruleCode: 'T1_WIDTH', rule: t('ruleWidthCalc'),
            explanation: t('expWidthCalc', { desc: getRectDesc(r), area: a, h, w: a / h }),
            deps: [`${r.id}_area`, `${r.id}_h`]
          })) progress = true;
        }
        if (a !== undefined && w !== undefined && h === undefined && a % w === 0) {
          if (setAtomicVal(r.id, 'h', a / w, {
            tier: 1, ruleCode: 'T1_HEIGHT', rule: t('ruleHeightCalc'),
            explanation: t('expHeightCalc', { desc: getRectDesc(r), area: a, w, h: a / w }),
            deps: [`${r.id}_area`, `${r.id}_w`]
          })) progress = true;
        }
      }

      // T1b: Connected line length of path length 1 or 2 for atomic rects
      for (const r of rects) {
        const ab = atomicBoxByRectId.get(r.id);
        if (!ab) continue;
        for (const dim of ['w', 'h']) {
          if (knowns[`${r.id}_${dim}`] !== undefined) continue;
          const [a, b] = dim === 'w' ? [ab.vL, ab.vR] : [ab.hT, ab.hB];
          const val = lines[dim].between(a, b);
          if (val === undefined || val <= 0) continue;
          const path = lines[dim].pathBetween(a, b);
          if (path.length === 0 || path.length > 2) continue;

          const names = DIM_RULES[dim];
          const deps = path.map(e => e.factKey);
          const refRectIds = path.flatMap(e => e.rectIds || (e.rectId ? [e.rectId] : []));
          let stepMeta;
          if (path.length === 1 && path[0].rectId) {
            const other = rectById.get(path[0].rectId);
            stepMeta = {
              tier: 1, ruleCode: dim === 'w' ? 'T1_SAME_W' : 'T1_SAME_H',
              rule: t(names.same),
              refRectIds,
              explanation: t(names.sameExp, { desc1: getRectDesc(other), desc2: getRectDesc(r), [dim]: val }),
              deps
            };
          } else {
            stepMeta = {
              tier: 1, ruleCode: dim === 'w' ? 'T1_SPAN_W' : 'T1_SPAN_H',
              rule: t(names.span),
              refRectIds,
              explanation: t(names.chainExp, { expr: formatPathExpr(path), desc: getRectDesc(r), [dim]: val }),
              deps
            };
          }
          if (setAtomicVal(r.id, dim, val, stepMeta)) progress = true;
        }
      }

      return progress;
    };

    // -------------------------------------------------------------------------
    // TIER 2: 3+ line chains, 1-to-1 atomic area ratio, 2-rect composite merge
    // -------------------------------------------------------------------------
    const runTier2 = () => {
      // T2a: Longer line chains (path.length >= 3) on atomic rects
      for (const r of rects) {
        const ab = atomicBoxByRectId.get(r.id);
        if (!ab) continue;
        for (const dim of ['w', 'h']) {
          if (knowns[`${r.id}_${dim}`] !== undefined) continue;
          const [a, b] = dim === 'w' ? [ab.vL, ab.vR] : [ab.hT, ab.hB];
          const val = lines[dim].between(a, b);
          if (val === undefined || val <= 0) continue;
          const path = lines[dim].pathBetween(a, b);
          if (path.length < 3) continue;
          const names = DIM_RULES[dim];
          if (setAtomicVal(r.id, dim, val, {
            tier: 2, ruleCode: dim === 'w' ? 'T2_CHAIN_W' : 'T2_CHAIN_H',
            rule: t(names.span),
            refRectIds: path.flatMap(e => e.rectIds || (e.rectId ? [e.rectId] : [])),
            explanation: t(names.chainExp, { expr: formatPathExpr(path), desc: getRectDesc(r), [dim]: val }),
            deps: path.map(e => e.factKey)
          })) return true;
        }
      }

      // T2b: 1-to-1 Area Ratio between two atomic rectangles
      const atomicBoxes = boxes.filter(b => b.kind === 'atomic');
      for (let i = 0; i < atomicBoxes.length; i++) {
        for (let j = i + 1; j < atomicBoxes.length; j++) {
          const b1 = atomicBoxes[i];
          const b2 = atomicBoxes[j];
          const a1 = getBoxArea(b1);
          const a2 = getBoxArea(b2);
          if (a1 === undefined || a2 === undefined) continue;

          for (const [sharedDim, targetDim, expKey] of [['h', 'w', 'expAreaRatioW'], ['w', 'h', 'expAreaRatioH']]) {
            const same = sameAxisLength(b1, b2, sharedDim);
            if (!same) continue;
            const d1 = getDimDistance(b1, targetDim);
            const d2 = getDimDistance(b2, targetDim);
            if (d1 && !d2 && (d1.value * a2) % a1 === 0) {
              const targetVal = (d1.value * a2) / a1;
              if (setAtomicVal(b2.rectId, targetDim, targetVal, {
                tier: 2, ruleCode: 'T2_RATIO',
                rule: t('ruleAreaRatio'),
                refRectIds: [b1.rectId],
                explanation: t(expKey, { desc1: getRectDesc(rectById.get(b1.rectId)), a1, a2, desc2: getRectDesc(rectById.get(b2.rectId)), [targetDim]: targetVal }),
                deps: [getBoxAreaFact(b1), getBoxAreaFact(b2), ...d1.deps, ...same.getDeps()]
              })) return true;
            }
            if (d2 && !d1 && (d2.value * a1) % a2 === 0) {
              const targetVal = (d2.value * a1) / a2;
              if (setAtomicVal(b1.rectId, targetDim, targetVal, {
                tier: 2, ruleCode: 'T2_RATIO',
                rule: t('ruleAreaRatio'),
                refRectIds: [b2.rectId],
                explanation: t(expKey, { desc1: getRectDesc(rectById.get(b2.rectId)), a1: a2, a2: a1, desc2: getRectDesc(rectById.get(b1.rectId)), [targetDim]: targetVal }),
                deps: [getBoxAreaFact(b1), getBoxAreaFact(b2), ...d2.deps, ...same.getDeps()]
              })) return true;
            }
          }
        }
      }

      // T2c: 2-rect composite merge & direct division/subtraction
      const twoRectComposites = boxes.filter(b => b.kind === 'composite' && b.rectIds.length === 2);
      for (const cb of twoRectComposites) {
        const sub1 = atomicBoxByRectId.get(cb.rectIds[0]);
        const sub2 = atomicBoxByRectId.get(cb.rectIds[1]);
        if (!sub1 || !sub2) continue;
        const a1 = getBoxArea(sub1);
        const a2 = getBoxArea(sub2);
        const ac = getBoxArea(cb);
        const dw = getDimDistance(cb, 'w');
        const dh = getDimDistance(cb, 'h');

        // Merge 2 known atomic rects if composite area is unknown AND composite has a known dimension (or enables immediate division)
        if (ac === undefined && a1 !== undefined && a2 !== undefined && (dw || dh)) {
          const sum = a1 + a2;
          if ((dw && sum % dw.value === 0 && !dh) || (dh && sum % dh.value === 0 && !dw)) {
            if (setBoxArea(cb, sum, {
              tier: 2, ruleCode: 'T2_MERGE2',
              rule: t('ruleCompositeMerge'),
              explanation: t('expCompositeMerge', { a1, a2, sum }),
              deps: [getBoxAreaFact(sub1), getBoxAreaFact(sub2)]
            })) return true;
          }
        }
        // Divide known 2-rect composite area by known dim
        if (ac !== undefined && dw && !dh && ac % dw.value === 0) {
          const val = ac / dw.value;
          if (setBoxDim(cb, 'h', val, {
            tier: 2, ruleCode: 'T2_COMP_DIV',
            rule: t('ruleCompositeHeight'),
            explanation: t('expCompositeHeight', { desc: getBoxDesc(cb), area: ac, w: dw.value, h: val }),
            deps: [getBoxAreaFact(cb), ...dw.deps]
          })) return true;
        }
        if (ac !== undefined && dh && !dw && ac % dh.value === 0) {
          const val = ac / dh.value;
          if (setBoxDim(cb, 'w', val, {
            tier: 2, ruleCode: 'T2_COMP_DIV',
            rule: t('ruleCompositeWidth'),
            explanation: t('expCompositeWidth', { desc: getBoxDesc(cb), area: ac, h: dh.value, w: val }),
            deps: [getBoxAreaFact(cb), ...dh.deps]
          })) return true;
        }
        // 2-rect composite total area from w*h, then subtract one known rect to get the other
        if (ac === undefined && dw && dh && ((a1 !== undefined && a2 === undefined) || (a2 !== undefined && a1 === undefined))) {
          const prod = dw.value * dh.value;
          if (setBoxArea(cb, prod, {
            tier: 2, ruleCode: 'T2_COMP_AREA',
            rule: t('ruleCompositeArea'),
            explanation: t('expCompositeArea', { desc: getBoxDesc(cb), w: dw.value, h: dh.value, area: prod }),
            deps: [...dw.deps, ...dh.deps]
          })) return true;
        }
        if (ac !== undefined && a1 !== undefined && a2 === undefined && ac > a1) {
          if (setBoxArea(sub2, ac - a1, {
            tier: 2, ruleCode: 'T2_COMP_SUB',
            rule: t('ruleCompositeSub'),
            refRectIds: [sub1.rectId],
            highlightBox: boxGeom(cb),
            explanation: t('expCompositeSub', { total: ac, part: a1, desc: getBoxDesc(sub2), rem: ac - a1 }),
            deps: [getBoxAreaFact(cb), getBoxAreaFact(sub1)]
          })) return true;
        }
        if (ac !== undefined && a2 !== undefined && a1 === undefined && ac > a2) {
          if (setBoxArea(sub1, ac - a2, {
            tier: 2, ruleCode: 'T2_COMP_SUB',
            rule: t('ruleCompositeSub'),
            refRectIds: [sub2.rectId],
            highlightBox: boxGeom(cb),
            explanation: t('expCompositeSub', { total: ac, part: a2, desc: getBoxDesc(sub1), rem: ac - a2 }),
            deps: [getBoxAreaFact(cb), getBoxAreaFact(sub2)]
          })) return true;
        }
      }

      return false;
    };

    // Helper: try 2x2 cross-area ratio over a candidate list of boxes (indexed by height/width groups for O(N * k^2) speed!)
    const tryCrossRatio = (candidateBoxes, tier, ruleCode, requireCompositeOrVirtual) => {
      // Group boxes by structural height signature and structural width signature
      // Two boxes in the same height group have between(hT1,hT2)===0 && between(hB1,hB2)===0
      // (or equal known height)
      const hSig = (b) => {
        const rT = lines.h.root(b.hT);
        const rB = lines.h.root(b.hB);
        if (rT === rB) return `L:${lines.h.offset[b.hB] - lines.h.offset[b.hT]}`;
        return `S:${rT}:${lines.h.offset[b.hT]}:${rB}:${lines.h.offset[b.hB]}`;
      };
      const wSig = (b) => {
        const rL = lines.w.root(b.vL);
        const rR = lines.w.root(b.vR);
        if (rL === rR) return `L:${lines.w.offset[b.vR] - lines.w.offset[b.vL]}`;
        return `S:${rL}:${lines.w.offset[b.vL]}:${rR}:${lines.w.offset[b.vR]}`;
      };

      const byHSig = new Map();
      const byWSig = new Map();
      const byWHSig = new Map();
      const hOf = new Map();
      const wOf = new Map();

      for (const b of candidateBoxes) {
        const hs = hSig(b);
        const ws = wSig(b);
        hOf.set(b, hs);
        wOf.set(b, ws);
        if (!byHSig.has(hs)) byHSig.set(hs, []);
        byHSig.get(hs).push(b);
        if (!byWSig.has(ws)) byWSig.set(ws, []);
        byWSig.get(ws).push(b);
        const whs = `${ws}|${hs}`;
        if (!byWHSig.has(whs)) byWHSig.set(whs, []);
        byWHSig.get(whs).push(b);
      }

      const knownBoxes = candidateBoxes.filter(b => getBoxArea(b) !== undefined);
      for (let i = 0; i < knownBoxes.length; i++) {
        const b1 = knownBoxes[i];
        const a1 = getBoxArea(b1);
        const row1 = byHSig.get(hOf.get(b1)) || [];
        const col1 = byWSig.get(wOf.get(b1)) || [];

        for (const b2 of row1) {
          if (b2 === b1) continue;
          const a2 = getBoxArea(b2);
          if (a2 === undefined) continue;
          // Avoid duplicate (b1, b2) unordered pair
          if (b2.key < b1.key) continue;
          const sameH12 = sameAxisLength(b1, b2, 'h');
          if (!sameH12) continue;

          const ws2 = wOf.get(b2);
          for (const b3 of col1) {
            if (b3 === b1 || b3 === b2) continue;
            const hs3 = hOf.get(b3);
            const b4List = byWHSig.get(`${ws2}|${hs3}`);
            if (!b4List) continue;

            const a3 = getBoxArea(b3);
            for (const b4 of b4List) {
              if (b4 === b1 || b4 === b2 || b4 === b3) continue;
              const a4 = getBoxArea(b4);
              // Exactly one of a3, a4 must be unknown
              if ((a3 === undefined) === (a4 === undefined)) continue;

              const hasNonAtomic = [b1, b2, b3, b4].some(b => b.kind !== 'atomic');
              if (requireCompositeOrVirtual && !hasNonAtomic) continue;
              if (!requireCompositeOrVirtual && hasNonAtomic) continue;

              const sameW13 = sameAxisLength(b1, b3, 'w');
              const sameH34 = sameAxisLength(b3, b4, 'h');
              const sameW24 = sameAxisLength(b2, b4, 'w');
              if (!sameW13 || !sameH34 || !sameW24) continue;

              if (a4 === undefined && (a2 * a3) % a1 === 0) {
                const val = (a2 * a3) / a1;
                const refIds = [...new Set([...getBoxHighlightIds(b1), ...getBoxHighlightIds(b2), ...getBoxHighlightIds(b3)])];
                const auxLine = b4.kind === 'virtual' ? computeAuxLine(b4, lines) : null;
                const allDeps = [...sameH12.getDeps(), ...sameH34.getDeps(), ...sameW13.getDeps(), ...sameW24.getDeps()];
                if (setBoxArea(b4, val, {
                  tier, ruleCode,
                  rule: t(hasNonAtomic ? 'ruleCompositeCrossRatio' : 'ruleCrossRatio'),
                  refRectIds: refIds,
                  auxLine,
                  explanation: t('expCrossRatio', { a1, a2, a3, desc: getBoxDesc(b4), area: val }),
                  deps: [getBoxAreaFact(b1), getBoxAreaFact(b2), getBoxAreaFact(b3), ...allDeps]
                })) return true;
              }
              if (a3 === undefined && (a1 * a4) % a2 === 0) {
                const val = (a1 * a4) / a2;
                const refIds = [...new Set([...getBoxHighlightIds(b1), ...getBoxHighlightIds(b2), ...getBoxHighlightIds(b4)])];
                const auxLine = b3.kind === 'virtual' ? computeAuxLine(b3, lines) : null;
                const allDeps = [...sameH12.getDeps(), ...sameH34.getDeps(), ...sameW13.getDeps(), ...sameW24.getDeps()];
                if (setBoxArea(b3, val, {
                  tier, ruleCode,
                  rule: t(hasNonAtomic ? 'ruleCompositeCrossRatio' : 'ruleCrossRatio'),
                  refRectIds: refIds,
                  auxLine,
                  explanation: t('expCrossRatio', { a1: a2, a2: a1, a3: a4, desc: getBoxDesc(b3), area: val }),
                  deps: [getBoxAreaFact(b1), getBoxAreaFact(b2), getBoxAreaFact(b4), ...allDeps]
                })) return true;
              }
            }
          }
        }
      }
      return false;
    };

    // Helper: merge / split along shared edges for a given allowed box set
    const tryMergeSplit = (allowedKinds, tier, ruleCodeMerge, ruleCodeSub) => {
      // Horizontal adjacency within each row (hT, hB)
      for (const rowBoxes of byRow.values()) {
        for (const b1 of rowBoxes) {
          if (!allowedKinds.has(b1.kind)) continue;
          const a1 = getBoxArea(b1);
          for (const b2 of rowBoxes) {
            if (b2.vL !== b1.vR || !allowedKinds.has(b2.kind)) continue;
            const big = boxByKey.get(boxKey(b1.vL, b2.vR, b1.hT, b1.hB));
            if (!big || !allowedKinds.has(big.kind)) continue;

            const a2 = getBoxArea(b2);
            const aBig = getBoxArea(big);

            // Merge: b1 + b2 -> big
            if (a1 !== undefined && a2 !== undefined && aBig === undefined) {
              const auxLine = big.kind === 'virtual' ? computeAuxLine(big, lines) : null;
              if (setBoxArea(big, a1 + a2, {
                tier, ruleCode: ruleCodeMerge,
                rule: t(big.kind === 'virtual' ? 'ruleAuxMerge' : 'ruleCompositeMerge'),
                refRectIds: [...new Set([...getBoxHighlightIds(b1), ...getBoxHighlightIds(b2)])],
                auxLine,
                explanation: t('expCompositeMerge', { a1, a2, sum: a1 + a2 }),
                deps: [getBoxAreaFact(b1), getBoxAreaFact(b2)]
              })) return true;
            }
            // Split: big - b1 -> b2
            if (aBig !== undefined && a1 !== undefined && a2 === undefined && aBig > a1) {
              const isAux = b1.kind === 'virtual' || b2.kind === 'virtual' || big.kind === 'virtual';
              const auxLine = isAux ? { axis: 'v', at: b1.x2, from: b1.y1, to: b1.y2 } : null;
              if (setBoxArea(b2, aBig - a1, {
                tier, ruleCode: ruleCodeSub,
                rule: t(isAux ? 'ruleAuxCut' : 'ruleCompositeSub'),
                refRectIds: [...new Set([...getBoxHighlightIds(big), ...getBoxHighlightIds(b1)])],
                auxLine,
                explanation: t(isAux ? 'expAuxCut' : 'expCompositeSub', {
                  total: aBig, part: a1, desc: getBoxDesc(b2), rem: aBig - a1
                }),
                deps: [getBoxAreaFact(big), getBoxAreaFact(b1)]
              })) return true;
            }
            // Split: big - b2 -> b1
            if (aBig !== undefined && a2 !== undefined && a1 === undefined && aBig > a2) {
              const isAux = b1.kind === 'virtual' || b2.kind === 'virtual' || big.kind === 'virtual';
              const auxLine = isAux ? { axis: 'v', at: b1.x2, from: b1.y1, to: b1.y2 } : null;
              if (setBoxArea(b1, aBig - a2, {
                tier, ruleCode: ruleCodeSub,
                rule: t(isAux ? 'ruleAuxCut' : 'ruleCompositeSub'),
                refRectIds: [...new Set([...getBoxHighlightIds(big), ...getBoxHighlightIds(b2)])],
                auxLine,
                explanation: t(isAux ? 'expAuxCut' : 'expCompositeSub', {
                  total: aBig, part: a2, desc: getBoxDesc(b1), rem: aBig - a2
                }),
                deps: [getBoxAreaFact(big), getBoxAreaFact(b2)]
              })) return true;
            }
          }
        }
      }

      // Vertical adjacency within each col (vL, vR)
      for (const colBoxes of byCol.values()) {
        for (const b1 of colBoxes) {
          if (!allowedKinds.has(b1.kind)) continue;
          const a1 = getBoxArea(b1);
          for (const b2 of colBoxes) {
            if (b2.hT !== b1.hB || !allowedKinds.has(b2.kind)) continue;
            const big = boxByKey.get(boxKey(b1.vL, b1.vR, b1.hT, b2.hB));
            if (!big || !allowedKinds.has(big.kind)) continue;

            const a2 = getBoxArea(b2);
            const aBig = getBoxArea(big);

            if (a1 !== undefined && a2 !== undefined && aBig === undefined) {
              const auxLine = big.kind === 'virtual' ? computeAuxLine(big, lines) : null;
              if (setBoxArea(big, a1 + a2, {
                tier, ruleCode: ruleCodeMerge,
                rule: t(big.kind === 'virtual' ? 'ruleAuxMerge' : 'ruleCompositeMerge'),
                refRectIds: [...new Set([...getBoxHighlightIds(b1), ...getBoxHighlightIds(b2)])],
                auxLine,
                explanation: t('expCompositeMerge', { a1, a2, sum: a1 + a2 }),
                deps: [getBoxAreaFact(b1), getBoxAreaFact(b2)]
              })) return true;
            }
            if (aBig !== undefined && a1 !== undefined && a2 === undefined && aBig > a1) {
              const isAux = b1.kind === 'virtual' || b2.kind === 'virtual' || big.kind === 'virtual';
              const auxLine = isAux ? { axis: 'h', at: b1.y2, from: b1.x1, to: b1.x2 } : null;
              if (setBoxArea(b2, aBig - a1, {
                tier, ruleCode: ruleCodeSub,
                rule: t(isAux ? 'ruleAuxCut' : 'ruleCompositeSub'),
                refRectIds: [...new Set([...getBoxHighlightIds(big), ...getBoxHighlightIds(b1)])],
                auxLine,
                explanation: t(isAux ? 'expAuxCut' : 'expCompositeSub', {
                  total: aBig, part: a1, desc: getBoxDesc(b2), rem: aBig - a1
                }),
                deps: [getBoxAreaFact(big), getBoxAreaFact(b1)]
              })) return true;
            }
            if (aBig !== undefined && a2 !== undefined && a1 === undefined && aBig > a2) {
              const isAux = b1.kind === 'virtual' || b2.kind === 'virtual' || big.kind === 'virtual';
              const auxLine = isAux ? { axis: 'h', at: b1.y2, from: b1.x1, to: b1.x2 } : null;
              if (setBoxArea(b1, aBig - a2, {
                tier, ruleCode: ruleCodeSub,
                rule: t(isAux ? 'ruleAuxCut' : 'ruleCompositeSub'),
                refRectIds: [...new Set([...getBoxHighlightIds(big), ...getBoxHighlightIds(b2)])],
                auxLine,
                explanation: t(isAux ? 'expAuxCut' : 'expCompositeSub', {
                  total: aBig, part: a2, desc: getBoxDesc(b1), rem: aBig - a2
                }),
                deps: [getBoxAreaFact(big), getBoxAreaFact(b2)]
              })) return true;
            }
          }
        }
      }
      return false;
    };

    // Helper: box A = w*h / w = A/h / h = A/w for composite or virtual boxes
    const tryBoxFormula = (allowedKinds, tier, ruleCode) => {
      for (const b of boxes) {
        if (!allowedKinds.has(b.kind) || b.kind === 'atomic') continue;
        const a = getBoxArea(b);
        const dw = getDimDistance(b, 'w');
        const dh = getDimDistance(b, 'h');
        const auxLine = b.kind === 'virtual' ? computeAuxLine(b, lines) : null;

        if (a !== undefined && dw && !dh && a % dw.value === 0) {
          const val = a / dw.value;
          if (setBoxDim(b, 'h', val, {
            tier, ruleCode,
            rule: t(b.kind === 'virtual' ? 'ruleAuxDim' : 'ruleCompositeHeight'),
            auxLine,
            explanation: t('expCompositeHeight', { desc: getBoxDesc(b), area: a, w: dw.value, h: val }),
            deps: [getBoxAreaFact(b), ...dw.deps]
          })) return true;
        }
        if (a !== undefined && dh && !dw && a % dh.value === 0) {
          const val = a / dh.value;
          if (setBoxDim(b, 'w', val, {
            tier, ruleCode,
            rule: t(b.kind === 'virtual' ? 'ruleAuxDim' : 'ruleCompositeWidth'),
            auxLine,
            explanation: t('expCompositeWidth', { desc: getBoxDesc(b), area: a, h: dh.value, w: val }),
            deps: [getBoxAreaFact(b), ...dh.deps]
          })) return true;
        }
        if (a === undefined && dw && dh) {
          const prod = dw.value * dh.value;
          if (setBoxArea(b, prod, {
            tier, ruleCode,
            rule: t(b.kind === 'virtual' ? 'ruleAuxArea' : 'ruleCompositeArea'),
            auxLine,
            explanation: t('expCompositeArea', { desc: getBoxDesc(b), w: dw.value, h: dh.value, area: prod }),
            deps: [...dw.deps, ...dh.deps]
          })) return true;
        }
      }
      return false;
    };

    // Helper: area ratio to side length across boxes (including composite/virtual)
    const tryBoxRatioToLength = (allowedKinds, tier, ruleCode) => {
      const knownBoxes = boxes.filter(b => allowedKinds.has(b.kind) && getBoxArea(b) !== undefined);
      for (let i = 0; i < knownBoxes.length; i++) {
        for (let j = i + 1; j < knownBoxes.length; j++) {
          const b1 = knownBoxes[i];
          const b2 = knownBoxes[j];
          if (b1.kind === 'atomic' && b2.kind === 'atomic') continue; // Already handled by Tier 2
          const a1 = getBoxArea(b1);
          const a2 = getBoxArea(b2);

          for (const [sharedDim, targetDim, expKey] of [['h', 'w', 'expAreaRatioW'], ['w', 'h', 'expAreaRatioH']]) {
            const same = sameAxisLength(b1, b2, sharedDim);
            if (!same) continue;
            const d1 = getDimDistance(b1, targetDim);
            const d2 = getDimDistance(b2, targetDim);

            if (d1 && !d2 && (d1.value * a2) % a1 === 0) {
              const targetVal = (d1.value * a2) / a1;
              const isAux = b1.kind === 'virtual' || b2.kind === 'virtual';
              const auxLine = b2.kind === 'virtual' ? computeAuxLine(b2, lines) : (b1.kind === 'virtual' ? computeAuxLine(b1, lines) : null);
              if (setBoxDim(b2, targetDim, targetVal, {
                tier, ruleCode,
                rule: t(isAux ? 'ruleAuxRatio' : 'ruleCompositeRatio'),
                refRectIds: getBoxHighlightIds(b1),
                auxLine,
                explanation: t(expKey, { desc1: getBoxDesc(b1), a1, a2, desc2: getBoxDesc(b2), [targetDim]: targetVal }),
                deps: [getBoxAreaFact(b1), getBoxAreaFact(b2), ...d1.deps, ...same.getDeps()]
              })) return true;
            }
            if (d2 && !d1 && (d2.value * a1) % a2 === 0) {
              const targetVal = (d2.value * a1) / a2;
              const isAux = b1.kind === 'virtual' || b2.kind === 'virtual';
              const auxLine = b1.kind === 'virtual' ? computeAuxLine(b1, lines) : (b2.kind === 'virtual' ? computeAuxLine(b2, lines) : null);
              if (setBoxDim(b1, targetDim, targetVal, {
                tier, ruleCode,
                rule: t(isAux ? 'ruleAuxRatio' : 'ruleCompositeRatio'),
                refRectIds: getBoxHighlightIds(b2),
                auxLine,
                explanation: t(expKey, { desc1: getBoxDesc(b2), a1: a2, a2: a1, desc2: getBoxDesc(b1), [targetDim]: targetVal }),
                deps: [getBoxAreaFact(b1), getBoxAreaFact(b2), ...d2.deps, ...same.getDeps()]
              })) return true;
            }
          }
        }
      }
      return false;
    };

    // -------------------------------------------------------------------------
    // TIER 3: 2x2 atomic cross-ratio, general composite merge/split/ratio-split
    // -------------------------------------------------------------------------
    const REAL_KINDS = new Set(['atomic', 'composite']);
    const ALL_KINDS = new Set(['atomic', 'composite', 'virtual']);

    const runTier3 = () => {
      // T3a: Atomic 2x2 cross-area ratio (no side lengths needed!)
      if (tryCrossRatio(boxes.filter(b => b.kind === 'atomic'), 3, 'T3_CROSS_RATIO', false)) return true;

      // T3b: Composite box formula (divide / multiply on any composite box)
      if (tryBoxFormula(REAL_KINDS, 3, 'T3_COMP_FORMULA')) return true;

      // T3c: Composite ratio to length (solves fractional-height/width proportional split!)
      if (tryBoxRatioToLength(REAL_KINDS, 3, 'T3_COMP_RATIO_LEN')) return true;

      // T3d: General composite merge / subtraction (3+ rects or cascading merges)
      if (tryMergeSplit(REAL_KINDS, 3, 'T3_COMP_MERGE', 'T3_COMP_SUB')) return true;

      return false;
    };

    // -------------------------------------------------------------------------
    // TIER 4: Master techniques — Overhang/Copy-Overlay Area Difference,
    //         Composite 2x2 Cross-Ratio, Auxiliary Line Cuts & L-Completion
    // -------------------------------------------------------------------------
    const runTier4 = () => {
      // T4a: Equal-side Area Difference / Overhang (Copy & Overlay)
      // Two boxes with same width (or height) and known overhang delta -> W = (A2 - A1) / delta
      const realAndVirtual = boxes;
      const knownAreaBoxes = realAndVirtual.filter(b => getBoxArea(b) !== undefined);
      for (let i = 0; i < knownAreaBoxes.length; i++) {
        const b1 = knownAreaBoxes[i];
        const a1 = getBoxArea(b1);
        for (let j = 0; j < knownAreaBoxes.length; j++) {
          if (i === j) continue;
          const b2 = knownAreaBoxes[j];
          const a2 = getBoxArea(b2);
          if (a2 <= a1) continue;

          for (const [sameDim, diffDim, expDiffKey] of [['w', 'h', 'expOverhangW'], ['h', 'w', 'expOverhangH']]) {
            const same = sameAxisLength(b1, b2, sameDim);
            if (!same) continue;
            // Only useful if the shared dimension is NOT yet known
            if (getDimDistance(b1, sameDim) && getDimDistance(b2, sameDim)) continue;
            const diff = lengthDiff(b1, b2, diffDim);
            if (!diff) continue;
            const dArea = a2 - a1;
            if (dArea % diff.delta !== 0) continue;
            const deducedLen = dArea / diff.delta;
            const deps = [getBoxAreaFact(b1), getBoxAreaFact(b2), ...same.getDeps(), ...diff.getDeps()];
            const targetBox = !getDimDistance(b1, sameDim) ? b1 : b2;
            const otherBox = targetBox === b1 ? b2 : b1;
            if (setBoxDim(targetBox, sameDim, deducedLen, {
              tier: 4, ruleCode: 'T4_OVERHANG_DIFF',
              rule: t('ruleOverhangDiff'),
              refRectIds: getBoxHighlightIds(otherBox),
              explanation: t(expDiffKey, {
                desc1: getBoxDesc(b1), a1,
                desc2: getBoxDesc(b2), a2,
                delta: diff.delta,
                val: deducedLen
              }),
              deps
            })) return true;
          }
        }
      }

      // T4a-dual: Known shared width W, known overhang delta, and one known area -> deduce other area
      for (const b1 of knownAreaBoxes) {
        const a1 = getBoxArea(b1);
        for (const b2 of realAndVirtual) {
          if (b1 === b2 || getBoxArea(b2) !== undefined) continue;
          // Prioritize atomic/composite targets first
          if (b2.kind === 'virtual') continue;
          for (const [sameDim, diffDim] of [['w', 'h'], ['h', 'w']]) {
            const same = sameAxisLength(b1, b2, sameDim);
            if (!same) continue;
            const knownSide = getDimDistance(b1, sameDim) || getDimDistance(b2, sameDim);
            if (!knownSide) continue;
            const diffPos = lengthDiff(b1, b2, diffDim);
            if (diffPos) {
              const val = a1 + knownSide.value * diffPos.delta;
              if (setBoxArea(b2, val, {
                tier: 4, ruleCode: 'T4_OVERHANG_AREA',
                rule: t('ruleOverhangArea'),
                refRectIds: getBoxHighlightIds(b1),
                explanation: t('expOverhangAdd', {
                  desc1: getBoxDesc(b1), a1,
                  side: knownSide.value, delta: diffPos.delta,
                  desc2: getBoxDesc(b2), area: val
                }),
                deps: [getBoxAreaFact(b1), ...same.getDeps(), ...knownSide.deps, ...diffPos.getDeps()]
              })) return true;
            }
            const diffNeg = lengthDiff(b2, b1, diffDim);
            if (diffNeg && a1 > knownSide.value * diffNeg.delta) {
              const val = a1 - knownSide.value * diffNeg.delta;
              if (setBoxArea(b2, val, {
                tier: 4, ruleCode: 'T4_OVERHANG_AREA',
                rule: t('ruleOverhangArea'),
                refRectIds: getBoxHighlightIds(b1),
                explanation: t('expOverhangSub', {
                  desc1: getBoxDesc(b1), a1,
                  side: knownSide.value, delta: diffNeg.delta,
                  desc2: getBoxDesc(b2), area: val
                }),
                deps: [getBoxAreaFact(b1), ...same.getDeps(), ...knownSide.deps, ...diffNeg.getDeps()]
              })) return true;
            }
          }
        }
      }

      // T4b: Composite 2x2 Cross-Area Ratio (on real + composite boxes first!)
      if (tryCrossRatio(boxes.filter(b => REAL_KINDS.has(b.kind)), 4, 'T4_COMP_CROSS_RATIO', true)) return true;

      // T4c: Auxiliary virtual boxes — formula, ratio-to-length, merge/cut, and virtual 2x2 cross-ratio
      if (tryBoxRatioToLength(ALL_KINDS, 4, 'T4_AUX_RATIO_LEN')) return true;
      if (tryBoxFormula(ALL_KINDS, 4, 'T4_AUX_FORMULA')) return true;
      if (tryMergeSplit(ALL_KINDS, 4, 'T4_AUX_MERGE', 'T4_AUX_CUT')) return true;
      if (tryCrossRatio(boxes, 4, 'T4_AUX_CROSS_RATIO', true)) return true;

      return false;
    };

    // Main layered fixpoint loop
    const maxIterations = 250;
    let iteration = 0;
    while (iteration < maxIterations) {
      iteration++;
      if (stopOnSolved && isSolvedNow()) break;

      if (runTier1()) continue;
      if (stopOnSolved && isSolvedNow()) break;

      if (maxTier >= 2 && runTier2()) continue;
      if (stopOnSolved && isSolvedNow()) break;

      if (maxTier >= 3 && runTier3()) continue;
      if (stopOnSolved && isSolvedNow()) break;

      if (maxTier >= 4 && runTier4()) continue;
      break;
    }

    const solvedVal = questionKey ? knowns[questionKey] : undefined;
    const isSolved = solvedVal !== undefined;

    // Backtrace dependency DAG from questionKey to extract ONLY the critical proof path!
    let criticalSteps = allSteps;
    const usedClueKeys = new Set();

    if (isSolved && questionKey) {
      const neededStepIndices = new Set();
      const visitedFacts = new Set();
      const stack = [questionKey];

      while (stack.length > 0) {
        const fk = stack.pop();
        if (visitedFacts.has(fk)) continue;
        visitedFacts.add(fk);
        const f = facts.get(fk);
        if (!f) continue;
        if (f.stepIdx === -1) {
          if (f.clueKey) usedClueKeys.add(f.clueKey);
        } else {
          neededStepIndices.add(f.stepIdx);
          const step = allSteps[f.stepIdx];
          for (const dep of step.deps) {
            if (!visitedFacts.has(dep)) stack.push(dep);
          }
        }
      }

      criticalSteps = [...neededStepIndices]
        .sort((a, b) => a - b)
        .map(idx => allSteps[idx]);
    }

    const tierCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    const distinctHardRules = new Set();
    let maxTierUsed = 0;
    let cognitiveScore = 0;

    for (const s of criticalSteps) {
      tierCounts[s.tier] = (tierCounts[s.tier] || 0) + 1;
      if (s.tier > maxTierUsed) maxTierUsed = s.tier;
      cognitiveScore += TIER_WEIGHTS[s.tier] || 1;
      if (s.tier >= 3 && s.ruleCode) distinctHardRules.add(s.ruleCode);
    }
    // Bonus for chaining distinct advanced techniques and zero immediate divisions
    cognitiveScore += distinctHardRules.size * 5;
    if (tier1StartDivisions === 0 && isSolved) cognitiveScore += 10;

    // Build boxKnowns map for exact verification in check-puzzles.mjs
    const boxKnowns = [];
    for (const [bk, info] of boxAreas.entries()) {
      const box = boxByKey.get(bk);
      if (box && box.kind !== 'atomic') {
        boxKnowns.push({
          key: bk,
          kind: box.kind,
          x1: box.x1, x2: box.x2, y1: box.y1, y2: box.y2,
          value: info.value
        });
      }
    }

    return {
      isSolved,
      solution: solvedVal,
      knowns,
      boxKnowns,
      steps: criticalSteps,
      allStepsCount: allSteps.length,
      difficultyRating: cognitiveScore,
      cognitiveScore,
      maxTier: maxTierUsed,
      tierCounts,
      distinctHardTechniques: distinctHardRules.size,
      tier1StartDivisions,
      usedClueKeys: [...usedClueKeys]
    };
  }
}

/**
 * Compute an auxiliary dashed line visual hint for a virtual box (cut or notch).
 */
function computeAuxLine(box, lines) {
  const segW = lines.w.segments;
  const segH = lines.h.segments;
  // Find whichever bounding segment does NOT fully span this box edge (meaning it is being extended!)
  const candidates = [
    { axis: 'v', at: box.x1, from: box.y1, to: box.y2, seg: segW[box.vL] },
    { axis: 'v', at: box.x2, from: box.y1, to: box.y2, seg: segW[box.vR] },
    { axis: 'h', at: box.y1, from: box.x1, to: box.x2, seg: segH[box.hT] },
    { axis: 'h', at: box.y2, from: box.x1, to: box.x2, seg: segH[box.hB] }
  ];
  for (const c of candidates) {
    if (c.seg.from > c.from || c.seg.to < c.to) {
      return { axis: c.axis, at: c.at, from: c.from, to: c.to };
    }
  }
  return null;
}

/**
 * Build all geometrically justified boxes [vL, vR, hT, hB] on the connected line-segment grid.
 * Only lines that actually touch or overlap the box's perpendicular span may bound it.
 */
function buildSupportedBoxes(rects, lines) {
  const segW = lines.w.segments;
  const segH = lines.h.segments;
  const boxes = [];

  // Map drawn rects to their exact line indices
  const rectLines = rects.map(r => {
    const [vL, vR] = lines.w.ends.get(r.id);
    const [hT, hB] = lines.h.ends.get(r.id);
    return { r, vL, vR, hT, hB };
  });

  // Sort segment indices by coordinate for canonical ordering
  const vIndices = segW.map((_, i) => i).sort((a, b) => segW[a].at - segW[b].at);
  const hIndices = segH.map((_, i) => i).sort((a, b) => segH[a].at - segH[b].at);

  for (let vi = 0; vi < vIndices.length; vi++) {
    const vL = vIndices[vi];
    const x1 = segW[vL].at;
    for (let vj = vi + 1; vj < vIndices.length; vj++) {
      const vR = vIndices[vj];
      const x2 = segW[vR].at;
      if (x2 <= x1) continue;

      for (let hi = 0; hi < hIndices.length; hi++) {
        const hT = hIndices[hi];
        const y1 = segH[hT].at;
        // Quick reject: vertical lines must touch/overlap y1 or extend below y1
        if (segW[vL].to < y1 || segW[vR].to < y1) continue;
        // Horizontal line hT must touch/overlap [x1, x2]
        if (segH[hT].to < x1 || segH[hT].from > x2) continue;

        for (let hj = hi + 1; hj < hIndices.length; hj++) {
          const hB = hIndices[hj];
          const y2 = segH[hB].at;
          if (y2 <= y1) continue;

          // Every one of the 4 bounding segments must touch or overlap the box's perpendicular span
          const vLTouch = segW[vL].from <= y2 && segW[vL].to >= y1;
          const vRTouch = segW[vR].from <= y2 && segW[vR].to >= y1;
          const hTTouch = segH[hT].from <= x2 && segH[hT].to >= x1;
          const hBTouch = segH[hB].from <= x2 && segH[hB].to >= x1;
          if (!vLTouch || !vRTouch || !hTTouch || !hBTouch) continue;

          // At least 2 sides must strictly overlap (length > 0), preventing floating detached corners
          const vLOver = Math.min(segW[vL].to, y2) - Math.max(segW[vL].from, y1) > 0;
          const vROver = Math.min(segW[vR].to, y2) - Math.max(segW[vR].from, y1) > 0;
          const hTOver = Math.min(segH[hT].to, x2) - Math.max(segH[hT].from, x1) > 0;
          const hBOver = Math.min(segH[hB].to, x2) - Math.max(segH[hB].from, x1) > 0;
          const strictCount = (vLOver ? 1 : 0) + (vROver ? 1 : 0) + (hTOver ? 1 : 0) + (hBOver ? 1 : 0);
          if (strictCount < 2) continue;

          // Classify against drawn rects
          const boxArea = (x2 - x1) * (y2 - y1);
          let exactRect = null;
          const insideRectIds = [];
          let insideAreaSum = 0;
          let parentRectId = null;
          const overlappingRectIds = [];
          let overlapAreaSum = 0;

          for (const { r, vL: rvL, vR: rvR, hT: rhT, hB: rhB } of rectLines) {
            if (rvL === vL && rvR === vR && rhT === hT && rhB === hB) {
              exactRect = r;
            }
            const ox = Math.min(x2, r.x + r.w) - Math.max(x1, r.x);
            const oy = Math.min(y2, r.y + r.h) - Math.max(y1, r.y);
            if (ox > 0 && oy > 0) {
              overlappingRectIds.push(r.id);
              overlapAreaSum += ox * oy;
              // Strictly inside this single drawn rect?
              if (r.x <= x1 && r.x + r.w >= x2 && r.y <= y1 && r.y + r.h >= y2 && !exactRect) {
                parentRectId = r.id;
              }
              // Drawn rect completely contained inside this box?
              if (r.x >= x1 && r.x + r.w <= x2 && r.y >= y1 && r.y + r.h <= y2) {
                insideRectIds.push(r.id);
                insideAreaSum += r.w * r.h;
              }
            }
          }

          let kind = 'virtual';
          let subKind = 'mixed';
          let rectId = null;
          let rectIds = [];

          if (exactRect) {
            kind = 'atomic';
            subKind = 'atomic';
            rectId = exactRect.id;
            rectIds = [exactRect.id];
          } else if (insideRectIds.length >= 2 && insideAreaSum === boxArea) {
            // Verify every side of the composite box is actually covered by the segments (strictCount === 4)
            if (strictCount === 4) {
              kind = 'composite';
              subKind = 'composite';
              rectIds = insideRectIds;
            }
          } else if (parentRectId) {
            // Must have 3 strictly overlapping edges (a clean 1-line cut across the parent rect)
            if (strictCount < 3) continue;
            kind = 'virtual';
            subKind = 'cut';
          } else if (overlapAreaSum === 0) {
            // Empty L-notch corner completion: requires at least 2 adjacent strictly overlapping sides
            const hasCorner = (vLOver && hTOver) || (vLOver && hBOver) || (vROver && hTOver) || (vROver && hBOver);
            if (!hasCorner) continue;
            kind = 'virtual';
            subKind = 'notch';
          } else {
            // Mixed box (e.g. rect + cut piece, or rect + notch): require at least 3 strictly overlapping sides
            if (strictCount < 3) continue;
            kind = 'virtual';
            subKind = 'mixed';
          }

          boxes.push({
            key: boxKey(vL, vR, hT, hB),
            vL, vR, hT, hB,
            x1, x2, y1, y2,
            kind,
            subKind,
            rectId,
            rectIds,
            parentRectId,
            overlappingRectIds
          });
        }
      }
    }
  }

  return boxes;
}

/**
 * LineAxis
 * The lines of the diagram along one axis (vertical lines for widths, horizontal lines for heights).
 * Edges at the same coordinate form one line only where they touch or overlap; a gap splits them.
 * Known distances are recorded as weighted union-find edges between lines, with full provenance.
 */
class LineAxis {
  constructor(rects, pos, len, crossPos, crossLen) {
    const edges = {};
    for (const r of rects) {
      for (const at of [r[pos], r[pos] + r[len]]) {
        (edges[at] = edges[at] || []).push([r[crossPos], r[crossPos] + r[crossLen]]);
      }
    }

    const segments = [];
    for (const [at, spans] of Object.entries(edges)) {
      spans.sort((a, b) => a[0] - b[0]);
      let current = null;
      for (const [from, to] of spans) {
        if (current && from <= current.to) {
          current.to = Math.max(current.to, to);
        } else {
          current = { at: Number(at), from, to };
          segments.push(current);
        }
      }
    }

    this.segments = segments;
    const lineOf = (at, from, to) => segments.findIndex(s => s.at === at && s.from <= from && to <= s.to);
    // Each rectangle's two lines: [start (left/top), end (right/bottom)]
    this.ends = new Map(rects.map(r => [r.id, [
      lineOf(r[pos], r[crossPos], r[crossPos] + r[crossLen]),
      lineOf(r[pos] + r[len], r[crossPos], r[crossPos] + r[crossLen])
    ]]));

    this.parent = segments.map((_, i) => i);
    this.offset = segments.map(() => 0); // position relative to parent
    this.links = []; // { a, b, length, factKey, rectId, rectIds, label, ... }
  }

  root(i) {
    if (this.parent[i] === i) return i;
    const r = this.root(this.parent[i]);
    this.offset[i] += this.offset[this.parent[i]];
    this.parent[i] = r;
    return r;
  }

  // Distance from line a to line b, or undefined if not connected by known lengths
  between(a, b) {
    if (a === b) return 0;
    if (this.root(a) !== this.root(b)) return undefined;
    return this.offset[b] - this.offset[a];
  }

  linkLines(a, b, length, meta = {}) {
    if (a === b) return;
    // Always store the link edge for shortest-path provenance (even if already connected, keep shortest)
    const ra = this.root(a);
    const rb = this.root(b);
    if (ra === rb) return;
    this.parent[rb] = ra;
    this.offset[rb] = this.offset[a] + length - this.offset[b];
    this.links.push({ a, b, length, ...meta });
  }

  // Shortest chain of known links from line `start` to line `goal`
  pathBetween(start, goal) {
    if (start === goal) return [];
    const prev = new Map([[start, null]]);
    const queue = [start];
    while (queue.length > 0 && !prev.has(goal)) {
      const line = queue.shift();
      for (const l of this.links) {
        for (const [from, to, sign] of [[l.a, l.b, 1], [l.b, l.a, -1]]) {
          if (from === line && !prev.has(to)) {
            prev.set(to, { line, link: l, sign });
            queue.push(to);
          }
        }
      }
    }
    if (!prev.has(goal)) return [];
    const steps = [];
    for (let at = goal; prev.get(at); at = prev.get(at).line) {
      const { link, sign } = prev.get(at);
      steps.unshift({ ...link, sign });
    }
    return steps;
  }
}
