import { sounds } from '../utils/SoundManager.js';
import { t } from '../utils/i18n.js';

export class HintModal {
  constructor(containerEl, { onHighlightSteps } = {}) {
    this.container = containerEl;
    this.onHighlightSteps = onHighlightSteps;
    this.steps = [];
    this.currentStepIdx = 0;
    this.boundKeyHandler = this.handleKeyDown.bind(this);
  }

  show(steps = []) {
    this.steps = steps;
    this.currentStepIdx = 0;
    this.render();
    this.container.classList.add('open');
    this.notifyHighlight();
    window.addEventListener('keydown', this.boundKeyHandler);
  }

  hide() {
    this.container.classList.remove('open');
    window.removeEventListener('keydown', this.boundKeyHandler);
    if (this.onHighlightSteps) this.onHighlightSteps(null);
  }

  handleKeyDown(e) {
    if (e.key === 'Escape') {
      sounds.playClick();
      this.hide();
    }
  }

  notifyHighlight() {
    if (this.steps.length > 0 && this.onHighlightSteps) {
      const step = this.steps[this.currentStepIdx];
      if (step) {
        this.onHighlightSteps({
          highlightRectIds: step.highlightRectIds && step.highlightRectIds.length > 0
            ? step.highlightRectIds
            : (step.rectId ? [step.rectId] : []),
          refRectIds: step.refRectIds || [],
          highlightBox: step.highlightBox || null,
          auxLine: step.auxLine || null
        });
      }
    }
  }

  render() {
    if (this.steps.length === 0) {
      this.container.innerHTML = `
        <div class="hint-modal-backdrop">
          <div class="modal-card hint-card">
            <div class="modal-header">
              <h3>${t('hintTitle')}</h3>
              <button type="button" class="btn btn-quiet btn-close-icon" title="${t('btnCloseLabel')}">${t('btnClose')}</button>
            </div>
            <p class="hint-empty">${t('noHints')}</p>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary btn-modal-close">${t('btnCloseLabel')}</button>
            </div>
          </div>
        </div>
      `;
    } else {
      const step = this.steps[this.currentStepIdx];
      this.container.innerHTML = `
        <div class="hint-modal-backdrop">
          <div class="modal-card hint-card">
            <div class="modal-header">
              <h3>${t('hintStepTitle', { current: this.currentStepIdx + 1, total: this.steps.length })}</h3>
              <button type="button" class="btn btn-quiet btn-close-icon" title="${t('btnCloseLabel')}">${t('btnClose')}</button>
            </div>
            <div class="hint-body">
              <div class="hint-badge">${step.rule || t('defaultRule')}</div>
              <p class="hint-explanation">${step.explanation}</p>
            </div>
            <div class="modal-footer hint-nav">
              <button type="button" class="btn btn-prev" ${this.currentStepIdx === 0 ? 'disabled' : ''}>${t('btnPrev')}</button>
              <button type="button" class="btn btn-quiet btn-modal-close">${t('btnCloseLabel')}</button>
              <button type="button" class="btn btn-primary btn-next" ${this.currentStepIdx === this.steps.length - 1 ? 'disabled' : ''}>${t('btnNext')}</button>
            </div>
          </div>
        </div>
      `;
    }

    // Attach Backdrop click listener
    const backdrop = this.container.querySelector('.hint-modal-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          sounds.playClick();
          this.hide();
        }
      });
    }

    // Attach Close buttons
    const closeBtns = this.container.querySelectorAll('.btn-modal-close, .btn-close-icon');
    closeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playClick();
        this.hide();
      });
    });

    // Attach Prev / Next buttons
    const prevBtn = this.container.querySelector('.btn-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentStepIdx > 0) {
          sounds.playClick();
          this.currentStepIdx--;
          this.render();
          this.notifyHighlight();
        }
      });
    }

    const nextBtn = this.container.querySelector('.btn-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentStepIdx < this.steps.length - 1) {
          sounds.playClick();
          this.currentStepIdx++;
          this.render();
          this.notifyHighlight();
        }
      });
    }
  }
}
