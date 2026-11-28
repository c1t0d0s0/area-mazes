import { t } from '../utils/i18n.js';

/**
 * Deterministic hash for seeding visual jitter in non-proportional mode.
 */
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Build a strictly monotonic coordinate map from real coordinates to visual coordinates.
 * For Hard / Expert / Grandmaster, intervals are deliberately equalized + subtly jittered
 * (uncorrelated with true numeric ratios) so players cannot eyeball lengths or areas,
 * while 100% preserving edge sharing, collinearity, and T-junctions.
 */
function buildVisualCoordMap(coords, seed, nonProportional) {
  const unique = [...new Set(coords)].sort((a, b) => a - b);
  if (unique.length <= 1) {
    return {
      map: () => 0,
      total: 10
    };
  }

  const vis = [0];
  let rng = seed || 1;
  const nextRand = () => {
    rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
    return rng / 4294967296;
  };

  for (let i = 0; i < unique.length - 1; i++) {
    const rawStep = unique[i + 1] - unique[i];
    if (nonProportional) {
      // Equalized readable interval with deterministic jitter unrelated to rawStep
      const visualStep = 1.0 + nextRand() * 0.45;
      vis.push(vis[i] + visualStep);
    } else {
      // Preserve true proportions on Easy/Medium (guard tiny slivers)
      vis.push(vis[i] + Math.max(rawStep, 1.2));
    }
  }

  const map = (val) => {
    const idx = unique.indexOf(val);
    if (idx !== -1) return vis[idx];
    // Piecewise linear interpolation for any intermediate coordinate
    if (val <= unique[0]) return vis[0];
    const last = unique.length - 1;
    if (val >= unique[last]) return vis[last];
    for (let i = 0; i < last; i++) {
      if (val >= unique[i] && val <= unique[i + 1]) {
        const frac = (val - unique[i]) / (unique[i + 1] - unique[i]);
        return vis[i] + frac * (vis[i + 1] - vis[i]);
      }
    }
    return vis[0];
  };

  return { map, total: vis[vis.length - 1] };
}

/**
 * Assign non-overlapping stacking levels (0, 1, ...) to span brackets on the same side.
 */
function assignSpanLevels(spansOnSide) {
  const levels = []; // array of arrays of [start, end]
  return spansOnSide.map(item => {
    let lvl = 0;
    while (true) {
      if (!levels[lvl]) levels[lvl] = [];
      const overlaps = levels[lvl].some(([s, e]) => !(item.end <= s + 2 || item.start >= e - 2));
      if (!overlaps) {
        levels[lvl].push([item.start, item.end]);
        return { ...item, level: lvl };
      }
      lvl++;
    }
  });
}

/**
 * MazeRenderer
 * SVG-based interactive renderer for Area Maze diagrams.
 * Supports non-proportional topological rendering (Hard/Expert/Grandmaster),
 * span dimension brackets, and multi-rect + auxiliary-line visual hints.
 */
export class MazeRenderer {
  constructor(containerEl, { onSelectTarget, userInputs = {}, notes = {}, isNoteMode = false } = {}) {
    this.container = containerEl;
    this.onSelectTarget = onSelectTarget;
    this.userInputs = userInputs;
    this.notes = notes;
    this.isNoteMode = isNoteMode;
    this.model = null;
    this.activeTarget = { rectId: null, type: 'area' };
    this.highlightedRects = new Set();
    this.refHighlightedRects = new Set();
    this.hintBox = null;
    this.hintAuxLine = null;
  }

  setModel(model) {
    this.model = model;
    this.render();
  }

  setUserInputs(userInputs) {
    this.userInputs = userInputs;
    this.render();
  }

  setNotes(notes) {
    this.notes = notes;
    this.render();
  }

  setNoteMode(isNoteMode) {
    this.isNoteMode = isNoteMode;
    this.render();
  }

  setActiveTarget(target) {
    if (typeof target === 'string') {
      this.activeTarget = { rectId: target, type: 'area' };
    } else if (target) {
      this.activeTarget = target;
    }
    this.updateHighlights();
  }

  setHighlights(rectIdArray = []) {
    this.setHintOverlay({ highlightRectIds: rectIdArray });
  }

  setHintOverlay({ highlightRectIds = [], refRectIds = [], highlightBox = null, auxLine = null } = {}) {
    this.highlightedRects = new Set(highlightRectIds || []);
    this.refHighlightedRects = new Set((refRectIds || []).filter(id => !this.highlightedRects.has(id)));
    this.hintBox = highlightBox || null;
    this.hintAuxLine = auxLine || null;
    this.render();
  }

  isNonProportional() {
    if (!this.model) return false;
    return ['Hard', 'Expert', 'Grandmaster'].includes(this.model.difficulty);
  }

  render() {
    if (!this.model || !this.container) return;

    const { rects, clues, question, spans = [] } = this.model;
    const nonProportional = this.isNonProportional();
    const seed = hashString(String(this.model.id || 'maze'));

    const allX = rects.flatMap(r => [r.x, r.x + r.w]);
    const allY = rects.flatMap(r => [r.y, r.y + r.h]);
    const xMap = buildVisualCoordMap(allX, seed ^ 0x9e3779b9, nonProportional);
    const yMap = buildVisualCoordMap(allY, seed ^ 0x85ebca6b, nonProportional);

    // Count span sides to reserve clean margins
    const spanCountBySide = { top: 0, bottom: 0, left: 0, right: 0 };
    for (const sp of spans) {
      const side = sp.side || (sp.axis === 'h' ? 'right' : 'bottom');
      if (spanCountBySide[side] !== undefined) spanCountBySide[side]++;
    }

    const svgWidth = 680;
    const svgHeight = 560;

    const marginTop = 54 + Math.min(spanCountBySide.top, 2) * 28;
    const marginBottom = (nonProportional ? 56 : 44) + Math.min(spanCountBySide.bottom, 2) * 28;
    const marginLeft = 72 + Math.min(spanCountBySide.left, 2) * 34;
    const marginRight = 56 + Math.min(spanCountBySide.right, 2) * 34;

    const drawW = svgWidth - marginLeft - marginRight;
    const drawH = svgHeight - marginTop - marginBottom;

    const scale = Math.min(drawW / (xMap.total || 1), drawH / (yMap.total || 1));
    const offsetX = marginLeft + (drawW - xMap.total * scale) / 2;
    const offsetY = marginTop + (drawH - yMap.total * scale) / 2;

    const toSvgX = (x) => offsetX + xMap.map(x) * scale;
    const toSvgY = (y) => offsetY + yMap.map(y) * scale;

    const rectById = new Map(rects.map(r => [r.id, r]));
    const minSvgX = offsetX;
    const maxSvgX = offsetX + xMap.total * scale;
    const minSvgY = offsetY;
    const maxSvgY = offsetY + yMap.total * scale;

    // Detect if any top/left boundary rect displays an edge badge (to avoid span bracket overlap)
    const hasTopEdgeBadge = rects.some(r =>
      r.y === this.model.minY && (
        clues[`${r.id}_w`] !== undefined ||
        (question && question.targetId === r.id && question.type === 'w') ||
        this.notes[`${r.id}_w`] ||
        this.isNoteMode
      )
    );
    const hasLeftEdgeBadge = rects.some(r =>
      r.x === this.model.minX && (
        clues[`${r.id}_h`] !== undefined ||
        (question && question.targetId === r.id && question.type === 'h') ||
        this.notes[`${r.id}_h`] ||
        this.isNoteMode
      )
    );

    let svgHtml = `
      <svg id="area-maze-svg" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg" class="maze-svg">
        <g class="grid-background">
    `;

    // 1. Render all rectangles
    rects.forEach((r) => {
      const sx = toSvgX(r.x);
      const sy = toSvgY(r.y);
      const sw = toSvgX(r.x + r.w) - sx;
      const sh = toSvgY(r.y + r.h) - sy;

      const isQuestionTarget = question && question.targetId === r.id && question.type === 'area';
      const isSelected = this.activeTarget.rectId === r.id && this.activeTarget.type === 'area';
      const isHighlighted = this.highlightedRects.has(r.id);
      const isRefHighlighted = this.refHighlightedRects.has(r.id);

      let rectClass = 'maze-rect';
      if (isQuestionTarget) rectClass += ' question-rect';
      if (isSelected) rectClass += ' active-rect';
      if (isHighlighted) rectClass += ' highlighted-rect';
      else if (isRefHighlighted) rectClass += ' ref-highlighted-rect';

      const areaClue = clues[`${r.id}_area`];
      const userInputArea = this.userInputs[`${r.id}_area`];
      const noteArea = this.notes[`${r.id}_area`] || this.notes[r.id];

      let areaText = '';
      let isQuestion = false;

      if (isQuestionTarget) {
        areaText = userInputArea !== undefined ? userInputArea : '?';
        isQuestion = true;
      } else if (areaClue !== undefined) {
        areaText = `${areaClue} cm²`;
      } else if (userInputArea !== undefined) {
        areaText = `${userInputArea} cm²`;
      }

      // Scale font slightly down for compact rectangles in 10–14 rect Grandmaster diagrams
      const minDim = Math.min(sw, sh);
      const compactClass = minDim < 58 ? ' area-label-compact' : '';

      svgHtml += `
        <g class="rect-group" data-id="${r.id}">
          <rect
            x="${sx}" y="${sy}" width="${sw}" height="${sh}"
            class="${rectClass}"
            data-id="${r.id}" data-type="area"
            rx="4" ry="4"
          />
      `;

      if (areaText !== '') {
        const textClass = isQuestion ? 'area-label question-label' : `area-label${compactClass}`;
        svgHtml += `
          <text
            x="${sx + sw / 2}" y="${sy + sh / 2}"
            class="${textClass}" data-id="${r.id}" data-type="area"
            text-anchor="middle" dominant-baseline="central"
          >${areaText}</text>
        `;
      }

      if (noteArea) {
        const noteY = areaText !== '' ? (sy + sh / 2 + (isQuestion ? 24 : 17)) : (sy + sh / 2);
        svgHtml += `
          <text
            x="${sx + sw / 2}" y="${noteY}"
            class="note-label" data-id="${r.id}" data-type="area"
            text-anchor="middle" dominant-baseline="central"
          >✎ ${noteArea}</text>
        `;
      }

      if (isHighlighted && sw >= 68 && sh >= 40) {
        svgHtml += `
          <rect x="${sx + sw / 2 - 34}" y="${sy + 5}" width="68" height="17" class="hint-focus-bg" rx="8.5"/>
          <text x="${sx + sw / 2}" y="${sy + 13.5}" class="hint-focus-label" text-anchor="middle" dominant-baseline="central">${t('focusHere')}</text>
        `;
      }

      svgHtml += `</g>`;
    });

    // 2. Render composite/virtual hint box frame & red dashed auxiliary line (above rects, below edge labels)
    if (this.hintBox) {
      const bx = toSvgX(this.hintBox.x);
      const by = toSvgY(this.hintBox.y);
      const bw = toSvgX(this.hintBox.x + this.hintBox.w) - bx;
      const bh = toSvgY(this.hintBox.y + this.hintBox.h) - by;
      svgHtml += `
        <rect x="${bx + 2}" y="${by + 2}" width="${Math.max(bw - 4, 2)}" height="${Math.max(bh - 4, 2)}"
          class="hint-box-frame" rx="4" ry="4" />
      `;
    }

    if (this.hintAuxLine) {
      const a = this.hintAuxLine;
      const x1 = a.axis === 'v' ? toSvgX(a.at) : toSvgX(a.from);
      const x2 = a.axis === 'v' ? toSvgX(a.at) : toSvgX(a.to);
      const y1 = a.axis === 'h' ? toSvgY(a.at) : toSvgY(a.from);
      const y2 = a.axis === 'h' ? toSvgY(a.at) : toSvgY(a.to);
      svgHtml += `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="hint-aux-line" />
      `;
    }

    // 3. Render edge clues & edge notes (rendered after rects so badges sit cleanly on top)
    rects.forEach((r) => {
      const sx = toSvgX(r.x);
      const sy = toSvgY(r.y);
      const sw = toSvgX(r.x + r.w) - sx;
      const sh = toSvgY(r.y + r.h) - sy;

      const wClue = clues[`${r.id}_w`];
      const hClue = clues[`${r.id}_h`];
      const isWQuestion = question && question.targetId === r.id && question.type === 'w';
      const isHQuestion = question && question.targetId === r.id && question.type === 'h';
      const wNote = this.notes[`${r.id}_w`];
      const hNote = this.notes[`${r.id}_h`];
      const isWActive = this.activeTarget.rectId === r.id && this.activeTarget.type === 'w';
      const isHActive = this.activeTarget.rectId === r.id && this.activeTarget.type === 'h';

      // Width Clue / Note (Top Edge)
      let wVal = null;
      let wClass = 'edge-label';
      let isWNote = false;
      if (isWQuestion) {
        wVal = this.userInputs[`${r.id}_w`] !== undefined ? this.userInputs[`${r.id}_w`] : '?';
        wClass = 'edge-label question-label';
      } else if (wClue !== undefined) {
        wVal = `${wClue} cm`;
      } else if (wNote) {
        wVal = `✎ ${wNote}`;
        wClass = 'edge-label note-edge-label';
        isWNote = true;
      }

      const displayWVal = wVal || (isWActive ? '?' : (this.isNoteMode ? t('placeholderWidth') : null));
      const isPlaceholderW = !wVal && !isWActive;
      if (displayWVal !== null) {
        const strLenW = String(displayWVal).length;
        const badgeW = Math.max(46, strLenW * 8.5 + 14);
        let bgClassW = 'edge-bg';
        if (isWActive) bgClassW += ' active-edge-bg';
        if (isWNote) bgClassW += ' note-edge-bg';
        if (isPlaceholderW) bgClassW += ' placeholder-edge-bg';
        const badgeY = sy - 12;

        svgHtml += `
          <g class="edge-group" data-id="${r.id}" data-type="w">
            <rect x="${sx + sw / 2 - badgeW / 2}" y="${badgeY - 11}" width="${badgeW}" height="22" class="${bgClassW}" rx="11"/>
            <text x="${sx + sw / 2}" y="${badgeY}" class="${wClass} ${isPlaceholderW ? 'placeholder-label' : ''}" text-anchor="middle" dominant-baseline="central">${displayWVal}</text>
          </g>
        `;
      }

      // Height Clue / Note (Left Edge)
      let hVal = null;
      let hClass = 'edge-label';
      let isHNote = false;
      if (isHQuestion) {
        hVal = this.userInputs[`${r.id}_h`] !== undefined ? this.userInputs[`${r.id}_h`] : '?';
        hClass = 'edge-label question-label';
      } else if (hClue !== undefined) {
        hVal = `${hClue} cm`;
      } else if (hNote) {
        hVal = `✎ ${hNote}`;
        hClass = 'edge-label note-edge-label';
        isHNote = true;
      }

      const displayHVal = hVal || (isHActive ? '?' : (this.isNoteMode ? t('placeholderHeight') : null));
      const isPlaceholderH = !hVal && !isHActive;
      if (displayHVal !== null) {
        const strLenH = String(displayHVal).length;
        const badgeH = Math.max(46, strLenH * 8.5 + 14);
        const centerX = sx - 28;
        let bgClassH = 'edge-bg';
        if (isHActive) bgClassH += ' active-edge-bg';
        if (isHNote) bgClassH += ' note-edge-bg';
        if (isPlaceholderH) bgClassH += ' placeholder-edge-bg';

        svgHtml += `
          <g class="edge-group" data-id="${r.id}" data-type="h">
            <rect x="${centerX - badgeH / 2}" y="${sy + sh / 2 - 11}" width="${badgeH}" height="22" class="${bgClassH}" rx="11"/>
            <text x="${centerX}" y="${sy + sh / 2}" class="${hClass} ${isPlaceholderH ? 'placeholder-label' : ''}" text-anchor="middle" dominant-baseline="central">${displayHVal}</text>
          </g>
        `;
      }
    });

    // 4. Render Span Dimension Brackets (|← N cm →|)
    if (spans.length > 0) {
      const grouped = { top: [], bottom: [], left: [], right: [] };
      spans.forEach(sp => {
        const spanned = (sp.rectIds || []).map(id => rectById.get(id)).filter(Boolean);
        if (spanned.length < 2) return;
        const side = sp.side || (sp.axis === 'h' ? 'right' : 'bottom');
        if (sp.axis === 'w') {
          const xStart = Math.min(...spanned.map(r => r.x));
          const xEnd = Math.max(...spanned.map(r => r.x + r.w));
          const anchorY = side === 'top'
            ? Math.min(...spanned.map(r => r.y))
            : Math.max(...spanned.map(r => r.y + r.h));
          grouped[side].push({
            sp,
            start: toSvgX(xStart),
            end: toSvgX(xEnd),
            anchor: toSvgY(anchorY)
          });
        } else {
          const yStart = Math.min(...spanned.map(r => r.y));
          const yEnd = Math.max(...spanned.map(r => r.y + r.h));
          const anchorX = side === 'left'
            ? Math.min(...spanned.map(r => r.x))
            : Math.max(...spanned.map(r => r.x + r.w));
          grouped[side].push({
            sp,
            start: toSvgY(yStart),
            end: toSvgY(yEnd),
            anchor: toSvgX(anchorX)
          });
        }
      });

      const renderHorizontalSpan = (item, side) => {
        const baseOffset = side === 'top' ? (hasTopEdgeBadge ? 38 : 22) : 22;
        const lineY = side === 'top'
          ? minSvgY - baseOffset - item.level * 26
          : maxSvgY + baseOffset + item.level * 26;
        const label = `${item.sp.value} cm`;
        const badgeW = Math.max(46, label.length * 8 + 14);
        const midX = (item.start + item.end) / 2;

        return `
          <g class="span-group">
            <line x1="${item.start}" y1="${item.anchor}" x2="${item.start}" y2="${lineY}" class="span-witness"/>
            <line x1="${item.end}" y1="${item.anchor}" x2="${item.end}" y2="${lineY}" class="span-witness"/>
            <line x1="${item.start}" y1="${lineY - 5}" x2="${item.start}" y2="${lineY + 5}" class="span-tick"/>
            <line x1="${item.end}" y1="${lineY - 5}" x2="${item.end}" y2="${lineY + 5}" class="span-tick"/>
            <line x1="${item.start}" y1="${lineY}" x2="${item.end}" y2="${lineY}" class="span-line"/>
            <rect x="${midX - badgeW / 2}" y="${lineY - 10}" width="${badgeW}" height="20" class="span-bg" rx="10"/>
            <text x="${midX}" y="${lineY}" class="span-label" text-anchor="middle" dominant-baseline="central">${label}</text>
          </g>
        `;
      };

      const renderVerticalSpan = (item, side) => {
        const baseOffset = side === 'left' ? (hasLeftEdgeBadge ? 64 : 26) : 26;
        const lineX = side === 'left'
          ? minSvgX - baseOffset - item.level * 34
          : maxSvgX + baseOffset + item.level * 34;
        const label = `${item.sp.value} cm`;
        const badgeW = Math.max(46, label.length * 8 + 12);
        const midY = (item.start + item.end) / 2;

        return `
          <g class="span-group">
            <line x1="${item.anchor}" y1="${item.start}" x2="${lineX}" y2="${item.start}" class="span-witness"/>
            <line x1="${item.anchor}" y1="${item.end}" x2="${lineX}" y2="${item.end}" class="span-witness"/>
            <line x1="${lineX - 5}" y1="${item.start}" x2="${lineX + 5}" y2="${item.start}" class="span-tick"/>
            <line x1="${lineX - 5}" y1="${item.end}" x2="${lineX + 5}" y2="${item.end}" class="span-tick"/>
            <line x1="${lineX}" y1="${item.start}" x2="${lineX}" y2="${item.end}" class="span-line"/>
            <rect x="${lineX - badgeW / 2}" y="${midY - 10}" width="${badgeW}" height="20" class="span-bg" rx="10"/>
            <text x="${lineX}" y="${midY}" class="span-label" text-anchor="middle" dominant-baseline="central">${label}</text>
          </g>
        `;
      };

      assignSpanLevels(grouped.top).forEach(it => { svgHtml += renderHorizontalSpan(it, 'top'); });
      assignSpanLevels(grouped.bottom).forEach(it => { svgHtml += renderHorizontalSpan(it, 'bottom'); });
      assignSpanLevels(grouped.left).forEach(it => { svgHtml += renderVerticalSpan(it, 'left'); });
      assignSpanLevels(grouped.right).forEach(it => { svgHtml += renderVerticalSpan(it, 'right'); });
    }

    // 5. Subtle "Diagram not drawn to scale" caption for non-proportional difficulties
    if (nonProportional) {
      svgHtml += `
        <text x="${svgWidth - 16}" y="${svgHeight - 10}" class="scale-note" text-anchor="end">${t('diagramNotToScale')}</text>
      `;
    }

    svgHtml += `</g></svg>`;

    this.container.innerHTML = svgHtml;

    // Attach click listeners for area and edges
    this.container.querySelectorAll('[data-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const rectId = el.getAttribute('data-id');
        const type = el.getAttribute('data-type') || 'area';
        this.activeTarget = { rectId, type };
        this.updateHighlights();
        if (this.onSelectTarget) this.onSelectTarget(this.activeTarget);
      });
    });
  }

  updateHighlights() {
    if (!this.container) return;

    const rects = this.container.querySelectorAll('.maze-rect');
    rects.forEach(r => {
      const id = r.getAttribute('data-id');
      if (id === this.activeTarget.rectId && this.activeTarget.type === 'area') {
        r.classList.add('active-rect');
      } else {
        r.classList.remove('active-rect');
      }
      if (this.highlightedRects.has(id)) {
        r.classList.add('highlighted-rect');
        r.classList.remove('ref-highlighted-rect');
      } else if (this.refHighlightedRects.has(id)) {
        r.classList.remove('highlighted-rect');
        r.classList.add('ref-highlighted-rect');
      } else {
        r.classList.remove('highlighted-rect');
        r.classList.remove('ref-highlighted-rect');
      }
    });

    const edgeGroups = this.container.querySelectorAll('.edge-group');
    edgeGroups.forEach(grp => {
      const id = grp.getAttribute('data-id');
      const type = grp.getAttribute('data-type');
      const bg = grp.querySelector('.edge-bg');

      if (bg) {
        if (id === this.activeTarget.rectId && type === this.activeTarget.type) {
          bg.classList.add('active-edge-bg');
        } else {
          bg.classList.remove('active-edge-bg');
        }
      }
    });
  }
}
