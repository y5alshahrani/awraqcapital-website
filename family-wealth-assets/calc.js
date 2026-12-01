/* Awraq Capital — Family Wealth Architecture: financial calculation utilities.
   Pure functions, no DOM. Used by the page (window.FWCalc) and by calc.test.js (Node).
   Every function accepts untrusted input and never returns NaN or Infinity:
   a ratio that cannot be computed is returned as null and shown as "–" on the page. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FWCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var MAX = 1e15;

  /* ---------- input hygiene ---------- */
  function num(v, d) {
    if (d === undefined) d = 0;
    if (typeof v === 'string') { v = v.replace(/[,\s٬]/g, '').replace(/٫/g, '.'); if (v === '') return d; }
    if (v === null || v === undefined || typeof v === 'boolean') return d;
    v = Number(v);
    if (!isFinite(v)) return d;
    return Math.max(-MAX, Math.min(MAX, v));
  }
  function pos(v, d) { return Math.max(0, num(v, d)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function div(a, b) { if (!isFinite(a) || !isFinite(b) || b === 0) return null; var r = a / b; return isFinite(r) ? r : null; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- formatting ---------- */
  var CUR = { SAR: { en: 'SAR', ar: 'ريال', rate: 1 }, USD: { en: 'USD', ar: 'دولار', rate: 3.75 } };  /* SAR is pegged at 3.75 per USD */
  function trim(v, dp) { var s = v.toFixed(dp); if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; }
  function money(v, lang, cur) {
    if (v === null || v === undefined || !isFinite(v)) return '–';
    var c = CUR[cur] || CUR.SAR, x = v / c.rate, a = Math.abs(x), sign = x < 0 ? '−' : '', s, u;
    if (a >= 999.95e9) { s = trim(a / 1e12, 2); u = ['T', 'تريليون']; }
    else if (a >= 999.95e6) { s = trim(a / 1e9, 2); u = ['B', 'مليار']; }
    else if (a >= 999.5e3) { s = trim(a / 1e6, a >= 99.95e6 ? 1 : 2); u = ['M', 'مليون']; }
    else if (a >= 1e3) { s = trim(a / 1e3, 0); u = ['K', 'ألف']; }
    else { s = trim(a, 0); u = ['', '']; }
    if (lang === 'ar') return sign + s + (u[1] ? ' ' + u[1] : '') + ' ' + c.ar;
    return sign + c.en + ' ' + s + u[0];
  }
  function mult(v) { return (v === null || v === undefined || !isFinite(v)) ? '–' : v.toFixed(2) + 'x'; }
  function pct(v, dp) { return (v === null || v === undefined || !isFinite(v)) ? '–' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(dp === undefined ? 1 : dp) + '%'; }

  /* ---------- Family Financial Independence Ratio ---------- */
  var BANDS = [1, 1.25, 1.5];
  function classify(ratio) {
    if (ratio === null || ratio === undefined || !isFinite(ratio)) return 'na';
    var r = ratio + 1e-9;
    return r < 1 ? 'dependent' : r < 1.25 ? 'basic' : r < 1.5 ? 'preferred' : 'strong';
  }
  /* All money in SAR. yieldPct, growthPct in percent. actualIncome: null/'' = not provided. */
  function independence(i) {
    var ess = pos(i.essential), disc = pos(i.discretionary), sup = pos(i.support), ch = pos(i.charity);
    var assets = pos(i.assets), y = clamp(num(i.yieldPct), 0, 100) / 100, target = clamp(num(i.target, 1.25), 0, 10);
    var g = clamp(num(i.growthPct), -50, 100) / 100;
    var hasActual = !(i.actualIncome === null || i.actualIncome === undefined || i.actualIncome === '') && isFinite(Number(String(i.actualIncome).replace(/,/g, '')));
    var exp = ess + disc + sup + ch;
    var targetIncome = exp * target;
    var required = div(targetIncome, y);
    var estIncome = assets * y;
    var income = hasActual ? pos(i.actualIncome) : estIncome;
    var coverage = div(income, exp);
    var additional = required === null ? null : Math.max(0, required - assets);
    var completion = required === null ? null : required === 0 ? 1 : clamp(assets / required, 0, 1);
    var o = {
      expenditure: exp, targetIncome: targetIncome, requiredAssets: required, existingAssets: assets,
      additionalAssets: additional, estimatedIncome: estIncome, currentIncome: income, basis: hasActual ? 'actual' : 'estimated',
      coverage: coverage, band: classify(coverage), surplus: income - exp, completion: completion,
      incomeShortfall: null, capitalToClose: null, impliedYield: null, yieldIsZero: y === 0
    };
    if (hasActual) {
      o.incomeShortfall = Math.max(0, targetIncome - income);
      o.capitalToClose = div(o.incomeShortfall, y);
      o.impliedYield = div(income, assets);
    }
    return o;
  }
  /* Required passive income and protected assets as family expenditure grows (year 0 = today). */
  function projection(i, years) {
    var base = independence(i), g = clamp(num(i.growthPct), -50, 100) / 100, y = clamp(num(i.yieldPct), 0, 100) / 100;
    var target = clamp(num(i.target, 1.25), 0, 10), out = [];
    years = clamp(Math.round(num(years, 10)), 1, 50);
    for (var t = 0; t <= years; t++) {
      var e = base.expenditure * Math.pow(1 + g, t), need = e * target;
      out.push({ year: t, expenditure: e, requiredIncome: need, requiredAssets: div(need, y), currentIncome: base.currentIncome });
    }
    return out;
  }
  /* Protected capital needed to carry one permanent annual obligation. */
  function obligationCapital(annual, yieldPct, target) {
    return div(pos(annual) * clamp(num(target, 1.25), 0, 10), clamp(num(yieldPct), 0, 100) / 100);
  }

  /* ---------- Income Engine operating health ---------- */
  var OP = { reserveMin: 3, reserveMax: 6, growth: 7, recMax: 120, payMin: 60, payMax: 120 };
  function operatingHealth(i) {
    var opex = pos(i.opex), cash = pos(i.cash), rev = num(i.revenueGrowth), eb = num(i.ebitdaGrowth);
    var debt = pos(i.debt), rec = pos(i.receivableDays), pay = pos(i.payableDays);
    var months = div(cash, opex);
    function growth(g) { return g >= OP.growth ? 'ok' : g >= 0 ? 'watch' : 'risk'; }
    return {
      months: months,
      reserveStatus: months === null ? 'na' : months < 1.5 ? 'risk' : months < OP.reserveMin ? 'watch' : months <= OP.reserveMax ? 'ok' : 'info',
      reserveShortfall: Math.max(0, OP.reserveMin * opex - cash),
      reserveExcess: Math.max(0, cash - OP.reserveMax * opex),
      reserveFill: months === null ? 0 : clamp(months / OP.reserveMin, 0, 1),
      revenueGap: rev - OP.growth, revenueStatus: growth(rev),
      ebitdaGap: eb - OP.growth, ebitdaStatus: growth(eb),
      debt: debt, netDebt: debt - cash, debtStatus: debt === 0 ? 'ok' : debt <= cash ? 'watch' : 'risk',
      receivableStatus: rec <= OP.recMax ? 'ok' : rec <= 180 ? 'watch' : 'risk',
      payableStatus: pay < OP.payMin ? 'info' : pay <= OP.payMax ? 'ok' : 'watch',
      fundingGapDays: rec - pay
    };
  }

  /* ---------- Leverage simulator ---------- */
  /* Level annual payment on an amortizing facility; years <= 0 means interest-only. */
  function annualDebtService(debt, ratePct, years) {
    debt = pos(debt); var r = clamp(num(ratePct), 0, 100) / 100; years = pos(years);
    if (debt === 0) return 0;
    if (years === 0) return debt * r;
    if (r === 0) return debt / years;
    return debt * r / (1 - Math.pow(1 + r, -years));
  }
  function leverage(i) {
    var value = pos(i.value), ltv = clamp(num(i.ltvPct), 0, 100) / 100, noiY = clamp(num(i.noiYieldPct), 0, 100) / 100;
    var rate = clamp(num(i.ratePct), 0, 100), years = pos(i.amortYears);
    var vs = clamp(num(i.valueStressPct), 0, 100) / 100, is = clamp(num(i.incomeStressPct), 0, 100) / 100;
    var debt = value * ltv, equity = value - debt;
    var noi = value * noiY * (1 - is);
    var interest = debt * rate / 100;
    var ds = annualDebtService(debt, rate, years);
    var stressedValue = value * (1 - vs), remaining = stressedValue - debt, cf = noi - ds;
    var dscr = div(noi, ds);
    return {
      debt: debt, equity: equity, noi: noi, interest: interest, debtService: ds, principal: Math.max(0, ds - interest),
      interestOnly: years === 0, dscr: dscr, stressedValue: stressedValue, remainingEquity: remaining,
      cashFlow: cf, cashOnCash: div(cf, equity), unleveredYield: div(noi, value),
      stressedLtv: div(debt, stressedValue),
      negativeEquity: remaining < 0, coverageStatus: dscr === null ? 'na' : dscr < 1 ? 'risk' : dscr < 1.25 ? 'watch' : 'ok',
      cashDeficit: cf < 0
    };
  }
  /* Five stress cases applied on top of the visitor's own base inputs. */
  var STRESS = [
    { id: 'base', income: 0, rate: 0, value: 0 },
    { id: 'income', income: 20, rate: 0, value: 0 },
    { id: 'rate', income: 0, rate: 2, value: 0 },
    { id: 'value', income: 0, rate: 0, value: 25 },
    { id: 'combined', income: 20, rate: 2, value: 25 }
  ];
  function stressCases(i) {
    return STRESS.map(function (s) {
      var r = leverage({ value: i.value, ltvPct: i.ltvPct, noiYieldPct: i.noiYieldPct, amortYears: i.amortYears,
        ratePct: num(i.ratePct) + s.rate, valueStressPct: s.value, incomeStressPct: s.income });
      r.id = s.id; r.shock = s; return r;
    });
  }

  /* ---------- Net worth growth simulator ----------
     Convention (annual, end of year): investable capital earns its total return for the year;
     the family's distribution is then paid out of it; the new contribution is then added.
     Returns are total returns, so income is not counted again on top of them; whatever is not
     distributed stays invested. The rest of the family's wealth grows at its own rate.
     Family expenditure is reported beside the projection and is not deducted a second time:
     only the distribution leaves the invested capital. */
  function growth(i) {
    var nw = pos(i.netWorth), cap = Math.min(pos(i.capital), nw), add = pos(i.addition);
    var r = clamp(num(i.returnPct), -99, 200) / 100, dist = pos(i.distribution);
    var exp = pos(i.expenditure), eg = clamp(num(i.expenditureGrowthPct), -50, 100) / 100;
    var infl = clamp(num(i.inflationPct), -50, 100) / 100, og = clamp(num(i.otherGrowthPct), -99, 200) / 100;
    var years = clamp(Math.round(num(i.years, 10)), 1, 60);
    var other = nw - cap, cumDist = 0, cumAdd = 0, cumRet = 0, cumExp = 0, exhausted = null;
    var rows = [{ year: 0, capital: cap, other: other, netWorth: nw, real: nw, expenditure: exp, cumDistributions: 0, cumAdditions: 0, cumReturn: 0, cumExpenditure: 0 }];
    for (var t = 1; t <= years; t++) {
      var ret = cap * r, e = exp * Math.pow(1 + eg, t - 1);
      cap += ret; cumRet += ret;
      var paid = Math.min(dist, Math.max(0, cap));
      cap -= paid; cumDist += paid;
      if (paid < dist && exhausted === null) exhausted = t;
      cap += add; cumAdd += add;
      other *= (1 + og); cumExp += e;
      var total = cap + other;
      rows.push({ year: t, capital: cap, other: other, netWorth: total, real: total / Math.pow(1 + infl, t), expenditure: exp * Math.pow(1 + eg, t),
        cumDistributions: cumDist, cumAdditions: cumAdd, cumReturn: cumRet, cumExpenditure: cumExp });
    }
    var last = rows[rows.length - 1];
    return { rows: rows, final: last, exhaustedYear: exhausted, otherGrowth: last.other - (nw - Math.min(pos(i.capital), nw)) };
  }

  /* ---------- Health assessment ---------- */
  var POINTS = { y: 2, p: 1, n: 0, u: 0 };
  /* answers: array of 'y' | 'p' | 'n' | 'u' | null ; dims: [{id, q:[indexes]}] */
  function assessment(answers, dims) {
    var pts = 0, answered = 0, gaps = [];
    answers.forEach(function (a, k) { if (POINTS.hasOwnProperty(a)) { answered++; pts += POINTS[a]; if (a === 'u') gaps.push(k); } });
    var max = answers.length * 2;
    return {
      answered: answered, total: answers.length, complete: answered === answers.length && answers.length > 0,
      score: max ? Math.round(pts / max * 100) : 0, gaps: gaps,
      dims: (dims || []).map(function (d) {
        var p = 0; d.q.forEach(function (k) { p += POINTS.hasOwnProperty(answers[k]) ? POINTS[answers[k]] : 0; });
        return { id: d.id, score: d.q.length ? Math.round(p / (d.q.length * 2) * 100) : 0 };
      })
    };
  }

  /* ---------- Dashboard helpers ---------- */
  function cashflow(opening, months) {
    var bal = num(opening), out = [];
    months.forEach(function (m) {
      var open = bal, net = num(m.inflow) - num(m.mandatory) - num(m.financing) - num(m.commitments);
      bal = r2(open + net);
      out.push({ opening: open, net: r2(net), closing: bal });
    });
    return out;
  }
  /* Returns a list of reconciliation errors in the illustrative dataset (empty = consistent). Pass the dataset with d.prev set to one comparison period. */
  function reconcile(d) {
    var e = [], near = function (a, b) { return Math.abs(a - b) < 0.051; };
    var pil = d.pillars.income + d.pillars.fortress + d.pillars.capital;
    if (!near(pil, d.assets)) e.push('pillars != assets');
    if (!near(d.assets - d.liabilities, d.netWorth)) e.push('assets - liabilities != net worth');
    if (!near(d.passiveIncome - d.expenditure.total, d.surplus)) e.push('income - expenditure != surplus');
    var ex = d.expenditure; if (!near(ex.essential + ex.discretionary + ex.support + ex.charity, ex.total)) e.push('expenditure categories != total');
    if (!near(d.passiveIncome / ex.total, d.fir)) e.push('FIR mismatch');
    var b = d.prev.bridge.reduce(function (s, x) { return s + x.v; }, d.prev.netWorth); if (!near(b, d.netWorth)) e.push('bridge != net worth');
    if (!near(d.prev.assets - d.prev.liabilities, d.prev.netWorth)) e.push('previous period does not reconcile');
    if (Math.abs((d.netWorth / d.prev.netWorth - 1) * 100 - d.growthPct) > 0.06) e.push('growth % mismatch');
    ['maturity', 'debtByEntity'].forEach(function (k) { if (!near(d[k].reduce(function (s, x) { return s + x.v; }, 0), d.liabilities)) e.push(k + ' != liabilities'); });
    Object.keys(d.drill).forEach(function (k) { if (!near(d.drill[k].reduce(function (s, x) { return s + x.v; }, 0), d.pillars[k])) e.push('drill ' + k + ' != pillar'); });
    if (!near(d.debt.interest + d.debt.principal, d.debt.service)) e.push('debt service split');
    if (!near(d.liabilities * d.debt.costPct / 100, d.debt.interest)) e.push('interest != debt x cost');
    var fin = d.cash.months.reduce(function (s, m) { return s + m.financing; }, 0); if (!near(fin, d.debt.service)) e.push('cash-flow financing != debt service');
    var gb = d.governance.budget.reduce(function (s, x) { return s + x.actual; }, 0); if (!near(gb, ex.total)) e.push('governance actuals != expenditure');
    return e;
  }

  return { num: num, pos: pos, clamp: clamp, div: div, money: money, mult: mult, pct: pct, CUR: CUR, BANDS: BANDS, OP: OP, STRESS: STRESS,
    classify: classify, independence: independence, projection: projection, obligationCapital: obligationCapital,
    operatingHealth: operatingHealth, annualDebtService: annualDebtService, leverage: leverage, stressCases: stressCases,
    growth: growth, assessment: assessment, cashflow: cashflow, reconcile: reconcile };
});
