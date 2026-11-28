import { t, translateTitle, getLanguage } from './i18n.js';

export class PrintExporter {
  static printPuzzle(model, svgElement) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert(t('printPopupBlocked'));
      return;
    }

    const lang = getLanguage();
    const localizedTitle = translateTitle(model.title);
    const dateFormatted = new Date().toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'en-US');

    let svgHtml = '';
    if (svgElement) {
      const clone = svgElement.cloneNode(true);
      clone.setAttribute('width', '580');
      clone.setAttribute('height', '480');
      svgHtml = clone.outerHTML;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="${lang}">
        <head>
          <meta charset="UTF-8">
          <title>${t('printPageTitle', { title: localizedTitle })}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Zen+Maru+Gothic:wght@500;700&display=swap');

            * { box-sizing: border-box; margin: 0; padding: 0; }
            body {
              font-family: 'Zen Maru Gothic', 'Hiragino Maru Gothic ProN', 'Yu Gothic', 'Meiryo', sans-serif;
              background-color: #ffffff;
              color: #111827;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
            }

            .header {
              text-align: center;
              border-bottom: 3px solid #111827;
              padding-bottom: 16px;
              margin-bottom: 30px;
            }
            .header h1 {
              font-family: 'Klee One', 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif;
              font-size: 28px;
              color: #111827;
              margin-bottom: 6px;
            }
            .header .meta {
              font-size: 14px;
              color: #4b5563;
              font-weight: 600;
            }

            .diagram-container {
              display: flex;
              justify-content: center;
              align-items: center;
              margin: 30px 0;
            }

            /* Print-Optimized High-Contrast SVG Styles */
            .maze-svg {
              background: #ffffff;
            }
            .maze-rect {
              fill: #ffffff !important;
              stroke: #111827 !important;
              stroke-width: 3px !important;
            }
            .maze-rect.question-rect {
              fill: #fef3c7 !important;
              stroke: #d97706 !important;
              stroke-width: 3.5px !important;
              stroke-dasharray: 6 3 !important;
            }
            .area-label {
              font-family: 'Klee One', 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif !important;
              font-size: 22px !important;
              font-weight: 700 !important;
              fill: #111827 !important;
              dominant-baseline: central !important;
              text-anchor: middle !important;
            }
            .question-label {
              font-size: 32px !important;
              font-weight: 800 !important;
              fill: #d97706 !important;
            }
            .edge-bg {
              fill: #f3f4f6 !important;
              stroke: #111827 !important;
              stroke-width: 1.5px !important;
            }
            .edge-label {
              font-family: 'Zen Maru Gothic', 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif !important;
              font-size: 13px !important;
              font-weight: 700 !important;
              fill: #111827 !important;
              dominant-baseline: central !important;
              text-anchor: middle !important;
            }
            .area-label-compact {
              font-size: 16px !important;
            }
            .span-witness {
              stroke: #6b7280 !important;
              stroke-width: 1px !important;
              stroke-dasharray: 3 3 !important;
            }
            .span-line, .span-tick {
              stroke: #111827 !important;
              stroke-width: 1.6px !important;
            }
            .span-bg {
              fill: #ffffff !important;
              stroke: #111827 !important;
              stroke-width: 1.2px !important;
            }
            .span-label {
              font-family: 'Zen Maru Gothic', 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif !important;
              font-size: 12px !important;
              font-weight: 700 !important;
              fill: #111827 !important;
              dominant-baseline: central !important;
              text-anchor: middle !important;
            }
            .scale-note {
              font-size: 11px !important;
              fill: #6b7280 !important;
            }
            .note-label {
              display: none !important;
            }

            .answer-section {
              margin-top: 40px;
              border: 2px dashed #374151;
              border-radius: 12px;
              padding: 24px;
              text-align: center;
              background-color: #f9fafb;
            }
            .answer-title {
              font-size: 18px;
              font-weight: 700;
              color: #111827;
              margin-bottom: 8px;
            }
            .answer-line {
              font-family: 'Zen Maru Gothic', 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif;
              font-size: 24px;
              font-weight: 700;
              color: #111827;
            }

            .footer-info {
              margin-top: 40px;
              text-align: center;
              font-size: 12px;
              color: #9ca3af;
            }

            @media print {
              body { padding: 0; }
              .answer-section { background-color: #ffffff; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${localizedTitle}</h1>
            <div class="meta">${t('printMeta', { difficulty: model.difficulty })}</div>
          </div>

          <div class="diagram-container">
            ${svgHtml}
          </div>

          <div class="answer-section">
            <div class="answer-title">${t('printAnswerSection')}</div>
            <div class="answer-line">${t('printAnswerLine')}</div>
          </div>

          <div class="footer-info">
            ${t('printFooter', { date: dateFormatted })}
          </div>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 300);
  }
}
