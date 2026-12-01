/* Awraq Capital — Family Wealth Architecture: small SVG chart helpers (no library).
   Every chart is drawn at the pixel width of its container, can be read with the keyboard
   (focus the chart, then use the arrow keys) and has a table alternative built by app.js.
   Time always runs left to right, in English and in Arabic. */
(function (root) {
  'use strict';
  var D = document;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function f(n) { return Math.round(n * 10) / 10; }
  function nice(v) { if (!(v > 0)) return 1; var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  function ticks(min, max, n) {
    if (!(max > min)) max = min + 1;
    var step = nice((max - min) / (n || 4)), lo = Math.floor(min / step + 1e-9) * step, hi = Math.ceil(max / step - 1e-9) * step, out = [];
    for (var v = lo; v <= hi + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  }
  function width(el) { return Math.max(280, Math.round(el.clientWidth || 640)); }

  /* ---- tooltip shared by charts and by [data-tip] elements ---- */
  var tipEl;
  var tip = {
    show: function (html, x, y) {
      tipEl = tipEl || D.getElementById('tip'); if (!tipEl) return;
      tipEl.innerHTML = html; tipEl.hidden = false;
      var w = tipEl.offsetWidth, h = tipEl.offsetHeight, vw = D.documentElement.clientWidth;
      var left = Math.max(8, Math.min(vw - w - 8, x - w / 2)), top = y - h - 14; if (top < 8) top = y + 18;
      tipEl.style.left = left + 'px'; tipEl.style.top = top + 'px';
    },
    hide: function () { if (tipEl) tipEl.hidden = true; }
  };

  /* pointer + keyboard cursor over n columns */
  function interact(svg, n, xOf, yTop, yBot, html) {
    var idx = -1, cur = svg.querySelector('.cur');
    function set(i, viaKey) {
      idx = Math.max(0, Math.min(n - 1, i));
      var x = xOf(idx); cur.setAttribute('x1', x); cur.setAttribute('x2', x); cur.style.opacity = 1;
      [].forEach.call(svg.querySelectorAll('[data-i]'), function (d) { d.classList.toggle('on', +d.getAttribute('data-i') === idx); });
      var r = svg.getBoundingClientRect(), sx = r.width / svg.viewBox.baseVal.width;
      tip.show(html(idx), r.left + x * sx, r.top + yTop * sx + (viaKey ? 0 : 6));
    }
    function off() { idx = -1; cur.style.opacity = 0; tip.hide(); [].forEach.call(svg.querySelectorAll('[data-i].on'), function (d) { d.classList.remove('on'); }); }
    svg.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * svg.viewBox.baseVal.width, best = 0, bd = 1e9;
      for (var i = 0; i < n; i++) { var d = Math.abs(xOf(i) - x); if (d < bd) { bd = d; best = i; } }
      set(best);
    });
    svg.addEventListener('pointerleave', off);
    svg.addEventListener('blur', off);
    svg.addEventListener('focus', function () { if (idx < 0) set(n - 1, true); });
    svg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); set(idx < 0 ? 0 : idx + 1, true); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); set(idx < 0 ? n - 1 : idx - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); set(0, true); } else if (e.key === 'End') { e.preventDefault(); set(n - 1, true); }
      else if (e.key === 'Escape') off();
    });
  }
  function legend(items) {
    return '<ul class="lg">' + items.map(function (s) { return '<li><i class="sw ' + s.cls + (s.line ? ' ln' : '') + '"></i>' + esc(s.name) + '</li>'; }).join('') + '</ul>';
  }
  function tipHTML(title, rows) {
    return '<b>' + esc(title) + '</b>' + rows.map(function (r) { return '<span><i class="sw ' + r.cls + '"></i>' + esc(r.name) + '<em>' + esc(r.v) + '</em></span>'; }).join('');
  }

  /* ---- multi-line chart ---- */
  function line(el, o) {
    var W = width(el), H = o.h || 300, m = { l: 62, r: 14, t: 12, b: 28 }, n = o.labels.length;
    var all = []; o.series.forEach(function (s) { all = all.concat(s.values); }); if (o.ref) all.push(o.ref.v);
    var lo = Math.min(0, Math.min.apply(null, all)), hi = Math.max.apply(null, all); if (!(hi > lo)) hi = lo + 1;
    var tk = ticks(lo, hi, 4); lo = tk[0]; hi = tk[tk.length - 1];
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    function X(i) { return m.l + (n > 1 ? i / (n - 1) : .5) * iw; }
    function Y(v) { return m.t + (1 - (v - lo) / (hi - lo)) * ih; }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" tabindex="0" aria-label="' + esc(o.label || '') + '" direction="ltr">';
    tk.forEach(function (v) { s += '<line class="grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + f(Y(v)) + '" y2="' + f(Y(v)) + '"/><text class="ax" x="' + (m.l - 8) + '" y="' + f(Y(v) + 4) + '" text-anchor="end">' + esc(o.fmt(v)) + '</text>'; });
    var every = Math.ceil(n / Math.max(2, Math.floor(iw / 56)));
    o.labels.forEach(function (lb, i) { if (i % every === 0 || i === n - 1 && (n - 1) % every > every / 2) s += '<text class="ax" x="' + f(X(i)) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(lb) + '</text>'; });
    if (o.ref) s += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + f(Y(o.ref.v)) + '" y2="' + f(Y(o.ref.v)) + '"/>';
    o.series.forEach(function (sr) {
      var p = sr.values.map(function (v, i) { return f(X(i)) + ',' + f(Y(v)); }).join(' ');
      if (sr.area) s += '<polygon class="area ' + sr.cls + '" points="' + f(X(0)) + ',' + f(Y(lo)) + ' ' + p + ' ' + f(X(n - 1)) + ',' + f(Y(lo)) + '"/>';
      s += '<polyline class="ln ' + sr.cls + '" points="' + p + '"/>';
      sr.values.forEach(function (v, i) { s += '<circle class="dot ' + sr.cls + '" data-i="' + i + '" cx="' + f(X(i)) + '" cy="' + f(Y(v)) + '" r="4"/>'; });
    });
    s += '<line class="cur" y1="' + m.t + '" y2="' + (H - m.b) + '" x1="0" x2="0"/></svg>';
    el.innerHTML = legend(o.series.map(function (x) { return { name: x.name, cls: x.cls, line: 1 }; }).concat(o.ref ? [{ name: o.ref.name, cls: 'refsw', line: 1 }] : [])) + s;
    interact(el.querySelector('svg'), n, X, m.t, H - m.b, function (i) {
      return tipHTML(o.title ? o.title(i) : o.labels[i], o.series.map(function (x) { return { name: x.name, cls: x.cls, v: o.fmt(x.values[i], 1) }; }));
    });
  }

  /* ---- stacked columns, positive and negative, with optional balance line and threshold ---- */
  function bars(el, o) {
    var W = width(el), H = o.h || 300, m = { l: 62, r: 14, t: 12, b: 28 }, n = o.labels.length, pos = o.pos || [], neg = o.neg || [];
    var up = [], dn = [];
    for (var i = 0; i < n; i++) { var a = 0, b = 0; pos.forEach(function (p) { a += p.values[i]; }); neg.forEach(function (p) { b += p.values[i]; }); up.push(a); dn.push(b); }
    var hi = Math.max.apply(null, up.concat(o.line ? o.line.values : [], o.threshold ? [o.threshold.v] : [])), lo = -Math.max.apply(null, dn.concat([0]));
    var tk = ticks(lo, hi, 4); lo = tk[0]; hi = tk[tk.length - 1];
    var iw = W - m.l - m.r, ih = H - m.t - m.b, bw = Math.min(46, iw / n * .62);
    function X(i) { return m.l + (i + .5) / n * iw; }
    function Y(v) { return m.t + (1 - (v - lo) / (hi - lo)) * ih; }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" tabindex="0" aria-label="' + esc(o.label || '') + '" direction="ltr">';
    tk.forEach(function (v) { s += '<line class="grid' + (v === 0 ? ' zero' : '') + '" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + f(Y(v)) + '" y2="' + f(Y(v)) + '"/><text class="ax" x="' + (m.l - 8) + '" y="' + f(Y(v) + 4) + '" text-anchor="end">' + esc(o.fmt(v)) + '</text>'; });
    var every = Math.ceil(n / Math.max(2, Math.floor(iw / 44)));
    for (i = 0; i < n; i++) {
      if (i % every === 0) s += '<text class="ax" x="' + f(X(i)) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(o.labels[i]) + '</text>';
      var acc = 0; pos.forEach(function (p) { var v = p.values[i]; if (v > 0) s += '<rect class="bar ' + p.cls + '" data-i="' + i + '" x="' + f(X(i) - bw / 2) + '" width="' + f(bw) + '" y="' + f(Y(acc + v)) + '" height="' + f(Math.max(.5, Y(acc) - Y(acc + v))) + '"/>'; acc += v; });
      acc = 0; neg.forEach(function (p) { var v = p.values[i]; if (v > 0) s += '<rect class="bar ' + p.cls + '" data-i="' + i + '" x="' + f(X(i) - bw / 2) + '" width="' + f(bw) + '" y="' + f(Y(-acc)) + '" height="' + f(Math.max(.5, Y(-acc - v) - Y(-acc))) + '"/>'; acc += v; });
    }
    if (o.threshold) s += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + f(Y(o.threshold.v)) + '" y2="' + f(Y(o.threshold.v)) + '"/>';
    if (o.line) {
      s += '<polyline class="ln ' + o.line.cls + '" points="' + o.line.values.map(function (v, k) { return f(X(k)) + ',' + f(Y(v)); }).join(' ') + '"/>';
      o.line.values.forEach(function (v, k) { s += '<circle class="dot show ' + o.line.cls + (o.threshold && v < o.threshold.v ? ' warn' : '') + '" data-i="' + k + '" cx="' + f(X(k)) + '" cy="' + f(Y(v)) + '" r="' + (o.threshold && v < o.threshold.v ? 5 : 3) + '"/>'; });
    }
    s += '<line class="cur" y1="' + m.t + '" y2="' + (H - m.b) + '" x1="0" x2="0"/></svg>';
    var lg = pos.concat(neg).map(function (x) { return { name: x.name, cls: x.cls }; });
    if (o.line) lg.push({ name: o.line.name, cls: o.line.cls, line: 1 });
    if (o.threshold) lg.push({ name: o.threshold.name, cls: 'refsw', line: 1 });
    el.innerHTML = legend(lg) + s;
    interact(el.querySelector('svg'), n, X, m.t, H - m.b, function (k) {
      var rows = pos.map(function (x) { return { name: x.name, cls: x.cls, v: o.fmt(x.values[k], 1) }; })
        .concat(neg.map(function (x) { return { name: x.name, cls: x.cls, v: o.fmt(-x.values[k], 1) }; }));
      if (o.line) rows.push({ name: o.line.name, cls: o.line.cls, v: o.fmt(o.line.values[k], 1) });
      return tipHTML(o.title ? o.title(k) : o.labels[k], rows);
    });
  }

  /* ---- waterfall (bridge) ---- */
  function waterfall(el, o) {
    var W = width(el), H = o.h || 280, m = { l: 14, r: 14, t: 26, b: 44 }, n = o.items.length, run = 0, segs = [];
    o.items.forEach(function (it) { if (it.total) { segs.push([0, it.v]); run = it.v; } else { segs.push([run, run + it.v]); run += it.v; } });
    var hi = Math.max.apply(null, segs.map(function (x) { return Math.max(x[0], x[1]); })), lo = Math.min.apply(null, segs.map(function (x) { return Math.min(x[0], x[1]); }));
    lo = Math.max(0, lo - (hi - lo) * 1.1);                                   /* zoom on the movement, base still shown as broken */
    var iw = W - m.l - m.r, ih = H - m.t - m.b, bw = Math.min(74, iw / n * .6);
    function X(i) { return m.l + (i + .5) / n * iw; }
    function Y(v) { return m.t + (1 - (Math.max(v, lo) - lo) / (hi - lo)) * ih; }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(o.label || '') + '">';
    s += '<line class="grid zero" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
    o.items.forEach(function (it, i) {
      var a = segs[i][0], b = segs[i][1], top = Y(Math.max(a, b)), bot = Y(Math.min(a, b));
      var cls = it.total ? 'tot' : it.v >= 0 ? 'up' : 'down';
      s += '<rect class="wf ' + cls + '" x="' + f(X(i) - bw / 2) + '" width="' + f(bw) + '" y="' + f(top) + '" height="' + f(Math.max(2, bot - top)) + '"><title>' + esc(it.name.replace('\n', ' ') + ': ' + o.fmt(it.v, !it.total)) + '</title></rect>';
      if (it.total && lo > 0) s += '<path class="brk" d="M' + f(X(i) - bw / 2 - 3) + ' ' + f(H - m.b - 10) + 'l' + f(bw / 2 + 3) + ' -5 l' + f(bw / 2 + 3) + ' 5"/>';
      if (i < n - 1) s += '<line class="link" x1="' + f(X(i) + bw / 2) + '" x2="' + f(X(i + 1) - bw / 2) + '" y1="' + f(Y(b)) + '" y2="' + f(Y(b)) + '"/>';
      s += '<text class="val" x="' + f(X(i)) + '" y="' + f(top - 7) + '" text-anchor="middle">' + esc(o.fmt(it.v, !it.total)) + '</text>';
      it.name.split('\n').forEach(function (ln, k) { s += '<text class="ax" x="' + f(X(i)) + '" y="' + (H - m.b + 16 + k * 13) + '" text-anchor="middle">' + esc(ln) + '</text>'; });
    });
    el.innerHTML = s + '</svg>';
  }

  /* ---- donut with selectable parts ---- */
  function donut(el, o) {
    var R = 70, CIR = 2 * Math.PI * R, tot = o.parts.reduce(function (a, p) { return a + p.v; }, 0) || 1, off = 0;
    var s = '<svg class="donut" viewBox="0 0 200 200" role="img" aria-label="' + esc(o.label || '') + '"><g transform="rotate(-90 100 100)">';
    o.parts.forEach(function (p, i) {
      var len = p.v / tot * CIR;
      s += '<circle class="seg ' + p.cls + (o.active === i ? ' on' : '') + '" data-p="' + i + '" cx="100" cy="100" r="' + R + '" stroke-dasharray="' + f(Math.max(0, len - 2)) + ' ' + f(CIR - len + 2) + '" stroke-dashoffset="' + f(-off) + '"/>';
      off += len;
    });
    s += '</g><text class="dc-k" x="100" y="92" text-anchor="middle">' + esc(o.center.k) + '</text><text class="dc-v" x="100" y="116" text-anchor="middle">' + esc(o.center.v) + '</text></svg>';
    s += '<div class="dparts">' + o.parts.map(function (p, i) {
      return '<button type="button" class="dpart' + (o.active === i ? ' on' : '') + '" data-p="' + i + '" aria-pressed="' + (o.active === i) + '"><i class="sw ' + p.cls + '"></i><span>' + esc(p.name) + '</span><b>' + esc(o.fmt(p.v)) + '</b><em>' + (p.v / tot * 100).toFixed(0) + '%</em></button>';
    }).join('') + '</div>';
    el.innerHTML = s;
    el.onclick = function (e) { var b = e.target.closest('[data-p]'); if (b && o.onPick) o.onPick(+b.getAttribute('data-p')); };
  }

  root.FWCharts = { line: line, bars: bars, waterfall: waterfall, donut: donut, tip: tip, esc: esc };
})(window);
