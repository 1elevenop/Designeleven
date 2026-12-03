/* @ds-bundle: {"format":4,"namespace":"DR","components":[{"name":"SectionHeader"},{"name":"AnswerBox"},{"name":"EvidencePanel"},{"name":"CertaintyChip"},{"name":"ProcessFlow"},{"name":"SourceLine"},{"name":"DataTable"},{"name":"StatRow"},{"name":"Label"}]} */
(function () {
  var R = window.React, h = R.createElement;
  function cx() { return Array.prototype.slice.call(arguments).filter(Boolean).join(' '); }
  function lines(t) {
    if (typeof t !== 'string') return t;
    var parts = t.split('\n'), out = [];
    parts.forEach(function (p, i) { if (i) out.push(h('br', { key: 'b' + i })); out.push(p); });
    return out;
  }

  function Label(p) { return h('span', { className: cx('dr-label', p.className) }, p.children); }

  function SectionHeader(p) {
    return h('header', { className: cx('dr-section', p.className) },
      p.number != null ? h('span', { className: 'dr-section-num' }, p.number) : null,
      h('div', { className: 'dr-section-body' },
        h('h2', { className: 'dr-section-title' }, lines(p.title)),
        p.kicker ? h('span', { className: 'dr-section-kicker' }, p.kicker) : null));
  }

  function AnswerBox(p) {
    return h('section', { className: cx('dr-answer', p.className), 'aria-label': p.label || 'The answer' },
      h('span', { className: 'dr-answer-label' }, p.label || 'The answer'),
      h('p', { className: 'dr-answer-text', style: { margin: 0 } }, p.children));
  }

  function EvidencePanel(p) {
    return h('aside', { className: cx('dr-evidence', p.className) },
      h('span', { className: 'dr-evidence-title' }, p.title || 'Why this matters'),
      h('div', { className: 'dr-evidence-text' }, p.children),
      p.refText ? h('span', { className: 'dr-evidence-ref' }, '→ ' + p.refText) : null);
  }

  var LEVELS = { known: 'Known', inferred: 'Inferred', guessed: 'Guessed' };
  function CertaintyChip(p) {
    var lv = LEVELS[p.level] ? p.level : 'known';
    return h('span', { className: cx('dr-chip', 'dr-chip-' + lv, p.className) },
      h('span', { className: 'dr-chip-mark', 'aria-hidden': 'true' }),
      p.children != null ? p.children : LEVELS[lv]);
  }

  function Arrow() {
    return h('span', { className: 'dr-flow-arrow', 'aria-hidden': 'true' },
      h('svg', { width: 16, height: 10, viewBox: '0 0 16 10' },
        h('path', { d: 'M0 5h14M10 1l4 4-4 4', fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 })));
  }
  function ProcessFlow(p) {
    var steps = p.steps || [], out = [], endIdx = p.highlightLast === false ? -1 : steps.length - 1;
    steps.forEach(function (s, i) {
      if (i) out.push(h(Arrow, { key: 'a' + i }));
      var n = i + 1 < 10 ? '0' + (i + 1) : String(i + 1);
      out.push(h('div', { key: 's' + i, className: cx('dr-flow-step', i === endIdx && 'is-end') },
        h('span', { className: 'dr-flow-n' }, n),
        h('span', { className: 'dr-flow-name' }, s)));
    });
    return h('div', { className: cx('dr-flow', p.className) }, out);
  }

  function SourceLine(p) {
    return h('div', { className: cx('dr-source', p.className) },
      h('span', { className: 'dr-source-n' }, '[' + (p.n != null ? p.n : 1) + ']'),
      h('span', null, p.children));
  }

  function DataTable(p) {
    var cols = p.columns || [], rows = p.rows || [], num = p.numericColumns || [];
    return h('table', { className: cx('dr-table', p.striped !== false && 'is-striped', p.className) },
      p.caption ? h('caption', { className: 'dr-label', style: { textAlign: 'left', paddingBottom: 8 } }, p.caption) : null,
      h('thead', null, h('tr', null, cols.map(function (c, i) { return h('th', { key: i, scope: 'col' }, c); }))),
      h('tbody', null, rows.map(function (r, ri) {
        return h('tr', { key: ri }, r.map(function (c, ci) {
          return h('td', { key: ci, className: num.indexOf(ci) >= 0 ? 'is-num' : undefined }, c);
        }));
      })));
  }

  function StatRow(p) {
    return h('div', { className: cx('dr-stats', p.className) }, (p.stats || []).map(function (s, i) {
      return h('div', { key: i, className: cx('dr-stat', s.accent && 'is-accent') },
        h('span', { className: 'dr-stat-value' }, s.value),
        h('span', { className: 'dr-label' }, s.label));
    }));
  }

  window.DR = Object.assign(window.DR || {}, {
    SectionHeader: SectionHeader, AnswerBox: AnswerBox, EvidencePanel: EvidencePanel,
    CertaintyChip: CertaintyChip, ProcessFlow: ProcessFlow, SourceLine: SourceLine,
    DataTable: DataTable, StatRow: StatRow, Label: Label
  });
})();
