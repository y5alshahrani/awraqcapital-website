/* Awraq Capital — Family Wealth Architecture: page behaviour.
   Depends on calc.js (FWCalc), data.js (FWData) and charts.js (FWCharts).
   Privacy: nothing typed into this page is stored, logged or transmitted. The only item kept
   on the device is the language choice (localStorage "awraq-lang", shared with the other pages). */
(function () {
  'use strict';
  var D = document, W = window, C = W.FWCalc, DATA = W.FWData, CH = W.FWCharts;
  if (!C || !DATA || !CH) return;
  var S = DATA.S, root = D.documentElement, lang = /^ar/i.test(root.lang || '') ? 'ar' : 'en', shown = 'en';
  var RM = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var EMAIL = 'contact@awraqcapital.com';

  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function L(p) { return p ? (lang === 'ar' ? p[1] : p[0]) : ''; }
  function t(k, v) { var p = S[k], s = p ? L(p) : k; if (!p) (W.__fwMissing = W.__fwMissing || {})[k] = 1; if (v) for (var a in v) s = s.split('{' + a + '}').join(v[a]); return s; }
  var esc = CH.esc;
  function M(v, cur) { return C.money(v, lang, cur); }
  function isAr() { return lang === 'ar'; }
  function desktop() { return W.innerWidth > 900; }
  function badge(st, text) { return '<span class="badge st-' + st + '"><i aria-hidden="true"></i>' + text + '</span>'; }
  function def(term, label) { return '<span class="def" tabindex="0" data-tip="' + esc(t('def_' + term)) + '">' + (label || t('term_' + term)) + '</span>'; }
  function tween(el, to, fmt) {
    if (!el) return; var from = el._v; el._v = to;
    if (to === null || !isFinite(to) || RM || from === undefined || from === null || !isFinite(from) || from === to) { el._id = (el._id || 0) + 1; el.textContent = fmt(to); return; }
    var t0 = performance.now(), id = (el._id = (el._id || 0) + 1);
    (function step(now) { if (el._id !== id) return; var p = Math.min(1, (now - t0) / 380); p = 1 - Math.pow(1 - p, 3); el.textContent = fmt(from + (to - from) * p); if (p < 1) requestAnimationFrame(step); })(t0);
  }
  function kpis(host, items) {
    host = typeof host === 'string' ? $(host) : host; if (!host) return;
    var sig = lang + '|' + items.map(function (i) { return i.k; }).join('|');
    if (host._sig !== sig) { host._sig = sig; host.innerHTML = items.map(function (i) { return '<div class="kpi"><span class="k">' + i.k + '</span><b class="v"></b><em class="n"></em></div>'; }).join(''); }
    items.forEach(function (i, n) { var box = host.children[n]; box.className = 'kpi' + (i.st ? ' st-' + i.st : '') + (i.big ? ' big' : ''); tween($('.v', box), i.v, i.f); $('.n', box).innerHTML = i.n || ''; });
  }
  function tableAlt(caption, head, rows) {
    return '<details class="astable"><summary>' + t('asTable') + '</summary><div class="tw"><table><caption>' + caption + '</caption><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>'
      + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>';
  }
  /* mirrored drawing for diagrams, so that flows read in the direction of the language */
  function mir(w) {
    var r = isAr();
    return {
      x: function (x) { return r ? w - x : x; },
      rect: function (x, y, ww, h, a) { return '<rect x="' + (r ? w - x - ww : x) + '" y="' + y + '" width="' + ww + '" height="' + h + '" ' + (a || '') + '/>'; },
      pts: function (a) { return a.map(function (p) { return (r ? w - p[0] : p[0]) + ',' + p[1]; }).join(' '); },
      path: function (a) { var out = '', k = 0; a.forEach(function (v) { if (typeof v === 'string') { out += v; k = 0; } else { out += (k % 2 === 0 ? (r ? w - v : v) : v) + ' '; k++; } }); return out; },
      text: function (x, y, s, a) { return '<text x="' + (r ? w - x : x) + '" y="' + y + '" text-anchor="middle" ' + (a || '') + '>' + s + '</text>'; }
    };
  }

  /* ================= fields ================= */
  var FIELDS = {
    op: [
      { id: 'opex', k: 'f_opex', u: 'm', min: 0, max: 50, step: .1, def: 2 },
      { id: 'cash', k: 'f_cash', u: 'm', min: 0, max: 300, step: .5, def: 9 },
      { id: 'rev', k: 'f_rev', u: 'pct', min: -30, max: 50, step: .1, def: 9.2 },
      { id: 'ebitda', k: 'f_ebitda', u: 'pct', min: -30, max: 50, step: .1, def: 11.4 },
      { id: 'debt', k: 'f_debt', u: 'm', min: 0, max: 300, step: .5, def: 0 },
      { id: 'rec', k: 'f_rec', u: 'days', min: 0, max: 365, step: 1, def: 75 },
      { id: 'pay', k: 'f_pay', u: 'days', min: 0, max: 365, step: 1, def: 75 }
    ],
    ind: [
      { id: 'ess', k: 'f_ess', u: 'm', min: 0, max: 100, step: .1, def: 8 },
      { id: 'disc', k: 'f_disc', u: 'm', min: 0, max: 50, step: .1, def: 1 },
      { id: 'sup', k: 'f_sup', u: 'm', min: 0, max: 50, step: .1, def: .5 },
      { id: 'ch', k: 'f_ch', u: 'm', min: 0, max: 50, step: .1, def: .5 },
      { id: 'assets', k: 'f_assets', u: 'm', min: 0, max: 2000, step: 5, def: 150 },
      { id: 'yield', k: 'f_yield', u: 'pct', min: 0, max: 15, step: .1, def: 5, h: 'f_yield_h' },
      { id: 'target', k: 'f_target', u: 'x', min: 1, max: 2, step: .05, def: 1.25 },
      { id: 'growth', k: 'f_growth', u: 'pct', min: 0, max: 15, step: .1, def: 3 },
      { id: 'actual', k: 'f_actual', u: 'm', min: 0, max: 500, step: .1, def: null, opt: true, noSlider: true, h: 'f_actual_h' }
    ],
    gen: [
      { id: 'c1', k: 'g_c1', u: 'm', min: 0, max: 50, step: .1, def: 3 },
      { id: 'c2', k: 'g_c2', u: 'm', min: 0, max: 50, step: .1, def: 2.5 },
      { id: 'c3', k: 'g_c3', u: 'm', min: 0, max: 50, step: .1, def: 2.5 },
      { id: 'c4', k: 'g_c4', u: 'm', min: 0, max: 50, step: .1, def: 1 },
      { id: 'c5', k: 'g_c5', u: 'm', min: 0, max: 50, step: .1, def: .5 },
      { id: 'c6', k: 'g_c6', u: 'm', min: 0, max: 50, step: .1, def: .5 },
      { id: 'c7', k: 'g_c7', u: 'm', min: 0, max: 50, step: .1, def: 2, h: 'g_c7_h' },
      { id: 'yield', k: 'f_yield', u: 'pct', min: 0, max: 15, step: .1, def: 5 },
      { id: 'target', k: 'f_target', u: 'x', min: 1, max: 2, step: .05, def: 1.25 },
      { id: 'add', k: 'g_add', u: 'm', min: 0, max: 20, step: .1, def: 1 }
    ],
    lev: [
      { id: 'value', k: 'l_value', u: 'm', min: 0, max: 2000, step: 5, def: 100 },
      { id: 'ltv', k: 'l_ltv', u: 'pct', min: 0, max: 90, step: 1, def: 50 },
      { id: 'noi', k: 'l_noi', u: 'pct', min: 0, max: 20, step: .1, def: 8 },
      { id: 'rate', k: 'l_rate', u: 'pct', min: 0, max: 15, step: .1, def: 6.5 },
      { id: 'years', k: 'l_years', u: 'yrs', min: 1, max: 30, step: 1, def: 15 },
      { id: 'vs', k: 'l_vs', u: 'pct', min: 0, max: 60, step: 1, def: 0 },
      { id: 'is', k: 'l_is', u: 'pct', min: 0, max: 60, step: 1, def: 0 }
    ],
    sim: [
      { id: 'nw', k: 's_nw', u: 'm', min: 0, max: 20000, step: 10, def: 500 },
      { id: 'cap', k: 's_cap', u: 'm', min: 0, max: 20000, step: 5, def: 150 },
      { id: 'add', k: 's_add', u: 'm', min: 0, max: 500, step: .5, def: 5 },
      { id: 'dist', k: 's_dist', u: 'm', min: 0, max: 500, step: .5, def: 3, h: 's_dist_h' },
      { id: 'exp', k: 's_exp', u: 'm', min: 0, max: 500, step: .5, def: 10 },
      { id: 'expg', k: 'f_growth', u: 'pct', min: 0, max: 15, step: .1, def: 3 }
    ],
    simAdv: [
      { id: 'r1', k: 's_r1', u: 'pct', min: -10, max: 30, step: .1, def: 5, store: 'sim' },
      { id: 'r2', k: 's_r2', u: 'pct', min: -10, max: 30, step: .1, def: 8, store: 'sim' },
      { id: 'r3', k: 's_r3', u: 'pct', min: -10, max: 30, step: .1, def: 12, store: 'sim' },
      { id: 'other', k: 's_other', u: 'pct', min: -10, max: 30, step: .1, def: 4, store: 'sim', h: 's_other_h' },
      { id: 'infl', k: 's_infl', u: 'pct', min: 0, max: 20, step: .1, def: 2.5, store: 'sim' }
    ]
  };
  var STORE = { op: 'op', ind: 'ind', gen: 'gen', lev: 'lev', sim: 'sim', simAdv: 'sim' };
  var state = { op: {}, ind: {}, gen: {}, lev: {}, sim: {} }, recalc = {}, extra = { levType: 'amort', simYears: 20, indYears: 10 };
  function fieldDef(g, id) { for (var i = 0; i < FIELDS[g].length; i++) if (FIELDS[g][i].id === id) return FIELDS[g][i]; }
  function val(store, id) {                     /* value in base units (SAR, %, x, days) */
    var groups = Object.keys(FIELDS).filter(function (g) { return STORE[g] === store; }), f;
    for (var i = 0; i < groups.length && !f; i++) f = fieldDef(groups[i], id);
    var v = state[store][id]; if (v === null || v === undefined) return null;
    return f && f.u === 'm' ? v * 1e6 : v;
  }
  function buildFields(g) {
    var host = $('[data-fields="' + g + '"]'); if (!host) return;
    var st = state[STORE[g]];
    host.innerHTML = FIELDS[g].map(function (f) {
      if (!(f.id in st)) st[f.id] = f.def;
      var id = 'f-' + g + '-' + f.id, v = st[f.id];
      return '<div class="fld" data-f="' + f.id + '"><label for="' + id + '"><span>' + t(f.k) + '</span><em>' + t('u_' + f.u) + '</em></label><div class="fld-row">'
        + (f.noSlider ? '' : '<input type="range" tabindex="-1" aria-hidden="true" min="' + f.min + '" max="' + f.max + '" step="' + f.step + '" value="' + (v === null ? f.min : v) + '">')
        + '<input id="' + id + '" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="' + (v === null ? '' : v) + '"' + (f.opt ? ' placeholder="' + esc(t('optional')) + '"' : '') + (f.h ? ' aria-describedby="' + id + '-h"' : '') + '></div>'
        + (f.h ? '<p class="fld-h" id="' + id + '-h">' + t(f.h) + '</p>' : '') + '<p class="fld-e" role="alert"></p></div>';
    }).join('');
    if (host._wired) return; host._wired = true;
    function take(inp, final) {
      var box = inp.closest('.fld'), f = fieldDef(g, box.getAttribute('data-f')), store = STORE[g], raw = inp.value, isRange = inp.type === 'range';
      var txt = $('input[type=text]', box), rng = $('input[type=range]', box), e = $('.fld-e', box), v;
      if (!isRange && raw.trim() === '') { v = f.opt ? null : 0; e.textContent = ''; box.classList.remove('bad'); }
      else {
        v = C.num(raw, NaN);
        if (isNaN(v)) { box.classList.add('bad'); e.textContent = t('errNumber'); v = f.opt ? null : Math.max(0, f.min); txt.setAttribute('aria-invalid', 'true'); }
        else {
          var c = C.clamp(v, f.min, f.max); box.classList.remove('bad'); txt.removeAttribute('aria-invalid');
          e.textContent = c !== v ? t('errRange', { a: f.min, b: f.max }) : ''; v = Math.round(c * 1000) / 1000;
        }
      }
      state[store][f.id] = v;
      if (isRange) txt.value = v; else if (rng && v !== null) rng.value = v;
      if (final && !isRange && !box.classList.contains('bad')) { txt.value = v === null ? '' : v; e.textContent = ''; }
      if (recalc[store]) recalc[store]();
    }
    host.addEventListener('input', function (e) { if (e.target.tagName === 'INPUT') take(e.target, false); });
    host.addEventListener('change', function (e) { if (e.target.tagName === 'INPUT') take(e.target, true); });
    host.addEventListener('keydown', function (e) {
      if (e.target.type !== 'text' || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      var f = fieldDef(g, e.target.closest('.fld').getAttribute('data-f')), v = C.num(e.target.value, f.def === null ? 0 : f.def);
      e.preventDefault(); e.target.value = Math.round(C.clamp(v + (e.key === 'ArrowUp' ? 1 : -1) * f.step, f.min, f.max) * 1000) / 1000; take(e.target, false);
    });
  }
  function resetStore(store) {
    Object.keys(FIELDS).forEach(function (g) { if (STORE[g] === store) { FIELDS[g].forEach(function (f) { state[store][f.id] = f.def; }); buildFields(g); } });
    if (store === 'lev') { extra.levType = 'amort'; syncSeg('#levType', 't', 'amort'); }
    if (store === 'sim') { extra.simYears = 20; syncSeg('#simYears', 'y', 20); }
    if (recalc[store]) recalc[store]();
  }
  function syncSeg(sel, attr, v) { $$(sel + ' button').forEach(function (b) { var on = String(b.getAttribute('data-' + attr)) === String(v); b.setAttribute(b.hasAttribute('aria-selected') ? 'aria-selected' : 'aria-pressed', on); }); }

  /* ================= 02 two families ================= */
  var cmpTimer = [], cmpTouched = false;
  function renderCmp() {
    var g = $('#cmpGrid'), sc = 650e6, si = 12.5e6;
    function bar(lbl, v, scale, cls) { return '<div class="hb ' + cls + '"><span class="l">' + lbl + '</span><span class="tr"><i style="--w:' + (v / scale * 100).toFixed(1) + '%"></i></span><b class="num">' + M(v) + '</b></div>'; }
    g.innerHTML = DATA.families.map(function (f) {
      var nw = f.assets - f.liab, cov = C.div(f.income, f.exp), gap = f.income - f.exp;
      return '<article class="fam"><header><span class="fid">' + L(f.name) + '</span><h3>' + L(f.tag) + '</h3></header>'
        + '<div class="grp g1"><h4>' + t('cmpG1') + '</h4>' + bar(t('assets'), f.assets, sc, 'a') + bar(t('liab'), f.liab, sc, 'l') + bar(t('netWorth'), nw, sc, 'n') + '</div>'
        + '<div class="grp g2"><h4>' + t('cmpG2') + '</h4><div class="duo"><div><span class="k">' + t('debtToAssets') + '</span><b class="num">' + C.pct(f.liab / f.assets * 100, 0) + '</b></div><div><span class="k">' + t('incomeOnNw') + '</span><b class="num">' + C.pct(f.income / nw * 100, 1) + '</b></div></div></div>'
        + '<div class="grp g3"><h4>' + t('cmpG3') + '</h4>' + bar(t('passiveIncome'), f.income, si, 'i') + bar(t('familyExp'), f.exp, si, 'e')
        + '<div class="verdict"><div><span class="k">' + t('coverage') + '</span><b class="num big">' + C.pct(cov * 100, 0) + '</b></div>' + badge(gap < 0 ? 'risk' : 'ok', (gap < 0 ? t('shortfallOf') : t('surplusOf')) + ' ' + M(Math.abs(gap))) + '</div></div></article>';
    }).join('');
  }
  function cmpView(v) { $('#cmp').setAttribute('data-view', v); syncSeg('#cmpSeg', 'v', v); }
  function initCmp() {
    renderCmp();
    $('#cmpSeg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cmpTouched = true; cmpTimer.forEach(clearTimeout); cmpView(b.getAttribute('data-v')); });
    if (RM || !('IntersectionObserver' in W)) { cmpView(3); return; }
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect();
      cmpTimer = [setTimeout(function () { if (!cmpTouched) cmpView(2); }, 1700), setTimeout(function () { if (!cmpTouched) cmpView(3); }, 3400)];
    }, { threshold: .45 });
    io.observe($('#cmpGrid'));
  }

  /* ================= 03 the three pillars ================= */
  var archStep = 0, archSel = -1;
  function renderArch() {
    var m = mir(600), P = DATA.pillars, s = '<svg viewBox="0 0 600 480" focusable="false"><defs>'
      + '<linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D29A7C"/><stop offset="1" stop-color="#6E4528"/></linearGradient>'
      + '<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#D29A7C"/></marker></defs>';
    /* flows */
    s += '<g class="flow f1"><path d="' + m.path(['M', 110, 150, 'C', 150, 80, 250, 96, 292, 176]) + '" marker-end="url(#ah)"/>' + m.text(196, 84, t('flow1'), 'class="fl"') + '</g>';
    s += '<g class="flow f2"><path d="' + m.path(['M', 312, 176, 'C', 350, 60, 440, 40, 482, 92]) + '" marker-end="url(#ah)"/>' + m.text(392, 40, t('flow2'), 'class="fl"') + '</g>';
    s += '<g class="flow f3"><path d="' + m.path(['M', 490, 416, 'C', 470, 462, 330, 462, 304, 418]) + '" marker-end="url(#ah)"/>' + m.text(397, 470, t('flow3'), 'class="fl"') + '</g>';
    /* plinth */
    s += m.rect(30, 340, 540, 4, 'class="plinth"') + m.rect(20, 344, 560, 18, 'class="plinth2"');
    /* pillar I: banded column */
    var a = '<g class="pil p1" data-p="0" tabindex="0" role="button" aria-label="' + esc(L(P[0].name)) + '">' + m.rect(54, 150, 112, 12, 'class="cap"') + m.rect(64, 162, 92, 178, 'class="body"');
    [197, 232, 267, 302].forEach(function (y) { a += '<line class="band" x1="' + m.x(64) + '" x2="' + m.x(156) + '" y1="' + y + '" y2="' + y + '"/>'; });
    a += m.text(110, 386, 'I', 'class="rn"') + m.text(110, 405, t('pillar1'), 'class="pn"') + '</g>';
    /* pillar II: the fortress */
    var b = '<g class="pil p2" data-p="1" tabindex="0" role="button" aria-label="' + esc(L(P[1].name)) + '">' + m.rect(206, 176, 188, 14, 'class="cap"') + m.rect(216, 190, 168, 150, 'class="body"')
      + '<path class="door" d="M276 340V282a24 24 0 0 1 48 0V340z" transform="' + (isAr() ? 'translate(600 0) scale(-1 1)' : '') + '"/>';
    [228, 266].forEach(function (y) { b += '<line class="band" x1="' + m.x(216) + '" x2="' + m.x(384) + '" y1="' + y + '" y2="' + y + '"/>'; });
    b += m.text(300, 386, 'II', 'class="rn"') + m.text(300, 405, t('pillar2'), 'class="pn"') + '</g>';
    /* pillar III: three rising towers */
    var c = '<g class="pil p3" data-p="2" tabindex="0" role="button" aria-label="' + esc(L(P[2].name)) + '">' + m.rect(440, 220, 28, 120, 'class="body"') + m.rect(476, 160, 28, 180, 'class="body"') + m.rect(512, 92, 28, 248, 'class="body"')
      + m.text(490, 386, 'III', 'class="rn"') + m.text(490, 405, t('pillar3'), 'class="pn"') + '</g>';
    $('#archFig').innerHTML = s + a + b + c + '</svg>';
    setArch(archStep, true);
    if (archSel >= 0) pillDetail(archSel);
  }
  function setArch(i, quiet) {
    archStep = i; $('#archFig').setAttribute('data-step', i);
    $$('#archSteps .step').forEach(function (e) { e.classList.toggle('on', +e.getAttribute('data-step') === i); });
    if (!quiet && i >= 1 && i <= 3 && desktop()) pillDetail(i - 1);
  }
  function pillDetail(i) {
    archSel = i; var p = DATA.pillars[i], host = $('#pillDetail');
    $$('#archFig .pil').forEach(function (g) { g.classList.toggle('sel', +g.getAttribute('data-p') === i); g.setAttribute('aria-pressed', +g.getAttribute('data-p') === i); });
    host.innerHTML = '<div class="pd"><div class="pd-h"><span>' + p.no + ' · ' + L(p.verb) + '</span><b>' + L(p.name) + '</b></div><p>' + L(p.purpose) + '</p><div class="pd-2"><div><h4>' + t('rules') + '</h4><ul>'
      + p.rules.map(function (r) { return '<li>' + L(r) + '</li>'; }).join('') + '</ul></div><div><h4>' + t('indicators') + '</h4><ul>' + p.kpis.map(function (r) { return '<li>' + L(r) + '</li>'; }).join('') + '</ul></div></div></div>';
  }
  function initArch() {
    renderArch();
    var fig = $('#archFig');
    fig.addEventListener('click', function (e) { var g = e.target.closest('.pil'); if (g) pillDetail(+g.getAttribute('data-p')); });
    fig.addEventListener('keydown', function (e) { var g = e.target.closest('.pil'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pillDetail(+g.getAttribute('data-p')); } });
    if (!('IntersectionObserver' in W)) { fig.classList.add('built'); return; }
    new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { fig.classList.add('built'); o.disconnect(); } }, { threshold: .3 }).observe(fig);
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting && desktop()) setArch(+x.target.getAttribute('data-step')); }); }, { rootMargin: '-45% 0px -45% 0px' });
    $$('#archSteps .step').forEach(function (e) { io.observe(e); });
  }

  /* ================= 04 income engine ================= */
  recalc.op = function () {
    var h = C.operatingHealth({ opex: val('op', 'opex'), cash: val('op', 'cash'), revenueGrowth: val('op', 'rev'), ebitdaGrowth: val('op', 'ebitda'), debt: val('op', 'debt'), receivableDays: val('op', 'rec'), payableDays: val('op', 'pay') });
    var mo = h.months === null ? '–' : h.months.toFixed(1) + ' ' + t('months');
    function row(k, v, st, txt) { return '<div class="ind"><span class="k">' + k + '</span><b class="num">' + v + '</b>' + badge(st, txt) + '</div>'; }
    function pts(g) { return (g >= 0 ? '+' : '−') + Math.abs(g).toFixed(1) + ' ' + t('pts'); }
    var stTxt = { ok: t('onTarget'), watch: t('attention'), risk: t('atRisk'), info: t('noteSt'), na: t('na') };
    var gap = h.fundingGapDays;
    $('#opRes').innerHTML =
      row(t('o_reserve'), mo, h.reserveStatus === 'na' ? 'info' : h.reserveStatus, h.reserveStatus === 'na' ? t('o_noOpex') : h.reserveStatus === 'ok' ? t('o_resOk') : h.reserveStatus === 'info' ? t('o_resHigh', { v: M(h.reserveExcess) }) : t('o_resLow', { v: M(h.reserveShortfall) }))
      + row(t('o_rev'), pts(h.revenueGap), h.revenueStatus, h.revenueStatus === 'ok' ? t('o_gOk') : h.revenueStatus === 'watch' ? t('o_gLow') : t('o_gNeg'))
      + row(t('o_ebitda'), pts(h.ebitdaGap), h.ebitdaStatus, h.ebitdaStatus === 'ok' ? t('o_gOk') : h.ebitdaStatus === 'watch' ? t('o_gLow') : t('o_gNeg'))
      + row(t('o_debt'), M(h.debt), h.debtStatus, h.debtStatus === 'ok' ? t('o_debt0') : h.debtStatus === 'watch' ? t('o_debtCash') : t('o_debtOver', { v: M(h.netDebt) }))
      + row(t('o_rec'), val('op', 'rec') + ' ' + t('days'), h.receivableStatus, h.receivableStatus === 'ok' ? t('o_inRange') : t('o_recLong'))
      + row(t('o_pay'), val('op', 'pay') + ' ' + t('days'), h.payableStatus, h.payableStatus === 'ok' ? t('o_inRange') : h.payableStatus === 'info' ? t('o_payEarly') : t('o_payLate'))
      + row(t('o_gap'), Math.abs(gap) + ' ' + t('days'), gap > 60 ? 'watch' : 'info', gap > 0 ? t('o_gapPos') : gap < 0 ? t('o_gapNeg') : t('o_gapZero'));
    void stTxt;
    /* flow: the reserve is funded before anything is distributed */
    var m = mir(640), fill = h.reserveFill, funded = fill >= 1;
    var s = '<svg viewBox="0 0 640 150" focusable="false" class="' + (funded ? 'funded' : 'waiting') + '"><defs><marker id="oh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#A8704A"/></marker></defs>'
      + m.rect(10, 36, 150, 78, 'class="bx"') + m.text(85, 72, t('pillar1'), 'class="bt"') + m.text(85, 92, t('of_earn'), 'class="bs"')
      + '<path class="pipe p-a" d="' + m.path(['M', 162, 75, 'L', 236, 75]) + '" marker-end="url(#oh)"/>'
      + m.rect(244, 22, 150, 106, 'class="tank"') + m.rect(248, 26 + (98 * (1 - fill)), 142, 98 * fill, 'class="lvl"')
      + m.text(319, 70, t('of_reserve'), 'class="bt"') + m.text(319, 90, (h.months === null ? '–' : h.months.toFixed(1)) + ' / 3 ' + t('months'), 'class="bs"')
      + '<path class="pipe p-b" d="' + m.path(['M', 396, 75, 'L', 470, 75]) + '" marker-end="url(#oh)"/>'
      + m.rect(478, 36, 152, 78, 'class="bx fort"') + m.text(554, 72, t('pillar2'), 'class="bt"') + m.text(554, 92, funded ? t('of_flow') : t('of_wait'), 'class="bs"') + '</svg>';
    $('#opFlow').innerHTML = s + '<p class="of-cap">' + (funded ? t('of_capOk') : t('of_capWait')) + '</p>';
  };

  /* ================= 05–06 fortress and calculator ================= */
  function renderGauge(r) {
    var MAXR = 2, v = r === null ? 0 : Math.min(MAXR, Math.max(0, r)), cx = 160, cy = 160, R = 130;
    function pt(val, rad) { var a = Math.PI * (1 - val / MAXR); return [cx + Math.cos(a) * rad, cy - Math.sin(a) * rad]; }
    function arc(a, b, cls) { var p = pt(a, R), q = pt(b, R); return '<path class="' + cls + '" d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + '"/>'; }
    var s = '<svg viewBox="0 0 320 226" focusable="false" direction="ltr">' + arc(0, 1, 'ga b0') + arc(1, 1.25, 'ga b1') + arc(1.25, 1.5, 'ga b2') + arc(1.5, 2, 'ga b3');
    [0, 1, 1.25, 1.5, 2].forEach(function (k) { var a = pt(k, R + 8), b = pt(k, R + 18); s += '<text class="gt" x="' + b[0].toFixed(1) + '" y="' + (b[1] + 3).toFixed(1) + '" text-anchor="middle">' + (k === 0 ? '0' : k === 2 ? '2x+' : k + 'x') + '</text>'; void a; });
    var n = pt(v, R - 22);
    s += '<line class="needle" x1="' + cx + '" y1="' + cy + '" x2="' + n[0].toFixed(1) + '" y2="' + n[1].toFixed(1) + '"/><circle class="hub" cx="' + cx + '" cy="' + cy + '" r="6"/>'
      + '<text class="gv" x="' + cx + '" y="' + (cy + 56) + '" text-anchor="middle">' + C.mult(r) + '</text></svg>';
    $('#gauge').innerHTML = s;
    var band = C.classify(r);
    $$('#bands li').forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-b') === band); });
    $('#gauge').setAttribute('aria-label', t('term_fir') + ': ' + C.mult(r) + (band !== 'na' ? ' – ' + t('band_' + band) : ''));
  }
  function renderFound(done) {
    var rows = 6, cols = 10, tot = rows * cols, filled = done === null ? 0 : Math.round(done * tot), s = '<svg viewBox="0 0 300 190" focusable="false"><path class="roof" d="M20 54L150 8L280 54z"/>', k = 0;
    for (var r = rows - 1; r >= 0; r--) for (var c = 0; c < cols; c++) { var off = r % 2 ? 0 : 0; s += '<rect class="blk-s' + (k < filled ? ' on' : '') + '" style="--d:' + (k * 12) + 'ms" x="' + (26 + c * 25 + off) + '" y="' + (60 + r * 20) + '" width="23" height="18"/>'; k++; }
    $('#found').innerHTML = s + '<rect class="base" x="14" y="180" width="272" height="6"/></svg>';
  }
  function indInputs() { return { essential: val('ind', 'ess'), discretionary: val('ind', 'disc'), support: val('ind', 'sup'), charity: val('ind', 'ch'), assets: val('ind', 'assets'), yieldPct: val('ind', 'yield'), target: val('ind', 'target'), growthPct: val('ind', 'growth'), actualIncome: val('ind', 'actual') }; }
  recalc.ind = function () {
    var i = indInputs(), r = C.independence(i), band = r.band;
    tween($('#indDone'), r.completion === null ? null : r.completion * 100, function (v) { return v === null ? '–' : Math.round(v) + '%'; });
    tween($('#indFir'), r.coverage, C.mult);
    $('#indBand').innerHTML = band === 'na' ? t('ind_noExp') : badge(band === 'dependent' ? 'risk' : band === 'basic' ? 'watch' : 'ok', t('band_' + band));
    kpis('#indKpis', [
      { k: t('k_required'), v: r.requiredAssets, f: M, big: 1 },
      { k: t('k_existing'), v: r.existingAssets, f: M },
      { k: t('k_additional'), v: r.additionalAssets, f: M, st: r.additionalAssets > 0 ? 'watch' : 'ok' },
      { k: t(r.basis === 'actual' ? 'k_incomeActual' : 'k_incomeEst'), v: r.currentIncome, f: M },
      { k: t('k_targetIncome'), v: r.targetIncome, f: M },
      { k: r.surplus < 0 ? t('k_shortfall') : t('k_surplus'), v: Math.abs(r.surplus), f: M, st: r.surplus < 0 ? 'risk' : 'ok' }
    ]);
    var sc = Math.max(r.requiredAssets || 0, r.existingAssets, 1);
    $('#indBars').innerHTML = '<div class="hb a"><span class="l">' + t('k_existing') + '</span><span class="tr"><i style="--w:' + (r.existingAssets / sc * 100).toFixed(1) + '%"></i></span><b class="num">' + M(r.existingAssets) + '</b></div>'
      + '<div class="hb t"><span class="l">' + t('k_required') + '</span><span class="tr"><i style="--w:' + ((r.requiredAssets || 0) / sc * 100).toFixed(1) + '%"></i></span><b class="num">' + M(r.requiredAssets) + '</b></div>';
    var b = '';
    if (r.yieldIsZero) b = t('ind_zeroYield');
    else if (r.basis === 'actual') b = t('ind_basisActual', { inc: M(r.currentIncome), y: C.pct(r.impliedYield === null ? null : r.impliedYield * 100), gap: M(r.incomeShortfall), cap: M(r.capitalToClose), ay: C.pct(i.yieldPct) });
    else b = t('ind_basisEst', { y: C.pct(i.yieldPct) });
    $('#indBasis').innerHTML = b;
    renderFound(r.completion); renderGauge(r.coverage); drawInd();
  };
  function drawInd() {
    var el = $('#indChart'); if (!el || !el.clientWidth) return;
    var p = C.projection(indInputs(), extra.indYears);
    CH.line(el, { h: 280, label: t('ind_chartLabel'), labels: p.map(function (x) { return x.year === 0 ? t('today') : t('yr') + ' ' + x.year; }), fmt: function (v) { return M(v); },
      series: [{ name: t('ind_sReq'), cls: 's1', values: p.map(function (x) { return x.requiredIncome; }) }, { name: t('ind_sExp'), cls: 's2', values: p.map(function (x) { return x.expenditure; }) }, { name: t('ind_sCur'), cls: 's3', values: p.map(function (x) { return x.currentIncome; }) }] });
  }

  /* ================= 07 generosity ================= */
  var GEN = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7'];
  recalc.gen = function () {
    var v = GEN.map(function (id) { return val('gen', id) || 0; }), tot = v.reduce(function (a, b) { return a + b; }, 0), rec = tot - v[6];
    var y = val('gen', 'yield'), tg = val('gen', 'target'), need = C.obligationCapital(rec, y, tg), add = val('gen', 'add') || 0, extraCap = C.obligationCapital(add, y, tg);
    $('#genAlloc').innerHTML = '<div class="stack" role="img" aria-label="' + esc(t('g_alloc')) + '">' + v.map(function (x, i) { return x > 0 ? '<i class="a' + (i + 1) + '" style="flex:' + x + '" title="' + esc(t('g_c' + (i + 1)) + ': ' + M(x)) + '"></i>' : ''; }).join('') + '</div><ul class="alloc-l">'
      + v.map(function (x, i) { return '<li><i class="sw a' + (i + 1) + '"></i><span>' + t('g_c' + (i + 1)) + '</span><b class="num">' + M(x) + '</b><em class="num">' + C.pct(tot ? x / tot * 100 : null, 0) + '</em></li>'; }).join('') + '</ul>';
    kpis('#genKpis', [{ k: t('g_recurring'), v: rec, f: M }, { k: t('g_reinvest'), v: v[6], f: M }, { k: t('g_need'), v: need, f: M, big: 1 }]);
    $('#genOblig').innerHTML = need === null ? '<p>' + t('ind_zeroYield') + '</p>' : '<p>' + t('g_oblig', { a: '<b class="num">' + M(add) + '</b>', c: '<b class="num hl">' + M(extraCap) + '</b>', y: C.pct(y), t: C.mult(tg) }) + '</p>';
  };

  /* ================= 08 capital engine arms ================= */
  var armSel = 1;
  function renderArms() {
    $('#armsStack').innerHTML = DATA.arms.map(function (a, i) { return '<button type="button" role="tab" id="arm-t' + i + '" aria-selected="' + (i === armSel) + '" aria-controls="armsPanel" tabindex="' + (i === armSel ? 0 : -1) + '" class="arm arm' + i + '" data-a="' + i + '"><span class="no">0' + (i + 1) + '</span><b>' + L(a.name) + '</b><em>' + L(a.was) + '</em></button>'; }).join('');
    var a = DATA.arms[armSel], rows = [['a_objective', a.objective], ['a_traits', a.traits], ['a_risk', a.risk], ['a_horizon', a.horizon], ['a_gov', a.governance], ['a_examples', a.examples], ['a_funding', a.funding]];
    $('#armsPanel').setAttribute('aria-labelledby', 'arm-t' + armSel);
    $('#armsPanel').innerHTML = '<h3>' + L(a.name) + '</h3><div class="risk-m" role="img" aria-label="' + esc(t('a_risk') + ': ' + L(a.riskLabel)) + '"><span>' + t('a_riskScale') + '</span>' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= a.riskLevel ? 'on' : '') + '"></i>'; }).join('') + '<b>' + L(a.riskLabel) + '</b></div><dl>'
      + rows.map(function (r) { return '<div><dt>' + t(r[0]) + '</dt><dd>' + L(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  function initArms() {
    renderArms();
    var st = $('#armsStack');
    st.addEventListener('click', function (e) { var b = e.target.closest('.arm'); if (b) { armSel = +b.getAttribute('data-a'); renderArms(); $('#arm-t' + armSel).focus(); } });
    st.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); armSel = (armSel + d + 3) % 3; renderArms(); $('#arm-t' + armSel).focus();
    });
  }

  /* ================= 09 graduation ================= */
  var gradStep = 0, GPOS = [[36, 14], [72, 9], [112, 12], [168, 14], [280, 14], [322, 14], [366, 14], [428, 13], [530, 13]], GSTAGE = [0, 0, 1, 1, 2, 3, 3, 4, 4];
  function renderGrad() {
    var m = mir(640), s = '<svg viewBox="0 0 640 400" focusable="false"><defs><marker id="gh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6E4528"/></marker></defs>';
    s += m.text(320, 26, '', 'class="stage" id="gradStage"');
    s += '<g class="zone z-v">' + m.rect(16, 60, 186, 150, 'class="zb"') + m.text(109, 84, t('armV'), 'class="zt"') + '</g>';
    s += '<g class="zone z-c">' + m.rect(228, 60, 186, 150, 'class="zb"') + m.text(321, 84, t('armC'), 'class="zt"') + '</g>';
    s += '<g class="zone z-f">' + m.rect(446, 44, 178, 182, 'class="zb"') + m.rect(452, 50, 166, 170, 'class="zb in"') + m.text(535, 78, t('pillar2'), 'class="zt"') + m.text(535, 96, t('gr_debtFree'), 'class="zs"')
      + m.rect(470, 188, 130, 18, 'class="course c0"') + m.rect(470, 166, 130, 18, 'class="course c1"') + '</g>';
    s += '<path class="glink" d="' + m.path(['M', 204, 140, 'L', 224, 140]) + '" marker-end="url(#gh)"/>';
    s += '<path class="glink loop" d="' + m.path(['M', 380, 60, 'C', 400, 14, 470, 8, 500, 42]) + '" marker-end="url(#gh)"/>';
    s += '<g class="zone z-o">' + m.rect(190, 286, 200, 74, 'class="zb"') + m.text(290, 316, t('armO'), 'class="zt"') + m.text(290, 336, t('gr_capped'), 'class="zs"') + '</g>';
    s += '<path class="glink opp" d="' + m.path(['M', 320, 284, 'L', 320, 216]) + '" marker-end="url(#gh)"/>' + m.text(376, 254, t('gr_mayGraduate'), 'class="zs"');
    s += '<path class="glink opp out" d="' + m.path(['M', 188, 323, 'L', 132, 323]) + '" marker-end="url(#gh)"/>' + m.rect(8, 296, 120, 54, 'class="zb exit"') + m.text(68, 320, t('gr_exit'), 'class="zs"') + m.text(68, 336, t('gr_contained'), 'class="zs"');
    s += '<path class="trail" id="gradTrail" pathLength="100" d="' + m.path(['M', 36, 140, 'L', 428, 140, 'L', 530, 140]) + '"/>';
    s += '<g id="gradTok" class="tok"><circle class="debt" r="22"/><circle class="core" r="12"/><path class="ok" d="M-5 0l4 4 7-8"/></g>';
    $('#gradFig').innerHTML = s + '</svg>';
    $('#gradSteps').innerHTML = DATA.grad.map(function (g, i) { return '<li data-step="' + i + '"><span class="no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span><h3>' + L(g.t) + '</h3><p>' + L(g.d) + '</p></li>'; }).join('');
    observeGrad(); setGrad(gradStep);
  }
  function setGrad(i) {
    gradStep = Math.max(0, Math.min(8, i));
    var fig = $('#gradFig'), m = mir(640), p = GPOS[gradStep], tok = $('#gradTok');
    fig.setAttribute('data-step', gradStep + 1);
    if (tok) { tok.style.transform = 'translate(' + m.x(p[0]) + 'px,140px)'; $('.core', tok).setAttribute('r', p[1]); }
    var tr = $('#gradTrail'); if (tr) { tr.style.strokeDasharray = '100'; tr.style.strokeDashoffset = 100 - (p[0] - 36) / (530 - 36) * 100; }
    var st = $('#gradStage'); if (st) st.textContent = t('stage' + GSTAGE[gradStep]);
    $$('#gradSteps li').forEach(function (li) { li.classList.toggle('on', +li.getAttribute('data-step') === gradStep); });
    $$('.grad .chain span').forEach(function (sp, k) { sp.classList.toggle('on', k === GSTAGE[gradStep]); });
    $('#gradCount').textContent = (gradStep + 1) + ' / 9';
    $('#gradPrev').disabled = gradStep === 0; $('#gradNext').disabled = gradStep === 8;
  }
  var gradIO;
  function observeGrad() {
    if (gradIO) gradIO.disconnect();
    if (!('IntersectionObserver' in W)) return;
    gradIO = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting && desktop()) setGrad(+x.target.getAttribute('data-step')); }); }, { rootMargin: '-48% 0px -48% 0px' });
    $$('#gradSteps li').forEach(function (li) { gradIO.observe(li); });
  }
  function initGrad() {
    renderGrad();
    function go(d) {
      var n = Math.max(0, Math.min(8, gradStep + d));
      if (desktop()) { var li = $$('#gradSteps li')[n], r = li.getBoundingClientRect(); W.scrollTo({ top: W.pageYOffset + r.top + r.height / 2 - W.innerHeight / 2, behavior: RM ? 'auto' : 'smooth' }); }
      setGrad(n);
    }
    $('#gradPrev').addEventListener('click', function () { go(-1); });
    $('#gradNext').addEventListener('click', function () { go(1); });
  }

  /* ================= 10 ring-fence and leverage ================= */
  function renderRing(r, ltv) {
    var m = mir(640), stressed = r && (r.negativeEquity || r.cashDeficit || r.coverageStatus === 'risk');
    function wall(x) { return '<g class="wall"><line x1="' + m.x(x) + '" x2="' + m.x(x) + '" y1="24" y2="196"/><circle cx="' + m.x(x) + '" cy="110" r="11"/><path d="M' + (m.x(x) - 4) + ' 106l8 8m0-8l-8 8"/></g>'; }
    var s = '<svg viewBox="0 0 640 250" focusable="false">'
      + '<g class="rb r-i">' + m.rect(14, 44, 182, 132, 'class="zb"') + m.text(105, 74, t('pillar1'), 'class="zt"') + m.text(105, 96, t('rg_zeroDebt'), 'class="zs"') + m.rect(34, 136, 142, 10, 'class="dtr"') + '</g>'
      + wall(213)
      + '<g class="rb r-f">' + m.rect(230, 36, 180, 148, 'class="zb"') + m.rect(237, 43, 166, 134, 'class="zb in"') + m.text(320, 74, t('pillar2'), 'class="zt"') + m.text(320, 96, t('rg_unlev'), 'class="zs"') + m.rect(250, 136, 140, 10, 'class="dtr"') + m.text(320, 164, t('rg_debt') + ' 0%', 'class="zs"') + '</g>'
      + wall(427)
      + '<g class="rb r-c' + (stressed ? ' stress' : '') + '">' + m.rect(444, 44, 182, 132, 'class="zb"') + m.text(535, 74, t('pillar3'), 'class="zt"') + m.text(535, 96, stressed ? t('rg_stress') : t('rg_within'), 'class="zs"')
      + m.rect(464, 136, 142, 10, 'class="dtr"') + m.rect(464, 136, 142 * Math.min(1, ltv / 100), 10, 'class="dfl"') + m.text(535, 164, t('rg_debt') + ' ' + Math.round(ltv) + '%', 'class="zs"') + '</g>'
      + m.text(213, 222, t('rg_noG'), 'class="zs w"') + m.text(427, 222, t('rg_noC'), 'class="zs w"')
      + m.text(320, 244, t('rg_assume'), 'class="zs f"') + '</svg>';
    var el = $('#ringFig'); el.innerHTML = s; el.setAttribute('aria-label', t('rg_aria', { l: Math.round(ltv) }));
  }
  recalc.lev = function () {
    var io = extra.levType === 'io', yf = $('[data-fields="lev"] [data-f="years"]');
    if (yf) { yf.classList.toggle('off', io); $('input[type=text]', yf).disabled = io; $('input[type=range]', yf).disabled = io; }
    var inp = { value: val('lev', 'value'), ltvPct: val('lev', 'ltv'), noiYieldPct: val('lev', 'noi'), ratePct: val('lev', 'rate'), amortYears: io ? 0 : val('lev', 'years'), valueStressPct: val('lev', 'vs'), incomeStressPct: val('lev', 'is') };
    var r = C.leverage(inp);
    kpis('#levKpis', [
      { k: t('lv_debt'), v: r.debt, f: M }, { k: t('lv_equity'), v: r.equity, f: M },
      { k: def('noi', t('lv_noi')), v: r.noi, f: M }, { k: t('lv_cost'), v: r.interest, f: M },
      { k: t('lv_ds'), v: r.debtService, f: M, n: io ? t('lv_ioNote') : t('lv_prinNote', { v: M(r.principal) }) },
      { k: def('dscr', t('lv_dscr')), v: r.dscr, f: C.mult, st: r.coverageStatus === 'na' ? '' : r.coverageStatus, n: r.dscr === null ? t('lv_noDebt') : '' },
      { k: t('lv_remain'), v: r.remainingEquity, f: M, st: r.negativeEquity ? 'risk' : '' },
      { k: t('lv_cf'), v: r.cashFlow, f: M, st: r.cashDeficit ? 'risk' : '' },
      { k: def('coc', t('lv_coc')), v: r.cashOnCash === null ? null : r.cashOnCash * 100, f: function (v) { return C.pct(v); }, n: t('lv_unlev', { v: C.pct(r.unleveredYield === null ? null : r.unleveredYield * 100) }) }
    ]);
    $('#levFlags').innerHTML = '<div><span>' + t('fl_equity') + '</span>' + badge(r.negativeEquity ? 'risk' : 'ok', r.negativeEquity ? t('fl_negEq') : t('fl_posEq')) + '</div>'
      + '<div><span>' + t('fl_cover') + '</span>' + badge(r.coverageStatus === 'na' ? 'info' : r.coverageStatus, t('fl_cov_' + r.coverageStatus)) + '</div>'
      + '<div><span>' + t('fl_cash') + '</span>' + badge(r.cashDeficit ? 'risk' : 'ok', r.cashDeficit ? t('fl_deficit') : t('fl_noDeficit')) + '</div>';
    var cs = C.stressCases(inp);
    function cell(v, bad, warn) { return '<td class="num' + (bad ? ' c-risk' : warn ? ' c-watch' : '') + '">' + (bad ? '<i aria-hidden="true">▲</i> ' : '') + v + '</td>'; }
    $('#levStress').innerHTML = '<caption>' + t('st_cap') + '</caption><thead><tr><th scope="col">' + t('st_metric') + '</th>' + cs.map(function (c) { return '<th scope="col">' + t('sc_' + c.id) + '<small>' + t('scd_' + c.id) + '</small></th>'; }).join('') + '</tr></thead><tbody>'
      + '<tr><th scope="row">' + t('lv_noi') + '</th>' + cs.map(function (c) { return cell(M(c.noi)); }).join('') + '</tr>'
      + '<tr><th scope="row">' + t('lv_ds') + '</th>' + cs.map(function (c) { return cell(M(c.debtService)); }).join('') + '</tr>'
      + '<tr><th scope="row">' + t('lv_dscr') + '</th>' + cs.map(function (c) { return cell(C.mult(c.dscr), c.coverageStatus === 'risk', c.coverageStatus === 'watch'); }).join('') + '</tr>'
      + '<tr><th scope="row">' + t('lv_cf') + '</th>' + cs.map(function (c) { return cell(M(c.cashFlow), c.cashDeficit); }).join('') + '</tr>'
      + '<tr><th scope="row">' + t('lv_remain') + '</th>' + cs.map(function (c) { return cell(M(c.remainingEquity), c.negativeEquity); }).join('') + '</tr>'
      + '<tr><th scope="row">' + t('st_read') + '</th>' + cs.map(function (c) { var f = []; if (c.negativeEquity) f.push(t('fl_negEq')); if (c.coverageStatus === 'risk') f.push(t('fl_cov_risk')); else if (c.coverageStatus === 'watch') f.push(t('fl_cov_watch')); if (c.cashDeficit) f.push(t('fl_deficit')); return '<td class="rd">' + (f.length ? f.join(' · ') : t('st_holds')) + '</td>'; }).join('') + '</tr>'
      + '<tr class="fort"><th scope="row">' + t('pillar2') + '</th><td colspan="5">' + t('st_fort') + '</td></tr></tbody>';
    $('#levNote').innerHTML = t('lv_note');
    renderRing(r, inp.ltvPct);
  };

  /* ================= 11 dashboard ================= */
  var dash = { tab: 0, cur: 'SAR', cmp: 1, hist: 5, drill: -1, built: false }, DD = DATA.dash;
  function dm(v) { return M(v === null ? null : v * 1e6, dash.cur); }
  function dsg(v) { return (v > 0 ? '+' : '') + dm(v); }
  function hb(lbl, v, scale, cls, txt) { return '<div class="hb ' + (cls || '') + '"><span class="l">' + lbl + '</span><span class="tr"><i style="--w:' + Math.max(0, Math.min(100, v / scale * 100)).toFixed(1) + '%"></i></span><b class="num">' + (txt || dm(v)) + '</b></div>'; }
  function dk(host, items) { host = $(host); host._sig = null; kpis(host, items.map(function (i) { return i; })); if (!RM) $$('.v', host).forEach(function (e, n) { var it = items[n]; if (it.v !== null && isFinite(it.v)) { e._v = 0; tween(e, it.v, it.f); } }); }
  var pillarNames = function () { return [t('pillar1'), t('pillar2'), t('pillar3')]; };
  var TABS = [
    { k: 'tab0', html: function () {
        var p = DD.prev[dash.cmp], y = DD.history.slice(-dash.hist);
        return '<div class="kpis d4" id="dK"></div><div class="dgrid">'
          + '<div class="dcard w2"><div class="chart-h"><h3>' + t('d_hist') + '</h3><div class="seg sm" id="dHist" role="group"><button type="button" data-h="3" aria-pressed="' + (dash.hist === 3) + '">' + t('d_3y') + '</button><button type="button" data-h="5" aria-pressed="' + (dash.hist === 5) + '">' + t('d_5y') + '</button></div></div><div class="chart" id="dC1"></div>'
          + tableAlt(t('d_hist'), [t('d_year'), t('netWorth')], y.map(function (x) { return ['FY ' + x.y, dm(x.v)]; })) + '</div>'
          + '<div class="dcard"><h3>' + t('d_alloc') + '</h3><p class="dh">' + t('d_allocHint') + '</p><div class="donut-wrap" id="dC2"></div><div id="dDrill" aria-live="polite"></div></div>'
          + '<div class="dcard w2"><h3>' + t('d_bridge', { p: p.label }) + '</h3><div class="chart" id="dC3"></div>'
          + tableAlt(t('d_bridge', { p: p.label }), [t('d_change'), t('d_amount')], [[t('d_nwAt', { p: p.label }), dm(p.netWorth)]].concat(p.bridge.map(function (b) { return [L(b.name).replace('\n', ' '), dsg(b.v)]; })).concat([[t('d_nwAt', { p: 'FY 2026' }), dm(DD.netWorth)]])) + '</div>'
          + '<div class="dcard"><h3>' + t('d_ie') + '</h3><ul class="dlist">'
          + '<li><span>' + t('o_reserve') + '</span><b class="num">' + DD.income.reserveMonths + ' ' + t('months') + '</b>' + badge('ok', t('o_inRange')) + '</li>'
          + '<li><span>' + t('f_rev') + '</span><b class="num">' + C.pct(DD.income.revenueGrowth) + '</b>' + badge('ok', t('o_gOk')) + '</li>'
          + '<li><span>' + def('ebitda', t('f_ebitda')) + '</span><b class="num">' + C.pct(DD.income.ebitdaGrowth) + '</b>' + badge('ok', t('o_gOk')) + '</li>'
          + '<li><span>' + t('d_guar') + '</span><b class="num">' + t('zero') + '</b>' + badge('ok', t('onTarget')) + '</li></ul></div></div>';
      }, draw: function () {
        var p = DD.prev[dash.cmp], y = DD.history.slice(-dash.hist), g = (DD.netWorth / p.netWorth - 1) * 100;
        dk('#dK', [{ k: t('assets'), v: DD.assets, f: dm, n: dsg(DD.assets - p.assets) + ' ' + t('vs') + ' ' + p.label }, { k: t('liab'), v: DD.liabilities, f: dm, n: dsg(DD.liabilities - p.liabilities) + ' ' + t('vs') + ' ' + p.label },
          { k: t('d_cnw'), v: DD.netWorth, f: dm, big: 1, n: dsg(DD.netWorth - p.netWorth) + ' ' + t('vs') + ' ' + p.label }, { k: dash.cmp === 1 ? t('d_growth1') : t('d_growth2'), v: g, f: function (v) { return (v > 0 ? '+' : '') + C.pct(v); }, n: t('d_since', { p: p.label }) }]);
        CH.line($('#dC1'), { h: 250, label: t('d_hist'), labels: y.map(function (x) { return 'FY ' + x.y; }), fmt: function (v) { return dm(v); }, series: [{ name: t('d_cnw'), cls: 's1', area: 1, values: y.map(function (x) { return x.v; }) }] });
        var keys = ['income', 'fortress', 'capital'];
        CH.donut($('#dC2'), { label: t('d_alloc'), active: dash.drill, center: { k: t('assets'), v: dm(DD.assets) }, fmt: dm, parts: keys.map(function (k, i) { return { name: pillarNames()[i], v: DD.pillars[k], cls: 'p' + (i + 1) }; }),
          onPick: function (i) { dash.drill = dash.drill === i ? -1 : i; TABS[0].draw(); } });
        $('#dDrill').innerHTML = dash.drill < 0 ? '' : '<div class="drill"><h4>' + pillarNames()[dash.drill] + ' · ' + t('d_inside') + '</h4>' + DD.drill[keys[dash.drill]].map(function (x) { return hb(L(x.name), x.v, DD.pillars[keys[dash.drill]], 'sm'); }).join('')
          + (dash.drill === 2 ? '<p class="dh">' + t('d_ceDebt', { d: dm(DD.liabilities), r: C.pct(DD.liabilities / DD.pillars.capital * 100) }) + '</p>' : dash.drill === 1 ? '<p class="dh">' + t('d_fDebt') + '</p>' : '') + '</div>';
        CH.waterfall($('#dC3'), { h: 270, label: t('d_bridge', { p: p.label }), fmt: function (v, signed) { return signed ? dsg(v) : dm(v); },
          items: [{ name: p.label, v: p.netWorth, total: 1 }].concat(p.bridge.map(function (b) { return { name: L(b.name), v: b.v }; })).concat([{ name: 'FY 2026', v: DD.netWorth, total: 1 }]) });
      } },
    { k: 'tab1', html: function () {
        var e = DD.expenditure, sc = Math.max(DD.passiveIncome, e.total * 1.25);
        var yld = DD.passiveIncome / DD.pillars.fortress, req = e.total * 1.25 / yld, gap = Math.max(0, req - DD.pillars.fortress);
        return '<div class="kpis d4" id="dK"></div><div class="dgrid">'
          + '<div class="dcard w2"><h3>' + t('d_cover') + '</h3>' + hb(t('passiveIncome'), DD.passiveIncome, sc, 'i') + hb(t('familyExp'), e.total, sc, 'e') + hb(t('d_target125'), e.total * 1.25, sc, 't')
          + '<p class="dh">' + t('d_coverNote', { r: C.mult(DD.fir), b: t('band_' + C.classify(DD.fir)) }) + '</p></div>'
          + '<div class="dcard"><h3>' + t('d_expMix') + '</h3>' + hb(t('d_ess'), e.essential, e.total) + hb(t('d_disc'), e.discretionary, e.total) + hb(t('d_sup'), e.support, e.total) + hb(t('d_char'), e.charity, e.total) + '</div>'
          + '<div class="dcard w3"><h3>' + t('d_protReq') + '</h3><div class="req">' + hb(t('d_held'), DD.pillars.fortress, req, 'a') + hb(t('d_reqAt'), req, req, 't') + '</div>'
          + '<p class="dh">' + t('d_reqNote', { y: C.pct(yld * 100, 2), g: dm(gap) }) + '</p></div></div>';
      }, draw: function () {
        dk('#dK', [{ k: t('d_spi'), v: DD.passiveIncome, f: dm }, { k: t('familyExp'), v: DD.expenditure.total, f: dm }, { k: t('k_surplus'), v: DD.surplus, f: dm, st: 'ok' }, { k: def('fir', t('d_firShort')), v: DD.fir, f: C.mult, big: 1, st: 'watch', n: t('band_' + C.classify(DD.fir)) }]);
      } },
    { k: 'tab2', html: function () {
        var mx = Math.max.apply(null, DD.maturity.map(function (x) { return x.v; })), conc = mx / DD.liabilities * 100, big = DD.maturity.filter(function (x) { return x.v === mx; })[0];
        return '<div class="kpis d5" id="dK"></div><div class="dgrid">'
          + '<div class="dcard w2"><h3>' + t('d_mat') + '</h3><div class="chart" id="dC1"></div><p class="dh">' + badge('watch', t('attention')) + ' ' + t('d_conc', { p: C.pct(conc), y: big.y }) + '</p>'
          + tableAlt(t('d_mat'), [t('d_year'), t('d_amount')], DD.maturity.map(function (x) { return [x.y, dm(x.v)]; })) + '</div>'
          + '<div class="dcard"><h3>' + t('d_byEntity') + '</h3>' + DD.debtByEntity.map(function (x) { return hb(L(x.name), x.v, DD.liabilities); }).join('') + '<p class="dh">' + t('d_assume') + '</p></div>'
          + '<div class="dcard w3"><h3>' + t('d_exposure') + '</h3><ul class="dlist c2">'
          + '<li><span>' + t('d_collat') + '</span><b class="num">' + dm(DD.pillars.capital) + '</b>' + badge('info', t('d_collatN')) + '</li>'
          + '<li><span>' + t('d_fPledged') + '</span><b class="num">' + t('zero') + '</b>' + badge('ok', t('onTarget')) + '</li>'
          + '<li><span>' + t('d_guar') + '</span><b class="num">' + t('zero') + '</b>' + badge('ok', t('onTarget')) + '</li>'
          + '<li><span>' + t('d_ring') + '</span><b>' + t('d_ringV') + '</b>' + badge('info', t('d_ringN')) + '</li></ul></div></div>';
      }, draw: function () {
        var d = DD.debt;
        dk('#dK', [{ k: t('d_totalDebt'), v: DD.liabilities, f: dm, big: 1 }, { k: t('d_cost'), v: d.costPct, f: function (v) { return C.pct(v); }, n: dm(d.interest) + ' ' + t('perYear') }, { k: def('dscr', t('lv_dscr')), v: d.noi / d.service, f: C.mult, st: 'ok', n: t('d_dscrN', { a: dm(d.noi), b: dm(d.service) }) },
          { k: t('d_ceLtv'), v: DD.liabilities / DD.pillars.capital * 100, f: function (v) { return C.pct(v); }, st: 'watch', n: t('d_ceLtvN') }, { k: t('d_consLtv'), v: DD.liabilities / DD.assets * 100, f: function (v) { return C.pct(v); } }]);
        CH.bars($('#dC1'), { h: 240, label: t('d_mat'), labels: DD.maturity.map(function (x) { return x.y; }), fmt: function (v) { return dm(v); }, pos: [{ name: t('d_maturing'), cls: 's1', values: DD.maturity.map(function (x) { return x.v; }) }] });
      } },
    { k: 'tab3', html: function () {
        var cf = C.cashflow(DD.cash.opening, DD.cash.months), mo = L(DATA.months), low = 0; cf.forEach(function (x, i) { if (x.closing < cf[low].closing) low = i; });
        var breach = cf.filter(function (x) { return x.closing < DD.cash.threshold; }).length;
        return '<div class="kpis d5" id="dK"></div><div class="dgrid"><div class="dcard w3"><h3>' + t('d_cf') + '</h3><div class="chart" id="dC1"></div>'
          + '<p class="dh">' + (breach ? badge('watch', t('attention')) + ' ' + t('d_breach', { m: mo[low], v: dm(cf[low].closing), t: dm(DD.cash.threshold) }) : badge('ok', t('onTarget')) + ' ' + t('d_noBreach')) + '</p>'
          + tableAlt(t('d_cf'), [t('d_month'), t('d_open'), t('d_inflow'), t('d_mand'), t('d_fin'), t('d_commit'), t('d_close')], DD.cash.months.map(function (x, i) { return [mo[i] + ' 2027', dm(cf[i].opening), dm(x.inflow), dm(x.mandatory), dm(x.financing), dm(x.commitments), dm(cf[i].closing)]; })) + '</div></div>';
      }, draw: function () {
        var cf = C.cashflow(DD.cash.opening, DD.cash.months), mo = L(DATA.months), ms = DD.cash.months, sum = function (k) { return ms.reduce(function (a, x) { return a + x[k]; }, 0); };
        var low = Math.min.apply(null, cf.map(function (x) { return x.closing; }));
        dk('#dK', [{ k: t('d_open'), v: DD.cash.opening, f: dm }, { k: t('d_inflow'), v: sum('inflow'), f: dm }, { k: t('d_outflow'), v: sum('mandatory') + sum('financing') + sum('commitments'), f: dm }, { k: t('d_close'), v: cf[11].closing, f: dm, big: 1 },
          { k: t('d_low'), v: low, f: dm, st: low < DD.cash.threshold ? 'watch' : 'ok', n: t('d_thr', { t: dm(DD.cash.threshold) }) }]);
        CH.bars($('#dC1'), { h: 300, label: t('d_cf'), labels: mo, title: function (i) { return mo[i] + ' 2027'; }, fmt: function (v) { return dm(v); },
          pos: [{ name: t('d_inflow'), cls: 's1', values: ms.map(function (x) { return x.inflow; }) }],
          neg: [{ name: t('d_mand'), cls: 's2', values: ms.map(function (x) { return x.mandatory; }) }, { name: t('d_fin'), cls: 's3', values: ms.map(function (x) { return x.financing; }) }, { name: t('d_commit'), cls: 's4', values: ms.map(function (x) { return x.commitments; }) }],
          line: { name: t('d_close'), cls: 's5', values: cf.map(function (x) { return x.closing; }) }, threshold: { v: DD.cash.threshold, name: t('d_minLiq') } });
      } },
    { k: 'tab4', html: function () {
        var a = DD.arms, P = DD.portfolio;
        return '<div class="kpis d6" id="dK"></div><div class="dgrid">'
          + '<div class="dcard w3"><h3>' + t('d_arms') + '</h3><div class="tw"><table class="dt"><thead><tr><th scope="col">' + t('d_arm') + '</th><th scope="col">' + t('d_value') + '</th><th scope="col">' + t('d_invested') + '</th><th scope="col">' + t('d_unreal') + '</th><th scope="col">' + t('d_real') + '</th><th scope="col">' + t('d_distInc') + '</th><th scope="col">' + t('d_perf') + '</th></tr></thead><tbody>'
          + a.map(function (x) { return '<tr><th scope="row">' + L(x.name) + '</th><td class="num">' + dm(x.value) + '</td><td class="num">' + dm(x.cost) + '</td><td class="num">' + dsg(x.value - x.cost) + '</td><td class="num">' + dm(x.realised) + '</td><td class="num">' + dm(x.dist) + '</td><td class="num">' + (x.perf > 0 ? '+' : '') + C.pct(x.perf) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="dh">' + t('d_perfN') + '</p></div>'
          + '<div class="dcard"><h3>' + t('d_allocArms') + '</h3>' + a.map(function (x) { return hb(L(x.name), x.value, DD.pillars.capital); }).join('') + '</div>'
          + '<div class="dcard"><h3>' + t('d_concm') + '</h3>' + hb(t('d_largest'), P.largestPct, 100, '', C.pct(P.largestPct, 0)) + hb(t('d_top3'), P.top3Pct, 100, '', C.pct(P.top3Pct, 0)) + '<h3 class="sp">' + t('d_maturity') + '</h3>' + P.stages.map(function (x) { return hb(L(x.name), x.v, 100, '', C.pct(x.v, 0)); }).join('') + '</div>'
          + '<div class="dcard"><h3>' + t('d_commitAvail') + '</h3>' + hb(t('d_committed'), P.committed, Math.max(P.committed, P.available), 't') + hb(t('d_available'), P.available, Math.max(P.committed, P.available), 'a') + '<p class="dh">' + t('d_commitN') + '</p></div></div>';
      }, draw: function () {
        var a = DD.arms, s = function (k) { return a.reduce(function (x, y) { return x + y[k]; }, 0); };
        dk('#dK', [{ k: t('d_value'), v: s('value'), f: dm, big: 1 }, { k: t('d_invested'), v: s('cost'), f: dm }, { k: t('d_unreal'), v: s('value') - s('cost'), f: dsg }, { k: t('d_real'), v: s('realised'), f: dm }, { k: t('d_distInc'), v: s('dist'), f: dm }, { k: t('d_committed'), v: DD.portfolio.committed, f: dm }]);
      } },
    { k: 'tab5', html: function () {
        var g = DD.governance, mx = Math.max.apply(null, g.budget.map(function (x) { return Math.max(x.budget, x.actual); }));
        return '<div class="kpis d4" id="dK"></div><div class="dgrid">'
          + '<div class="dcard w2"><h3>' + t('d_bva') + '</h3>' + g.budget.map(function (x) { return '<div class="bva"><span class="l">' + L(x.name) + '</span>' + hb(t('d_budget'), x.budget, mx, 't sm') + hb(t('d_actual'), x.actual, mx, 'a sm') + '</div>'; }).join('')
          + tableAlt(t('d_bva'), [t('d_category'), t('d_budget'), t('d_actual'), t('d_var')], g.budget.map(function (x) { return [L(x.name), dm(x.budget), dm(x.actual), dsg(x.actual - x.budget)]; })) + '</div>'
          + '<div class="dcard"><h3>' + t('d_policy') + '</h3><ul class="dlist col">' + g.policies.map(function (p) { return '<li><span>' + L(p.name) + '</span>' + badge(p.ok ? 'ok' : 'watch', p.ok ? t('d_compliant') : t('d_reviewDue')) + '</li>'; }).join('') + '</ul></div></div>';
      }, draw: function () {
        var g = DD.governance, b = g.budget.reduce(function (a, x) { return a + x.budget; }, 0), ac = g.budget.reduce(function (a, x) { return a + x.actual; }, 0), e = DD.expenditure;
        dk('#dK', [{ k: t('d_approved'), v: b, f: dm }, { k: t('d_actualExp'), v: ac, f: dm, big: 1, st: ac <= b ? 'ok' : 'watch', n: dsg(ac - b) + ' ' + t('d_vsBudget') }, { k: t('d_famEmp'), v: g.employment, f: dm, n: t('d_famEmpN') }, { k: t('d_essShare'), v: e.essential / e.total * 100, f: function (v) { return C.pct(v, 0); }, n: t('d_essShareN') }]);
      } }
  ];
  function renderDash() {
    if (!dash.built) return;
    $('#dTabs').innerHTML = TABS.map(function (x, i) { return '<button type="button" role="tab" id="dt' + i + '" data-i="' + i + '" aria-selected="' + (i === dash.tab) + '" aria-controls="dBody" tabindex="' + (i === dash.tab ? 0 : -1) + '">' + t(x.k) + '</button>'; }).join('');
    var body = $('#dBody'); body.setAttribute('aria-labelledby', 'dt' + dash.tab); body.innerHTML = TABS[dash.tab].html(); TABS[dash.tab].draw();
  }
  function initDash() {
    dash.built = true; renderDash();
    var tabs = $('#dTabs');
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { dash.tab = +b.getAttribute('data-i'); renderDash(); } });
    tabs.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; if (isAr()) d = -d;
      e.preventDefault(); dash.tab = (dash.tab + d + TABS.length) % TABS.length; renderDash(); $('#dt' + dash.tab).focus();
    });
    $('#dBody').addEventListener('click', function (e) { var b = e.target.closest('#dHist button'); if (b) { dash.hist = +b.getAttribute('data-h'); renderDash(); } });
    $('#dCur').addEventListener('change', function () { dash.cur = this.value; renderDash(); });
    $('#dCompare').addEventListener('change', function () { dash.cmp = +this.value; renderDash(); });
  }

  /* ================= 12 growth simulator ================= */
  var simBuilt = false;
  recalc.sim = function () {
    if (!simBuilt) return;
    var nw = val('sim', 'nw'), cap = val('sim', 'cap');
    var base = { netWorth: nw, capital: cap, addition: val('sim', 'add'), distribution: val('sim', 'dist'), expenditure: val('sim', 'exp'), expenditureGrowthPct: val('sim', 'expg'), inflationPct: val('sim', 'infl'), otherGrowthPct: val('sim', 'other'), years: extra.simYears };
    var keys = ['r1', 'r2', 'r3'], names = [t('s_r1n'), t('s_r2n'), t('s_r3n')];
    var runs = keys.map(function (k) { var o = {}; for (var a in base) o[a] = base[a]; o.returnPct = val('sim', k); return C.growth(o); });
    var lab = runs[0].rows.map(function (r) { return r.year === 0 ? t('today') : String(r.year); });
    CH.line($('#simChart'), { h: 320, label: t('s_chart'), labels: lab, title: function (i) { return i === 0 ? t('today') : t('yr') + ' ' + i; }, fmt: function (v) { return M(v); },
      series: runs.map(function (r, i) { return { name: names[i] + ' · ' + C.pct(val('sim', keys[i])), cls: 's' + (i + 1), values: r.rows.map(function (x) { return x.netWorth; }) }; }) });
    function tr(k, fn) { return '<tr><th scope="row">' + k + '</th>' + runs.map(function (r) { return '<td class="num">' + fn(r) + '</td>'; }).join('') + '</tr>'; }
    $('#simTable').innerHTML = '<caption>' + t('s_cap', { y: extra.simYears }) + '</caption><thead><tr><th scope="col">' + t('s_after', { y: extra.simYears }) + '</th>' + names.map(function (n, i) { return '<th scope="col">' + n + '<small>' + C.pct(val('sim', keys[i])) + ' ' + t('perYear') + '</small></th>'; }).join('') + '</tr></thead><tbody>'
      + tr(t('s_pnw'), function (r) { return '<b>' + M(r.final.netWorth) + '</b>'; }) + tr(t('s_real'), function (r) { return M(r.final.real); }) + tr(t('s_capEnd'), function (r) { return M(r.final.capital); })
      + tr(t('s_added'), function (r) { return M(r.final.cumAdditions); }) + tr(t('s_growth'), function (r) { return M(r.final.cumReturn); }) + tr(t('s_dists'), function (r) { return M(r.final.cumDistributions); })
      + tr(t('s_otherEnd'), function (r) { return M(r.final.other); }) + tr(t('s_expEnd'), function (r) { return M(r.final.expenditure); }) + tr(t('s_expCum'), function (r) { return M(r.final.cumExpenditure); }) + '</tbody>';
    var notes = [t('s_note')];
    if (cap > nw) notes.push(t('s_capClamp'));
    runs.forEach(function (r, i) { if (r.exhaustedYear) notes.push(t('s_exhaust', { n: names[i], y: r.exhaustedYear })); });
    $('#simNote').innerHTML = notes.join(' ');
  };
  function initSim() {
    simBuilt = true;
    $('#simYears').innerHTML = [5, 10, 15, 20, 30].map(function (y) { return '<button type="button" data-y="' + y + '" aria-pressed="' + (y === extra.simYears) + '">' + y + '</button>'; }).join('');
    recalc.sim();
  }

  /* ================= 13 assessment ================= */
  var quiz = { i: 0, a: DATA.questions.map(function () { return null; }), done: false };
  function quizResult() { return C.assessment(quiz.a, DATA.dims); }
  function renderQuiz() {
    var host = $('#quiz'), n = DATA.questions.length;
    if (!quiz.done) {
      var q = DATA.questions[quiz.i];
      host.innerHTML = '<div class="q-top"><span>' + t('q_of', { a: quiz.i + 1, b: n }) + '</span><div class="q-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + quiz.i + '"><i style="width:' + (quiz.i / n * 100) + '%"></i></div></div>'
        + '<h3 class="q-q" id="qQ" tabindex="-1">' + L(q) + '</h3><div class="q-a" role="group" aria-labelledby="qQ">' + DATA.answers.map(function (a) { return '<button type="button" data-a="' + a.id + '" aria-pressed="' + (quiz.a[quiz.i] === a.id) + '">' + L(a.t) + '</button>'; }).join('') + '</div>'
        + '<div class="q-nav"><button type="button" class="lnk" data-q="back"' + (quiz.i === 0 ? ' disabled' : '') + '>' + t('q_back') + '</button>' + (quiz.a[quiz.i] ? '<button type="button" class="lnk" data-q="next">' + (quiz.i === n - 1 ? t('q_see') : t('q_next')) + '</button>' : '') + '</div>';
      return;
    }
    var r = quizResult(), CIR = 2 * Math.PI * 52, dims = r.dims.slice().sort(function (a, b) { return a.score - b.score; }), pri = dims.filter(function (d) { return d.score < 100; }).slice(0, 3);
    function dimOf(id) { return DATA.dims.filter(function (d) { return d.id === id; })[0]; }
    host.innerHTML = '<div class="q-res"><div class="q-score"><svg viewBox="0 0 120 120" role="img" aria-label="' + esc(t('q_score') + ' ' + r.score + ' / 100') + '"><circle class="tr" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="' + (r.score / 100 * CIR).toFixed(1) + ' ' + CIR.toFixed(1) + '" transform="rotate(-90 60 60)"/><text x="60" y="64" text-anchor="middle" class="sv">' + r.score + '</text><text x="60" y="82" text-anchor="middle" class="sk">/ 100</text></svg>'
      + '<div><h3 tabindex="-1" id="qR">' + t('q_resH') + '</h3><p>' + t(r.score >= 80 ? 'q_hi' : r.score >= 50 ? 'q_mid' : 'q_lo') + '</p></div></div>'
      + '<div class="q-dims">' + r.dims.map(function (d) { return '<div class="hb a"><span class="l">' + L(dimOf(d.id).name) + '</span><span class="tr"><i style="--w:' + d.score + '%"></i></span><b class="num">' + d.score + '</b></div>'; }).join('') + '</div>'
      + (r.gaps.length ? '<div class="q-gap">' + badge('watch', t('q_gapH', { n: r.gaps.length })) + '<p>' + t('q_gapP') + '</p><ul>' + r.gaps.map(function (k) { return '<li>' + L(DATA.questions[k]) + '</li>'; }).join('') + '</ul></div>' : '')
      + (pri.length ? '<h4>' + t('q_priH') + '</h4><ol class="q-pri">' + pri.map(function (d) { var x = dimOf(d.id); return '<li><b>' + L(x.name) + '</b><span>' + L(x.advice) + '</span></li>'; }).join('') + '</ol>' : '<p>' + t('q_allGood') + '</p>')
      + '<p class="note">' + t('q_disc') + '</p><div class="q-cta"><a class="btn solid" href="#consult">' + t('q_cta') + '</a><button type="button" class="btn line" data-q="save">' + t('q_save') + '</button><button type="button" class="lnk" data-q="again">' + t('q_again') + '</button></div></div>';
  }
  function quizSummary() {
    var r = quizResult(), nl = '\r\n', s = t('q_sumTitle') + nl + t('q_sumSub') + nl + nl + t('q_score') + ': ' + r.score + ' / 100' + nl + nl;
    r.dims.forEach(function (d) { var x = DATA.dims.filter(function (y) { return y.id === d.id; })[0]; s += L(x.name) + ': ' + d.score + ' / 100' + nl; });
    s += nl; DATA.questions.forEach(function (q, i) { var a = DATA.answers.filter(function (y) { return y.id === quiz.a[i]; })[0]; s += (i + 1) + '. ' + L(q) + nl + '   ' + L(a.t) + nl; });
    return s + nl + t('q_disc').replace(/<[^>]+>/g, '') + nl + 'Awraq Capital · awraqcapital.com · ' + EMAIL + nl;
  }
  function initQuiz() {
    renderQuiz();
    $('#quiz').addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]'), q = e.target.closest('[data-q]'), n = DATA.questions.length, focus = null;
      if (a) { quiz.a[quiz.i] = a.getAttribute('data-a'); if (quiz.i < n - 1) quiz.i++; else quiz.done = true; focus = quiz.done ? '#qR' : '#qQ'; }
      else if (q) {
        var k = q.getAttribute('data-q');
        if (k === 'back') { quiz.i = Math.max(0, quiz.i - 1); focus = '#qQ'; }
        else if (k === 'next') { if (quiz.i < n - 1) quiz.i++; else quiz.done = true; focus = quiz.done ? '#qR' : '#qQ'; }
        else if (k === 'again') { quiz = { i: 0, a: DATA.questions.map(function () { return null; }), done: false }; focus = '#qQ'; }
        else if (k === 'save') {
          try { var b = new Blob(['﻿' + quizSummary()], { type: 'text/plain;charset=utf-8' }), u = URL.createObjectURL(b), l = D.createElement('a'); l.href = u; l.download = 'awraq-family-wealth-assessment.txt'; D.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); } catch (x) { }
          return;
        } else return;
      } else return;
      renderQuiz(); var f = focus && $(focus); if (f) f.focus({ preventScroll: true });
    });
  }

  /* ================= 17 consultation form ================= */
  function initForm() {
    var form = $('#cForm'), stEl = $('#cState');
    function setErr(id, msg) { var inp = $('#' + id), e = $('#' + id + 'E'); e.textContent = msg || ''; if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); if (msg) inp.setAttribute('aria-describedby', id + 'E'); return !msg; }
    function check() {
      var name = $('#cName').value.trim(), em = $('#cEmail').value.trim(), ph = $('#cPhone').value.trim(), digits = ph.replace(/\D/g, '');
      var ok = [setErr('cName', name.length < 2 ? t('e_name') : ''), setErr('cEmail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) ? '' : t('e_email')),
        setErr('cPhone', digits.length >= 6 && digits.length <= 15 && /^[\d\s()+\-.]+$/.test(ph) ? '' : t('e_phone')), setErr('cOk', $('#cOk').checked ? '' : t('e_consent'))];
      return ok.every(Boolean);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); stEl.hidden = true;
      if (!check()) { var bad = $('[aria-invalid=true]', form); if (bad) bad.focus(); stEl.hidden = false; stEl.className = 'form-state bad'; stEl.textContent = t('e_fix'); return; }
      var method = ($('input[name=method]:checked', form) || {}).value || 'Email', nl = '\r\n';
      var body = 'Private consultation request – awraqcapital.com/family-wealth' + nl + nl + 'Name: ' + $('#cName').value.trim() + nl + 'Email: ' + $('#cEmail').value.trim() + nl + 'Telephone: ' + ($('#cCode').value + ' ' + $('#cPhone').value.trim()).trim() + nl
        + 'Preferred contact: ' + method + nl + 'Area of interest: ' + $('#cArea').value + nl + 'Page language: ' + (isAr() ? 'Arabic' : 'English') + nl + nl + ($('#cMsg').value.trim() ? 'Message:' + nl + $('#cMsg').value.trim() + nl : '');
      var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Private consultation request – Family Wealth Architecture') + '&body=' + encodeURIComponent(body);
      stEl.hidden = false; stEl.className = 'form-state ok';
      stEl.innerHTML = '<b>' + t('m_h') + '</b><p>' + t('m_p', { e: '<a href="mailto:' + EMAIL + '" dir="ltr">' + EMAIL + '</a>' }) + '</p><button type="button" class="lnk" id="cCopy">' + t('m_copy') + '</button><span id="cCopied" role="status"></span>';
      $('#cCopy').onclick = function () {
        var done = function (ok) { $('#cCopied').textContent = ok ? t('m_copied') : t('m_copyFail'); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(body).then(function () { done(true); }, function () { done(false); }); else done(false);
      };
      W.location.href = href;
    });
    form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid') === 'true') check(); });
  }

  /* ================= navigation, reveals, tooltips ================= */
  function initNav() {
    var nav = $('#nav'), prog = $('#prog'), links = $$('#secLinks a'), secs = links.map(function (a) { return $(a.getAttribute('href')); }), sun = $('.h-sun'), art = $('.hero-art'), tick = false;
    function onScroll() {
      tick = false; var y = W.pageYOffset, h = D.documentElement.scrollHeight - W.innerHeight;
      nav.classList.toggle('solid', y > 40); prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
      var cur = -1, line = W.innerHeight * .4; secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) cur = i; });
      var man = $('#manifesto'); if (man && man.getBoundingClientRect().top <= line) cur = -1;
      links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (!RM && y < W.innerHeight * 1.2) { if (art) art.style.transform = 'translate3d(0,' + (y * .14).toFixed(1) + 'px,0)'; if (sun) sun.style.transform = 'translate(0,' + (y * -.06).toFixed(1) + 'px)'; }
    }
    W.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    var btn = $('#secBtn'), box = $('#secLinks');
    function close() { box.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () { var o = !box.classList.contains('open'); box.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); });
    box.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); CH.tip.hide(); } });
    D.addEventListener('click', function (e) { if (!e.target.closest('#secBtn') && !e.target.closest('#secLinks')) close(); });
  }
  function initReveal() {
    var els = $$('[data-r]');
    if (!('IntersectionObserver' in W)) { els.forEach(function (e) { e.classList.add('on'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    els.forEach(function (e) { io.observe(e); });
    var tl = $('#tl'); if (tl) new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { tl.classList.add('on'); o.disconnect(); } }, { threshold: .25 }).observe(tl);
  }
  function initTips() {
    function show(e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (!el) return; var r = el.getBoundingClientRect(); el.setAttribute('aria-describedby', 'tip'); CH.tip.show(esc(el.getAttribute('data-tip')), r.left + r.width / 2, r.top); }
    function hide(e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) { el.removeAttribute('aria-describedby'); CH.tip.hide(); } }
    D.addEventListener('mouseover', show); D.addEventListener('focusin', show); D.addEventListener('mouseout', hide); D.addEventListener('focusout', hide);
    W.addEventListener('scroll', CH.tip.hide, { passive: true });
  }
  function lazy(sel, fn) {
    var el = $(sel); if (!el) return;
    if (!('IntersectionObserver' in W)) { fn(); return; }
    new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: '700px 0px' }).observe(el);
  }

  /* ================= language ================= */
  function applyLang() {
    var ar = isAr();
    root.lang = lang; root.dir = ar ? 'rtl' : 'ltr';
    if (lang !== shown) { $$('[data-en]').forEach(function (el) { el.innerHTML = el.getAttribute(ar ? 'data-ar' : 'data-en'); }); shown = lang; }
    var b = $('#langBtn'); b.textContent = ar ? 'English' : 'العربية'; b.setAttribute('lang', ar ? 'en' : 'ar');
    D.title = t('title');
    $$('[aria-label]').forEach(function (el) { if (el.__al === undefined) el.__al = el.getAttribute('aria-label'); var m = DATA.AL[el.__al]; if (m) el.setAttribute('aria-label', ar ? m : el.__al); });
    var cs = $('#cState'); if (cs) cs.hidden = true;
    Object.keys(FIELDS).forEach(buildFields);
    renderCmp(); renderArch(); renderArms(); renderGrad(); renderQuiz(); renderDash();
    if (simBuilt) initSim();
    ['op', 'ind', 'gen', 'lev'].forEach(function (k) { recalc[k](); });
    syncSeg('#levType', 't', extra.levType);
  }

  /* ================= start ================= */
  function init() {
    Object.keys(FIELDS).forEach(buildFields);
    initNav(); initReveal(); initTips(); initCmp(); initArch(); initArms(); initGrad(); initQuiz(); initForm();
    ['op', 'ind', 'gen', 'lev'].forEach(function (k) { recalc[k](); });
    lazy('#dashboard', initDash); lazy('#simulator', initSim);
    D.addEventListener('click', function (e) {
      var r = e.target.closest('[data-reset]'); if (r) { resetStore(r.getAttribute('data-reset')); return; }
      var b = e.target.closest('#levType button'); if (b) { extra.levType = b.getAttribute('data-t'); syncSeg('#levType', 't', extra.levType); recalc.lev(); return; }
      b = e.target.closest('#simYears button'); if (b) { extra.simYears = +b.getAttribute('data-y'); syncSeg('#simYears', 'y', extra.simYears); recalc.sim(); return; }
      b = e.target.closest('#indYears button'); if (b) { extra.indYears = +b.getAttribute('data-y'); syncSeg('#indYears', 'y', extra.indYears); drawInd(); return; }
      var c = e.target.closest('#ringCtl li'); if (c) $('#ringFig').setAttribute('data-hl', c.getAttribute('data-c'));
    });
    var ctl = $('#ringCtl');
    ['mouseover', 'focusin'].forEach(function (ev) { ctl.addEventListener(ev, function (e) { var c = e.target.closest('li'); if (c) $('#ringFig').setAttribute('data-hl', c.getAttribute('data-c')); }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { ctl.addEventListener(ev, function () { $('#ringFig').removeAttribute('data-hl'); }); });
    $('#langBtn').addEventListener('click', function () { lang = isAr() ? 'en' : 'ar'; try { localStorage.setItem('awraq-lang', lang); } catch (e) { } applyLang(); });
    if (lang !== 'en') applyLang(); else D.title = t('title');
    var lastW = W.innerWidth, rz;
    W.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (W.innerWidth === lastW) return; lastW = W.innerWidth; drawInd(); renderDash(); recalc.sim(); }, 180); });
    root.classList.add('fw-ready');
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();
