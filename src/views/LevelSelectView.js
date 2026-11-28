import { PRESET_PUZZLES } from '../engine/PresetPuzzles.js';
import { MONTHLY_PACK_MONTH, MONTHLY_PUZZLES } from '../engine/MonthlyPuzzles.js';
import { AccountBox } from '../components/AccountBox.js';
import { openKisekae } from '../components/KisekaeModal.js';
import { account, getProgress } from '../cloud/store.js';
import { Storage } from '../utils/Storage.js';
import { sounds } from '../utils/SoundManager.js';
import { monkeySvg } from '../utils/monkey.js';
import { REWARDS, currentOutfit, earnedRewards } from '../utils/rewards.js';
import { t, translateTitle, toggleLanguage, formatMonthLabel } from '../utils/i18n.js';

const FILTERS = [
  { id: 'All', key: 'filterAll' },
  { id: 'Easy', key: 'filterEasy' },
  { id: 'Medium', key: 'filterMedium' },
  { id: 'Hard', key: 'filterHard' },
  { id: 'Expert', key: 'filterExpert' },
  { id: 'Grandmaster', key: 'filterGrandmaster' }
];

function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function getFilterFromSearch(search = typeof window !== 'undefined' ? window.location.search : '') {
  const params = new URLSearchParams(search);
  const rawGrade = params.get('grade');
  if (rawGrade === null || rawGrade.trim() === '') return 'All';
  const grade = Number(rawGrade);
  if (!Number.isInteger(grade) || grade < 1) return 'All';
  if (grade <= 2) return 'Easy';
  if (grade === 3) return 'Medium';
  if (grade === 4) return 'Hard';
  if (grade === 5) return 'Expert';
  return 'Grandmaster';
}

export class LevelSelectView {
  constructor(containerEl, { initialFilter, onFilterChange, onSelectLevel, onQuickPlay, onOpenEditor } = {}) {
    this.container = containerEl;
    this.onFilterChange = onFilterChange;
    this.onSelectLevel = onSelectLevel;
    this.onQuickPlay = onQuickPlay;
    this.onOpenEditor = onOpenEditor;
    this.activeFilter = initialFilter || getFilterFromSearch();
    this.accountBox = new AccountBox();
  }

  renderRecord(pData) {
    if (account.loading) return t('loadingRecords');
    if (!pData.completed) return t('notCleared');

    const stars = pData.stars || 0;
    const starsHtml = [1, 2, 3].map(n => `<span class="star ${stars >= n ? 'gold' : ''}">★</span>`).join('');
    const time = pData.bestTime > 0 ? `<span class="tile-time">${t('bestTime', { time: formatTime(pData.bestTime) })}</span>` : '';
    return `<span class="level-stars" aria-label="${stars} / 3">${starsHtml}</span>${time}`;
  }

  render() {
    const progress = getProgress();
    const customLevels = Storage.getCustomLevels();

    const filteredPresets = this.activeFilter === 'All' 
      ? PRESET_PUZZLES 
      : PRESET_PUZZLES.filter(p => p.difficulty === this.activeFilter);
    const filteredMonthly = this.activeFilter === 'All'
      ? MONTHLY_PUZZLES
      : MONTHLY_PUZZLES.filter(p => p.difficulty === this.activeFilter);
    const clearedCount = PRESET_PUZZLES.filter(p => (progress[p.id] || {}).completed).length;
    const monthlyClearedCount = MONTHLY_PUZZLES.filter(p => (progress[p.id] || {}).completed).length;
    const monthLabel = formatMonthLabel(MONTHLY_PACK_MONTH);
    const earned = earnedRewards(progress);
    const kisekaeLabel = t('kisekaeOpenLabel', { total: REWARDS.length, earned: earned.size });

    let html = `
      <main class="level-select-view home">
        <div class="home-side">
          <header class="hero">
            <div class="crest" aria-hidden="true">
              <span class="crest-cell">3</span>
              <span class="crest-cell">4</span>
              <span class="crest-cell">12</span>
              <span class="crest-cell crest-mark">?</span>
            </div>
            <div class="hero-text">
              <h1 class="brand">${t('title')}</h1>
              <p class="lead">${t('subtitle')}</p>
            </div>
            <button type="button" class="monkey monkey-btn btn-kisekae" aria-label="${kisekaeLabel}">${monkeySvg(t('monkeyLabel'), { items: currentOutfit(earned) })}</button>
          </header>

          <div class="mode filter-nav" role="group" aria-label="${t('filterLabel')}">
            ${FILTERS.map(f => `
              <button type="button" class="mode-option filter-tab" data-diff="${f.id}" aria-pressed="${this.activeFilter === f.id}">
                <span class="mode-label">${t(f.key)}</span>
              </button>
            `).join('')}
          </div>

          <button type="button" class="kisekae-open btn-kisekae" aria-label="${kisekaeLabel}">
            <span class="kisekae-open-label">${t('kisekaeTitle')}</span>
            <b class="kisekae-open-count">${account.loading ? '…' : `${earned.size} / ${REWARDS.length}`}</b>
            <span class="kisekae-meter" aria-hidden="true"><span style="width: ${(earned.size / REWARDS.length) * 100}%"></span></span>
          </button>

          <nav class="home-actions">
            <button type="button" class="btn btn-primary btn-random">${t('btnRandom')}</button>
            <button type="button" class="btn btn-editor">${t('btnEditor')}</button>
            <button type="button" class="btn btn-quiet btn-lang-toggle" title="${t('btnLangTitle')}">${t('langToggle')}</button>
          </nav>

          <div class="account-slot"></div>
        </div>

        <div class="home-main">
          ${filteredMonthly.length > 0 ? `
          <section class="monthly-levels-section" aria-labelledby="monthly-levels-title">
            <div class="monthly-heading">
              <h2 id="monthly-levels-title">${t('monthlyLevelsTitle', { month: monthLabel })}</h2>
              <span class="monthly-pill">${t('monthlyBadge')}</span>
            </div>
            <p class="section-note">${account.loading ? t('loadingRecords') : t('clearedCount', { done: monthlyClearedCount, total: MONTHLY_PUZZLES.length })}</p>
            <div class="tiles levels-grid">
              ${filteredMonthly.map(level => {
                const pData = progress[level.id] || {};
                return `
                  <button type="button" class="tile level-card monthly-card diff-${level.difficulty.toLowerCase()} ${pData.completed ? 'completed' : ''}" data-id="${level.id}">
                    <span class="tile-badge-row">
                      <span class="tile-badge">${level.difficulty}</span>
                      <span class="tile-monthly-tag">${monthLabel}</span>
                    </span>
                    <span class="tile-title level-title">${translateTitle(level.title)}</span>
                    <span class="tile-record">${this.renderRecord(pData)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>
          ` : ''}

          <section aria-labelledby="preset-levels-title">
            <h2 id="preset-levels-title">${t('presetLevelsTitle')}</h2>
            <p class="section-note">${account.loading ? t('loadingRecords') : t('clearedCount', { done: clearedCount, total: PRESET_PUZZLES.length })}</p>
            <div class="tiles levels-grid">
    `;

    filteredPresets.forEach(level => {
      const pData = progress[level.id] || {};

      html += `
        <button type="button" class="tile level-card diff-${level.difficulty.toLowerCase()} ${pData.completed ? 'completed' : ''}" data-id="${level.id}">
          <span class="tile-badge">${level.difficulty}</span>
          <span class="tile-title level-title">${translateTitle(level.title)}</span>
          <span class="tile-record">${this.renderRecord(pData)}</span>
        </button>
      `;
    });

    html += `</div></section>`;

    if (customLevels.length > 0 && this.activeFilter === 'All') {
      html += `
        <section class="custom-levels-section" aria-labelledby="custom-levels-title">
          <h2 id="custom-levels-title">${t('customLevelsTitle')} (${customLevels.length})</h2>
          <div class="tiles levels-grid">
      `;

      customLevels.forEach(level => {
        html += `
          <button type="button" class="tile level-card diff-custom custom-card" data-id="${level.id}">
            <span class="tile-badge">Custom</span>
            <span class="tile-title level-title">${translateTitle(level.title)}</span>
          </button>
        `;
      });

      html += `</div></section>`;
    }

    html += `</div></main>`;

    this.container.innerHTML = html;

    this.accountBox.mount(this.container.querySelector('.account-slot'));

    // Attach Language Toggle listener
    const langBtn = this.container.querySelector('.btn-lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        sounds.playClick();
        toggleLanguage();
        this.render();
      });
    }

    // Dress-up: the monkey itself and the button under the filter
    this.container.querySelectorAll('.btn-kisekae').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playClick();
        openKisekae();
      });
    });

    // Attach Filter Tab listeners
    this.container.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        sounds.playClick();
        this.activeFilter = tab.getAttribute('data-diff');
        if (this.onFilterChange) this.onFilterChange(this.activeFilter);
        this.render();
      });
    });

    // Attach Level Card listeners
    this.container.querySelectorAll('.level-card').forEach(card => {
      card.addEventListener('click', () => {
        sounds.playClick();
        const id = card.getAttribute('data-id');
        if (this.onSelectLevel) this.onSelectLevel(id);
      });
    });

    // Quick Play Random button
    const randomBtn = this.container.querySelector('.btn-random');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        sounds.playClick();
        if (this.onQuickPlay) this.onQuickPlay(this.activeFilter === 'All' ? 'Medium' : this.activeFilter);
      });
    }

    // Editor button
    const editorBtn = this.container.querySelector('.btn-editor');
    if (editorBtn) {
      editorBtn.addEventListener('click', () => {
        sounds.playClick();
        if (this.onOpenEditor) this.onOpenEditor();
      });
    }
  }
}
