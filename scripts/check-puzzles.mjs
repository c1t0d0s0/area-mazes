// Checks that every puzzle can be solved by logic alone, without guessing lengths from how the diagram looks,
// and enforces strict difficulty tier gates (especially ensuring Grandmaster truly requires deep Tier-4 reasoning).
// Run: npm run check:puzzles
import { PRESET_PUZZLES } from '../src/engine/PresetPuzzles.js';
import { MONTHLY_PACK_MONTH, MONTHLY_PUZZLES } from '../src/engine/MonthlyPuzzles.js';
import { AreaMazeGenerator } from '../src/engine/AreaMazeGenerator.js';
import { AreaMazeModel } from '../src/engine/AreaMazeModel.js';
import { AreaMazeSolver, needsReasoning } from '../src/engine/AreaMazeSolver.js';

const GENERATED_PER_DIFFICULTY = {
  Easy: 30,
  Medium: 30,
  Hard: 20,
  Expert: 15,
  Grandmaster: 15
};
const problems = [];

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
  const bboxArea = (maxX - minX) * (maxY - minY);
  return unionArea < bboxArea;
}

function isTouching(r1, r2) {
  const xOverlap = Math.min(r1.x + r1.w, r2.x + r2.w) - Math.max(r1.x, r2.x);
  const yOverlap = Math.min(r1.y + r1.h, r2.y + r2.h) - Math.max(r1.y, r2.y);
  if (xOverlap > 0 && (r1.y + r1.h === r2.y || r2.y + r2.h === r1.y)) return true;
  if (yOverlap > 0 && (r1.x + r1.w === r2.x || r2.x + r2.w === r1.x)) return true;
  return false;
}

function checkAntiGuessing(model, label) {
  const targetId = model.question?.targetId;
  const targetType = model.question?.type || 'area';
  const targetRect = model.rects.find(r => r.id === targetId);
  const solution = model.solution;

  // 1. Target solution must not match neighbor area, width, or height
  if (targetRect) {
    const neighbors = model.rects.filter(r => r.id !== targetId && isTouching(targetRect, r));
    for (const n of neighbors) {
      const nArea = (model.clues && model.clues[`${n.id}_area`]) || (n.w * n.h);
      const nW = (model.clues && model.clues[`${n.id}_w`]) || n.w;
      const nH = (model.clues && model.clues[`${n.id}_h`]) || n.h;
      if (solution === nArea) {
        problems.push(`${label}: Target solution ${solution} matches neighbor ${n.id} area ${nArea}`);
      }
      if (targetType === 'area' && (solution === nW || solution === nH)) {
        problems.push(`${label}: Target area ${solution} matches neighbor ${n.id} dimension (w=${nW}, h=${nH})`);
      }
    }
  }

  // 2. No two touching rectangles have the exact same area
  for (let i = 0; i < model.rects.length; i++) {
    for (let j = i + 1; j < model.rects.length; j++) {
      const r1 = model.rects[i];
      const r2 = model.rects[j];
      if (isTouching(r1, r2)) {
        const a1 = r1.w * r1.h;
        const a2 = r2.w * r2.h;
        if (a1 === a2) {
          problems.push(`${label}: Touching rectangles ${r1.id} and ${r2.id} both have area ${a1}`);
        }
      }
    }
  }

  // 3. No single area value appears 3 or more times
  const areaCounts = {};
  for (const r of model.rects) {
    const a = r.w * r.h;
    areaCounts[a] = (areaCounts[a] || 0) + 1;
    if (areaCounts[a] >= 3) {
      problems.push(`${label}: Area ${a} appears ${areaCounts[a]} times across the board`);
    }
  }
}

function checkSpansGeometry(model, label) {
  for (const sp of model.spans || []) {
    const spanned = (sp.rectIds || []).map(id => model.rects.find(r => r.id === id)).filter(Boolean);
    if (spanned.length !== (sp.rectIds || []).length || spanned.length < 2) {
      problems.push(`${label}: Span ${sp.id} references invalid rectIds`);
      continue;
    }
    const actual = sp.axis === 'h'
      ? Math.max(...spanned.map(r => r.y + r.h)) - Math.min(...spanned.map(r => r.y))
      : Math.max(...spanned.map(r => r.x + r.w)) - Math.min(...spanned.map(r => r.x));
    if (actual !== sp.value) {
      problems.push(`${label}: Span ${sp.id} value is ${sp.value}, but actual geometry is ${actual}`);
    }
  }
}

function checkClueMinimality(model, label) {
  for (const k of Object.keys(model.clues || {})) {
    const nextClues = { ...model.clues };
    delete nextClues[k];
    const test = new AreaMazeModel({ ...model.toJSON(), clues: nextClues });
    if (new AreaMazeSolver(test).solve().isSolved) {
      problems.push(`${label}: Clue ${k} is redundant (puzzle remains solvable without it)`);
    }
  }
  for (let i = 0; i < (model.spans || []).length; i++) {
    const nextSpans = model.spans.filter((_, idx) => idx !== i);
    const test = new AreaMazeModel({ ...model.toJSON(), spans: nextSpans });
    if (new AreaMazeSolver(test).solve().isSolved) {
      problems.push(`${label}: Span ${model.spans[i].id} is redundant (puzzle remains solvable without it)`);
    }
  }
}

function check(model, label, options = {}) {
  if (model.difficulty === 'Grandmaster' && !isNonRectangular(model.rects)) {
    problems.push(`${label}: Grandmaster puzzle must have a non-rectangular outer boundary`);
  }
  checkSpansGeometry(model, label);
  if (options.antiGuessing && (model.difficulty === 'Grandmaster' || model.difficulty === 'Expert')) {
    checkAntiGuessing(model, label);
  }
  const result = new AreaMazeSolver(model).solve();
  if (!result.isSolved || result.solution !== model.solution) {
    problems.push(`${label}: not solvable by logic (expected ${model.solution}, got ${result.solution})`);
    return result;
  }
  if (!needsReasoning(model)) {
    problems.push(`${label}: just an area calculation on the question's own rectangle`);
  }
  for (const [key, value] of Object.entries(result.knowns)) {
    const [, id, type] = key.match(/^(.*)_(area|w|h)$/);
    const rect = model.rects.find(r => r.id === id);
    const actual = type === 'w' ? rect.w : type === 'h' ? rect.h : rect.w * rect.h;
    if (value !== actual) problems.push(`${label}: ${key} is ${value}, but the real value is ${actual}`);
  }
  for (const bk of result.boxKnowns || []) {
    const actual = (bk.x2 - bk.x1) * (bk.y2 - bk.y1);
    if (bk.value !== actual) {
      problems.push(`${label}: Box ${bk.key} (${bk.kind}) deduced area ${bk.value}, real is ${actual}`);
    }
  }

  // Strict difficulty tier gates for preset puzzles
  if (options.presetDifficultyGate) {
    if (model.difficulty === 'Hard') {
      if (result.maxTier < 2 || new AreaMazeSolver(model).solve({ maxTier: 1 }).isSolved) {
        problems.push(`${label}: Hard preset must not be solvable by Tier-1 rules alone (maxTier=${result.maxTier})`);
      }
    } else if (model.difficulty === 'Expert') {
      if (result.tier1StartDivisions > 0) {
        problems.push(`${label}: Expert preset must have 0 immediate Tier-1 divisions (got ${result.tier1StartDivisions})`);
      }
      if (result.maxTier < 3 || new AreaMazeSolver(model).solve({ maxTier: 2 }).isSolved) {
        problems.push(`${label}: Expert preset must not be solvable by Tier 1-2 alone (maxTier=${result.maxTier})`);
      }
    } else if (model.difficulty === 'Grandmaster') {
      if (result.tier1StartDivisions > 0) {
        problems.push(`${label}: Grandmaster preset must have 0 immediate Tier-1 divisions (got ${result.tier1StartDivisions})`);
      }
      if (result.maxTier < 4 || new AreaMazeSolver(model).solve({ maxTier: 3 }).isSolved) {
        problems.push(`${label}: Grandmaster preset must require Tier-4 Master reasoning (maxTier=${result.maxTier})`);
      }
      const hardCount = (result.tierCounts[3] || 0) + (result.tierCounts[4] || 0);
      if (hardCount < 4 || (result.tierCounts[4] || 0) < 2) {
        problems.push(`${label}: Grandmaster preset needs >=4 Tier 3/4 steps and >=2 Tier 4 steps (got ${JSON.stringify(result.tierCounts)})`);
      }
      if (result.steps.length < 11) {
        problems.push(`${label}: Grandmaster preset needs >=11 critical steps (got ${result.steps.length})`);
      }
      if (result.cognitiveScore < 75) {
        problems.push(`${label}: Grandmaster preset cognitiveScore too low (${result.cognitiveScore} < 75)`);
      }
      checkClueMinimality(model, label);
    }
  }

  return result;
}

const statsByDiff = {};
for (const level of PRESET_PUZZLES) {
  const res = check(new AreaMazeModel(structuredClone(level)), level.id, {
    antiGuessing: true,
    presetDifficultyGate: true
  });
  const d = level.difficulty;
  (statsByDiff[d] = statsByDiff[d] || []).push({
    rects: level.rects.length,
    clues: Object.keys(level.clues).length + (level.spans || []).length,
    steps: res.steps.length,
    score: res.cognitiveScore,
    maxTier: res.maxTier,
    t1Start: res.tier1StartDivisions
  });
}

if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(MONTHLY_PACK_MONTH || '')) {
  problems.push(`MONTHLY_PACK_MONTH "${MONTHLY_PACK_MONTH}" is not YYYY-MM`);
}
const monthlyPrefix = `monthly_${String(MONTHLY_PACK_MONTH).replace('-', '_')}_`;
const monthlySeenIds = new Set();
for (const level of MONTHLY_PUZZLES) {
  if (!level.id.startsWith(monthlyPrefix)) {
    problems.push(`${level.id}: Monthly puzzle id must start with "${monthlyPrefix}"`);
  }
  if (monthlySeenIds.has(level.id)) {
    problems.push(`${level.id}: Duplicate monthly puzzle id`);
  }
  monthlySeenIds.add(level.id);
  check(new AreaMazeModel(structuredClone(level)), level.id, {
    antiGuessing: true,
    presetDifficultyGate: true
  });
}

let totalGenerated = 0;
for (const difficulty of ['Easy', 'Medium', 'Hard', 'Expert', 'Grandmaster']) {
  check(AreaMazeGenerator.getFallbackModel(difficulty), `fallback ${difficulty}`);
  const count = GENERATED_PER_DIFFICULTY[difficulty];
  totalGenerated += count;
  for (let i = 0; i < count; i++) {
    check(AreaMazeGenerator.generate(difficulty), `generated ${difficulty} #${i + 1}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) found`);
  process.exit(1);
}

console.log(`OK: ${PRESET_PUZZLES.length} preset levels, ${MONTHLY_PUZZLES.length} monthly levels (${MONTHLY_PACK_MONTH}), and ${totalGenerated} generated puzzles passed all logic & difficulty gates`);
for (const [d, list] of Object.entries(statsByDiff)) {
  const avg = (fn) => (list.reduce((a, b) => a + fn(b), 0) / list.length).toFixed(1);
  const minScore = Math.min(...list.map(x => x.score));
  const maxScore = Math.max(...list.map(x => x.score));
  const zeroStart = list.filter(x => x.t1Start === 0).length;
  console.log(`  ${d.padEnd(11)} n=${String(list.length).padStart(2)} | rects=${avg(x => x.rects)} | clues+spans=${avg(x => x.clues)} | steps=${avg(x => x.steps)} | score=${minScore}..${maxScore} | zeroT1Start=${zeroStart}/${list.length}`);
}
