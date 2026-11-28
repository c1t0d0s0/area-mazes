/**
 * AreaMazeModel represents an Area Maze puzzle configuration.
 * Grid consists of rects: { id, x, y, w, h, area }
 *   Coordinates x, y, w, h may be integers or exact dyadic rationals (k/2, k/4, k/8),
 *   while all given clues, spans, and the final solution are strictly positive integers.
 * Clues are known values on individual rects: { 'A_area': 24, 'B_w': 6, 'C_h': 4, ... }
 * Spans are combined length clues spanning 2+ aligned rects:
 *   { id: 'S1', axis: 'w'|'h', rectIds: ['A', 'B'], side: 'top'|'bottom'|'left'|'right', value: 13 }
 * Question target: { type: 'area'|'w'|'h', targetId: 'rect_1' }
 */

export class AreaMazeModel {
  constructor({ id, title, difficulty = 'Medium', rects = [], clues = {}, spans = [], question = null, solution = null }) {
    this.id = id || `maze_${Date.now()}`;
    this.title = title || 'Area Maze Puzzle';
    this.difficulty = difficulty; // Easy, Medium, Hard, Expert, Grandmaster
    this.rects = rects; // Array of { id, x, y, w, h }
    this.clues = clues; // Object map: { 'rect_1_area': 24, 'rect_2_w': 6, ... }
    this.spans = Array.isArray(spans) ? spans : []; // Optional span dimension clues
    this.question = question; // { type: 'area'|'w'|'h', targetId: 'rect_1' }
    this.solution = solution; // Integer answer for question

    this.computeDerivedProperties();
  }

  computeDerivedProperties() {
    this.rects.forEach(r => {
      r.area = r.w * r.h;
    });

    // Compute bounding box
    if (this.rects.length > 0) {
      this.minX = Math.min(...this.rects.map(r => r.x));
      this.minY = Math.min(...this.rects.map(r => r.y));
      this.maxX = Math.max(...this.rects.map(r => r.x + r.w));
      this.maxY = Math.max(...this.rects.map(r => r.y + r.h));
      this.totalWidth = this.maxX - this.minX;
      this.totalHeight = this.maxY - this.minY;
    } else {
      this.minX = 0; this.minY = 0;
      this.maxX = 10; this.maxY = 10;
      this.totalWidth = 10; this.totalHeight = 10;
    }
  }

  static fromJSON(json) {
    return new AreaMazeModel(json);
  }

  toJSON() {
    const out = {
      id: this.id,
      title: this.title,
      difficulty: this.difficulty,
      rects: this.rects,
      clues: this.clues,
      question: this.question,
      solution: this.solution
    };
    if (this.spans && this.spans.length > 0) {
      out.spans = this.spans;
    }
    return out;
  }
}
