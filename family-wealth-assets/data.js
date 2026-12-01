/* Awraq Capital — Family Wealth Architecture: illustrative data and bilingual content.
   Everything here is hypothetical. Pairs are [English, Arabic]. Dashboard amounts are in SAR million.
   To change a figure or a sentence, edit it here; calc.test.js checks that the dashboard still reconciles. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FWData = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var D = {};

  /* ---------- 02 two hypothetical families (SAR) ---------- */
  D.families = [
    { id: 'A', name: ['Family A', 'العائلة أ'], tag: ['Asset rich, financially dependent', 'غنية بالأصول، غير مستقلة ماليًا'], assets: 650e6, liab: 150e6, income: 4e6, exp: 10e6 },
    { id: 'B', name: ['Family B', 'العائلة ب'], tag: ['Financially independent', 'مستقلة ماليًا'], assets: 550e6, liab: 50e6, income: 12.5e6, exp: 10e6 }
  ];

  /* ---------- 03 pillars ---------- */
  D.pillars = [
    { no: 'I', verb: ['EARN', 'اكسب'], name: ['The Income Engine', 'محرك الدخل'],
      purpose: ['Generates the capital that everything else is built from, and keeps the business strong enough to keep doing so.', 'يولّد رأس المال الذي يُبنى منه كل شيء آخر، ويُبقي النشاط قويًا ليواصل ذلك.'],
      rules: [['Fund the operating reserve before distributing.', 'موّل الاحتياطي التشغيلي قبل التوزيع.'], ['Zero financial debt as the target.', 'المستهدف: لا ديون مالية.'], ['No guarantees to other pillars.', 'لا ضمانات للركائز الأخرى.']],
      kpis: [['Cash reserve: 3–6 months', 'الاحتياطي النقدي: 3–6 أشهر'], ['Revenue and EBITDA growth above 7%', 'نمو الإيرادات والأرباح التشغيلية فوق 7%'], ['Receivables 30–120 days', 'الذمم المدينة 30–120 يومًا']] },
    { no: 'II', verb: ['PRESERVE', 'احفظ'], name: ['The Wealth Fortress', 'حصن الثروة'],
      purpose: ['Holds debt-free, income-producing assets whose income covers the family’s recurring expenditure.', 'يضم أصولًا مدرّة للدخل وخالية من الديون يغطي دخلها النفقات العائلية المتكررة.'],
      rules: [['Zero leverage, no pledges, no guarantees.', 'لا تمويل ولا رهون ولا ضمانات.'], ['Income is measured after costs.', 'يُقاس الدخل بعد خصم التكاليف.'], ['A written family expenditure policy.', 'سياسة مكتوبة للإنفاق العائلي.']],
      kpis: [['Independence ratio: 1.25x preferred', 'معدل التغطية: 1.25x مفضّل'], ['Debt: zero', 'الدين: صفر'], ['Liquidity reserve in place', 'احتياطي سيولة قائم']] },
    { no: 'III', verb: ['COMPOUND', 'نمِّ'], name: ['The Capital Engine', 'محرك تنمية رأس المال'],
      purpose: ['Compounds the capital above the independence line through ventures, core holdings and selected opportunities.', 'ينمّي رأس المال الزائد عن حد الاستقلال عبر المشاريع والاستثمارات الأساسية والفرص المختارة.'],
      rules: [['Risk budgets set before capital is committed.', 'ميزانيات مخاطر تُحدَّد قبل الالتزام برأس المال.'], ['Leverage only on productive assets.', 'التمويل للأصول المنتجة فقط.'], ['Losses stay inside this pillar.', 'الخسائر تبقى داخل هذه الركيزة.']],
      kpis: [['Debt service coverage by asset', 'تغطية خدمة الدين لكل أصل'], ['Performance against approved strategy', 'الأداء مقابل الاستراتيجية المعتمدة'], ['Graduations to the Fortress', 'الانتقالات إلى الحصن']] }
  ];

  /* ---------- 08 Capital Engine arms ---------- */
  D.arms = [
    { name: ['Venture Development', 'تطوير الاستثمارات والمشاريع'], was: ['Previously “DEVCO”', 'سابقًا – DEVCO'], riskLevel: 3, riskLabel: ['Higher', 'أعلى'],
      objective: ['Turn commercially unproven ideas into validated businesses and open new sectors for the family.', 'تحويل الأفكار غير المثبتة تجاريًا إلى أعمال مُتحقَّق منها، وفتح قطاعات جديدة للعائلة.'],
      traits: ['Early-stage and pre-profit. Funds development and early operations in stages, with close operational involvement.', 'مرحلة مبكرة قبل الربحية. تمويل التطوير والتشغيل الأولي على مراحل مع مشاركة تشغيلية لصيقة.'],
      risk: ['Individual ventures can fail entirely. Risk is managed by keeping each commitment small and staged.', 'قد يفشل المشروع الواحد كليًا. تُدار المخاطر بإبقاء كل التزام صغيرًا ومرحليًا.'],
      horizon: ['Typically three to seven years to validation, graduation or exit.', 'غالبًا من ثلاث إلى سبع سنوات حتى التحقق أو الانتقال أو التخارج.'],
      governance: ['Stage-gate approvals and milestone budgets. Ventures that miss approved milestones are exited or discontinued.', 'موافقات مرحلية وميزانيات مرتبطة بالإنجاز. المشاريع التي لا تحقق المراحل المعتمدة يُتخارج منها أو تُوقف.'],
      examples: ['A pilot branch of a new hospitality concept; a greenfield industrial line; a technology-enabled service in a sector the family knows.', 'فرع تجريبي لمفهوم ضيافة جديد – خط صناعي جديد – خدمة تقنية في قطاع تعرفه العائلة.'],
      funding: ['Equity from an approved risk budget. No borrowing guaranteed by the other pillars.', 'حقوق ملكية من ميزانية مخاطر معتمدة. لا اقتراض بضمان الركائز الأخرى.'] },
    { name: ['Core Capital', 'الاستثمارات الأساسية'], was: ['Previously “INVESTCO”', 'سابقًا – INVESTCO'], riskLevel: 2, riskLabel: ['Moderate', 'متوسط'],
      objective: ['Consolidate mature, profitable investments into a strong institutional balance sheet that generates recurring earnings.', 'تجميع الاستثمارات الناضجة والمربحة في ميزانية مؤسسية قوية تولّد أرباحًا متكررة.'],
      traits: ['Profitable, cash-generating businesses and assets with proven management, able to scale and to acquire.', 'أعمال وأصول مربحة ومولّدة للنقد بإدارة مثبتة، قادرة على التوسع والاستحواذ.'],
      risk: ['Business and market risk, with leverage kept within limits each asset can service from its own cash flow.', 'مخاطر الأعمال والسوق، مع إبقاء التمويل ضمن حدود يخدمها كل أصل من تدفقاته.'],
      horizon: ['Long term: seven years and beyond, often permanent.', 'طويل المدى: سبع سنوات فأكثر، وغالبًا دائم.'],
      governance: ['Investment committee, leverage and coverage limits, audited accounts and board-level reporting.', 'لجنة استثمار، وحدود للتمويل والتغطية، وحسابات مدققة، وتقارير على مستوى مجلس الإدارة.'],
      examples: ['A stabilized commercial property with asset-level financing; a controlling stake in a profitable operating company; a strategic acquisition.', 'عقار تجاري مستقر بتمويل على مستوى الأصل – حصة مسيطرة في شركة تشغيلية مربحة – استحواذ استراتيجي.'],
      funding: ['Retained earnings, equity and disciplined, investment-specific financing.', 'الأرباح المبقاة وحقوق الملكية وتمويل منضبط خاص بكل استثمار.'] },
    { name: ['Opportunity Capital', 'استثمارات الفرص'], was: ['Previously “Alternative Investments”', 'سابقًا – الاستثمارات البديلة'], riskLevel: 3, riskLabel: ['Higher and uneven', 'أعلى ومتفاوت'],
      objective: ['Reach selected higher-risk opportunities: private equity, outside entrepreneurs, family members’ proposals, emerging sectors and strategic partnerships.', 'الوصول إلى فرص مختارة أعلى مخاطرة: الملكية الخاصة، ورواد الأعمال من خارج العائلة، ومقترحات أفراد العائلة، والقطاعات الناشئة، والشراكات الاستراتيجية.'],
      traits: ['Usually minority positions, illiquid, with uneven outcomes and reliance on third-party managers or founders.', 'غالبًا حصص أقلية، قليلة السيولة، متفاوتة النتائج، وتعتمد على مديرين أو مؤسسين من أطراف أخرى.'],
      risk: ['Total loss of a single position is possible. The allocation is sized so that losses stay within what was approved.', 'خسارة مركز واحد كليًا واردة. يُحدَّد حجم المخصص بحيث تبقى الخسائر ضمن المعتمد.'],
      horizon: ['Five to ten years, with limited liquidity along the way.', 'من خمس إلى عشر سنوات، مع سيولة محدودة خلالها.'],
      governance: ['A capped allocation and position limits. Every proposal, including a family member’s, needs a written investment case judged on the same criteria.', 'مخصص بسقف محدد وحدود لكل مركز. كل مقترح – ومنه مقترحات أفراد العائلة – يحتاج دراسة استثمارية مكتوبة تُقيَّم بالمعايير نفسها.'],
      examples: ['A commitment to a private equity fund; a co-investment with an entrepreneur; a commercially viable passion investment.', 'التزام في صندوق ملكية خاصة – استثمار مشترك مع رائد أعمال – استثمار شغف ذو جدوى تجارية.'],
      funding: ['Equity from the capped allocation, with no recourse to the other pillars.', 'حقوق ملكية من المخصص المحدد، دون رجوع على الركائز الأخرى.'] }
  ];

  /* ---------- 09 graduation ---------- */
  D.grad = [
    { t: ['The opportunity is identified', 'تحديد الفرصة'], d: ['An idea enters Venture Development with a written case and a defined risk budget.', 'تدخل الفكرة تطوير الاستثمارات والمشاريع بدراسة مكتوبة وميزانية مخاطر محددة.'] },
    { t: ['Capital is allocated', 'تخصيص رأس المال'], d: ['Equity is committed in stages. No other pillar guarantees it.', 'يُلتزم برأس المال على مراحل. ولا تضمنه أي ركيزة أخرى.'] },
    { t: ['The business is developed', 'تطوير النشاط'], d: ['The model is built and tested against approved milestones.', 'يُبنى النموذج ويُختبر مقابل مراحل إنجاز معتمدة.'] },
    { t: ['The business demonstrates profitability', 'إثبات الربحية'], d: ['Earnings, not projections, show that the model works.', 'الأرباح الفعلية – لا التوقعات – تثبت نجاح النموذج.'] },
    { t: ['The business migrates into Core Capital', 'الانتقال إلى الاستثمارات الأساسية'], d: ['It joins the institutional balance sheet, where it can be scaled and, where sensible, financed.', 'ينضم إلى الميزانية المؤسسية حيث يمكن توسيعه وتمويله متى كان ذلك مناسبًا.'] },
    { t: ['Its income becomes more predictable', 'استقرار الدخل'], d: ['Contracts lengthen, customers diversify and cash flow steadies.', 'تطول العقود ويتنوع العملاء وتستقر التدفقات النقدية.'] },
    { t: ['Financial leverage is gradually reduced', 'خفض المديونية تدريجيًا'], d: ['Where debt was used, it is repaid from the asset’s own cash flow.', 'حيث استُخدم التمويل، يُسدَّد من تدفقات الأصل نفسه.'] },
    { t: ['The asset becomes eligible for the Fortress', 'أهلية الأصل للانضمام إلى الحصن'], d: ['A debt-free, income-producing asset may qualify for transfer to, or acquisition by, the Wealth Fortress, subject to valuation, ownership, tax and regulatory review.', 'الأصل المدرّ للدخل والخالي من الديون قد يتأهل للنقل إلى حصن الثروة أو لاستحواذ الحصن عليه – بعد مراجعة التقييم والملكية والجوانب الضريبية والتنظيمية.'] },
    { t: ['The permanent foundation expands', 'توسّع الأساس الدائم'], d: ['The Fortress holds more income than before, and the cycle begins again.', 'يحمل الحصن دخلًا أكبر مما كان، وتبدأ الدورة من جديد.'] }
  ];

  /* ---------- 13 assessment ---------- */
  D.questions = [
    ['Do you have an accurate consolidated statement of family net worth?', 'هل لديكم بيان موحّد ودقيق لصافي ثروة العائلة؟'],
    ['Can passive income cover the family’s recurring expenses?', 'هل يغطي الدخل غير المرتبط بالعمل النفقات المتكررة للعائلة؟'],
    ['Are essential family expenses clearly separated from discretionary expenses?', 'هل النفقات العائلية الأساسية مفصولة بوضوح عن النفقات الاختيارية؟'],
    ['Are income-producing security assets debt-free?', 'هل الأصول المدرّة للدخل المخصصة للأمان خالية من الديون؟'],
    ['Are business and investment liabilities legally and financially separated?', 'هل التزامات الأعمال والاستثمارات مفصولة قانونيًا وماليًا؟'],
    ['Is there a documented annual family expenditure budget?', 'هل توجد ميزانية سنوية موثّقة للإنفاق العائلي؟'],
    ['Do your operating businesses maintain sufficient liquidity reserves?', 'هل تحتفظ أنشطتكم التشغيلية باحتياطيات سيولة كافية؟'],
    ['Is your debt maturity profile actively monitored?', 'هل تتابعون آجال استحقاق ديونكم بصورة فعّالة؟'],
    ['Are new ventures funded within clearly defined risk budgets?', 'هل تُموَّل المشاريع الجديدة ضمن ميزانيات مخاطر محددة بوضوح؟'],
    ['Is investment performance monitored against an approved strategy?', 'هل يُتابع أداء الاستثمارات مقابل استراتيجية معتمدة؟'],
    ['Are family support and philanthropy governed by dedicated budgets?', 'هل يخضع دعم الأسرة والعمل الخيري لميزانيات مخصصة؟'],
    ['Is there a clear plan for multigenerational ownership and succession?', 'هل توجد خطة واضحة للملكية والتعاقب عبر الأجيال؟']
  ];
  D.answers = [{ id: 'y', t: ['Yes', 'نعم'] }, { id: 'p', t: ['Partially', 'جزئيًا'] }, { id: 'n', t: ['No', 'لا'] }, { id: 'u', t: ['Not sure', 'لست متأكدًا'] }];
  D.dims = [
    { id: 'visibility', q: [0, 7], name: ['Financial visibility', 'وضوح الصورة المالية'], advice: ['Begin with one consolidated statement of assets, liabilities and maturities, updated on a fixed schedule.', 'ابدؤوا ببيان موحّد واحد للأصول والالتزامات وآجال الاستحقاق يُحدَّث وفق جدول ثابت.'] },
    { id: 'independence', q: [1, 2, 3], name: ['Financial independence', 'الاستقلال المالي'], advice: ['Measure the income the family can rely on against what it spends, and identify which assets could form a debt-free Fortress.', 'قيسوا الدخل الذي يمكن للعائلة الاعتماد عليه مقابل ما تنفقه، وحددوا الأصول التي يمكن أن تشكّل حصنًا خاليًا من الديون.'] },
    { id: 'containment', q: [4, 6], name: ['Risk containment', 'احتواء المخاطر'], advice: ['Map guarantees, pledges and intercompany balances; they decide how far one problem can travel.', 'احصروا الضمانات والرهون والأرصدة بين الشركات – فهي التي تحدد مدى انتقال أي مشكلة.'] },
    { id: 'discipline', q: [8, 9], name: ['Capital discipline', 'الانضباط في رأس المال'], advice: ['Set risk budgets and a written strategy before the next commitment, then report against them.', 'ضعوا ميزانيات مخاطر واستراتيجية مكتوبة قبل الالتزام القادم، ثم تابعوا الأداء مقابلها.'] },
    { id: 'governance', q: [5, 10, 11], name: ['Multigenerational governance', 'الحوكمة عبر الأجيال'], advice: ['Put the family budget, support policy and succession plan in writing while the founders can shape them.', 'وثّقوا ميزانية العائلة وسياسة الدعم وخطة التعاقب ما دام المؤسسون قادرين على صياغتها.'] }
  ];

  /* ---------- 11 illustrative dashboard (SAR million) ---------- */
  D.months = [['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']];
  D.dash = {
    assets: 650, liabilities: 150, netWorth: 500, growthPct: 8.7,
    pillars: { income: 195, fortress: 227.5, capital: 227.5 },
    drill: {
      income: [{ name: ['Operating businesses', 'الأنشطة التشغيلية'], v: 186 }, { name: ['Operating cash reserve', 'الاحتياطي النقدي التشغيلي'], v: 9 }],
      fortress: [{ name: ['Income-producing real estate', 'عقارات مدرّة للدخل'], v: 140 }, { name: ['Sukuk and fixed income', 'صكوك ودخل ثابت'], v: 60 }, { name: ['Liquidity reserve', 'احتياطي السيولة'], v: 27.5 }],
      capital: [{ name: ['Core Capital', 'الاستثمارات الأساسية'], v: 150 }, { name: ['Opportunity Capital', 'استثمارات الفرص'], v: 45 }, { name: ['Venture Development', 'تطوير الاستثمارات والمشاريع'], v: 32.5 }]
    },
    history: [{ y: 2022, v: 372 }, { y: 2023, v: 398 }, { y: 2024, v: 428 }, { y: 2025, v: 460 }, { y: 2026, v: 500 }],
    prev: {
      1: { label: 'FY 2025', assets: 615, liabilities: 155, netWorth: 460, bridge: [
        { name: ['Income Engine\nvaluation', 'تقييم\nمحرك الدخل'], v: 12 }, { name: ['Fortress value\nand retained income', 'قيمة الحصن\nوالدخل المبقى'], v: 9.5 },
        { name: ['Capital Engine\nvaluation', 'تقييم محرك\nرأس المال'], v: 13.5 }, { name: ['Debt\nrepaid', 'ديون\nمسددة'], v: 5 }] },
      2: { label: 'FY 2024', assets: 586, liabilities: 158, netWorth: 428, bridge: [
        { name: ['Income Engine\nvaluation', 'تقييم\nمحرك الدخل'], v: 22 }, { name: ['Fortress value\nand retained income', 'قيمة الحصن\nوالدخل المبقى'], v: 17.5 },
        { name: ['Capital Engine\nvaluation', 'تقييم محرك\nرأس المال'], v: 24.5 }, { name: ['Debt\nrepaid', 'ديون\nمسددة'], v: 8 }] }
    },
    passiveIncome: 12, surplus: 2, fir: 1.2,
    expenditure: { essential: 8, discretionary: 1, support: 0.5, charity: 0.5, total: 10 },
    income: { reserveMonths: 4.5, revenueGrowth: 9.2, ebitdaGrowth: 11.4 },
    debt: { costPct: 6.4, interest: 9.6, principal: 6, service: 15.6, noi: 21 },
    maturity: [{ y: '2027', v: 20 }, { y: '2028', v: 35 }, { y: '2029', v: 55 }, { y: '2030', v: 15 }, { y: '2031+', v: 25 }],
    debtByEntity: [{ name: ['Core Capital', 'الاستثمارات الأساسية'], v: 110 }, { name: ['Opportunity Capital', 'استثمارات الفرص'], v: 25 }, { name: ['Venture Development', 'تطوير الاستثمارات والمشاريع'], v: 15 }],
    cash: { opening: 24, threshold: 20, months: [
      { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 0 }, { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 5 },
      { inflow: 5, mandatory: 0.8, financing: 2.9, commitments: 0 }, { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 4 },
      { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 3 }, { inflow: 5, mandatory: 1, financing: 2.9, commitments: 0 },
      { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 0 }, { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 0 },
      { inflow: 5, mandatory: 1, financing: 2.9, commitments: 0 }, { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 2 },
      { inflow: 2.75, mandatory: 0.8, financing: 0.5, commitments: 0 }, { inflow: 5, mandatory: 0.8, financing: 2.9, commitments: 0 }] },
    arms: [
      { name: ['Core Capital', 'الاستثمارات الأساسية'], value: 150, cost: 120, realised: 9, dist: 18.5, perf: 9.1 },
      { name: ['Opportunity Capital', 'استثمارات الفرص'], value: 45, cost: 40, realised: 5, dist: 2.5, perf: 12.5 },
      { name: ['Venture Development', 'تطوير الاستثمارات والمشاريع'], value: 32.5, cost: 30, realised: 0, dist: 0, perf: -2.5 }],
    portfolio: { largestPct: 22, top3Pct: 48, committed: 14, available: 24,
      stages: [{ name: ['Mature and income-producing', 'ناضجة ومدرّة للدخل'], v: 66 }, { name: ['Scaling', 'في طور التوسع'], v: 20 }, { name: ['Early stage', 'مرحلة مبكرة'], v: 14 }] },
    governance: { employment: 0.3,
      budget: [
        { name: ['Essential family obligations', 'الالتزامات العائلية الأساسية'], budget: 8.2, actual: 8 },
        { name: ['Discretionary lifestyle', 'نمط الحياة الاختياري'], budget: 1.2, actual: 1 },
        { name: ['Family employment and support', 'توظيف أفراد العائلة ودعمهم'], budget: 0.6, actual: 0.5 },
        { name: ['Philanthropy and Sadaqat', 'العمل الخيري والصدقات'], budget: 0.5, actual: 0.5 }],
      policies: [
        { name: ['Family expenditure policy', 'سياسة الإنفاق العائلي'], ok: true }, { name: ['No leverage in the Wealth Fortress', 'لا تمويل في حصن الثروة'], ok: true },
        { name: ['No cross-pillar guarantees', 'لا ضمانات بين الركائز'], ok: true }, { name: ['Venture risk budget', 'ميزانية مخاطر المشاريع'], ok: true },
        { name: ['Quarterly wealth review held', 'انعقاد المراجعة الربع سنوية للثروة'], ok: true }, { name: ['Succession plan reviewed this year', 'مراجعة خطة التعاقب هذا العام'], ok: false }] }
  };

  /* ---------- interface wording used by app.js ---------- */
  D.S = {
    title: ['Family Wealth Architecture & Advisory | Awraq Capital', 'هندسة الثروة العائلية والاستشارات | أوراق العالم'],
    asTable: ['View as a table', 'عرض في جدول'], optional: ['optional', 'اختياري'], today: ['Today', 'اليوم'], yr: ['Year', 'السنة'], yrs: ['years', 'سنة'],
    months: ['months', 'أشهر'], days: ['days', 'يومًا'], pts: ['pts vs 7%', 'نقطة عن 7%'], perYear: ['a year', 'سنويًا'], vs: ['vs', 'مقابل'], zero: ['Zero', 'صفر'], na: ['Not available', 'غير متاح'],
    u_m: ['SAR million', 'مليون ريال'], u_pct: ['%', '%'], u_x: ['x', 'x'], u_days: ['days', 'يوم'], u_yrs: ['years', 'سنوات'],
    errNumber: ['Please enter a number.', 'يرجى إدخال رقم.'], errRange: ['Kept within {a} to {b}.', 'ضُبطت القيمة بين {a} و{b}.'],
    onTarget: ['On target', 'ضمن المستهدف'], attention: ['Attention', 'يحتاج انتباهًا'], atRisk: ['Risk', 'خطر'], noteSt: ['Note', 'ملاحظة'],
    assets: ['Total assets', 'إجمالي الأصول'], liab: ['Total liabilities', 'إجمالي الالتزامات'], netWorth: ['Net worth', 'صافي الثروة'],
    passiveIncome: ['Sustainable passive income', 'الدخل المستدام غير المرتبط بالعمل'], familyExp: ['Annual family expenditure', 'النفقات العائلية السنوية'], coverage: ['Passive income coverage', 'تغطية الدخل للنفقات'],
    shortfallOf: ['Annual shortfall of', 'عجز سنوي قدره'], surplusOf: ['Annual surplus of', 'فائض سنوي قدره'],
    cmpG1: ['What they own', 'ما تملكه العائلة'], cmpG2: ['How it is structured', 'كيف هي مهيكلة'], cmpG3: ['Whether it sets them free', 'هل تمنحها الاستقلال'],
    debtToAssets: ['Debt to assets', 'الدين إلى الأصول'], incomeOnNw: ['Passive income on net worth', 'الدخل إلى صافي الثروة'],
    pillar1: ['Income Engine', 'محرك الدخل'], pillar2: ['Wealth Fortress', 'حصن الثروة'], pillar3: ['Capital Engine', 'محرك رأس المال'],
    flow1: ['surplus earnings', 'فائض الأرباح'], flow2: ['capital above independence', 'رأس المال فوق حد الاستقلال'], flow3: ['graduation of proven assets', 'انتقال الأصول المثبتة'],
    rules: ['Rules', 'القواعد'], indicators: ['Indicators', 'المؤشرات'],

    f_opex: ['Monthly operating expenses', 'المصروفات التشغيلية الشهرية'], f_cash: ['Available cash', 'النقد المتاح'], f_rev: ['Annual revenue growth', 'نمو الإيرادات السنوي'], f_ebitda: ['Annual EBITDA growth', 'نمو الأرباح التشغيلية السنوي'],
    f_debt: ['Outstanding financial debt', 'الديون المالية القائمة'], f_rec: ['Receivable days', 'أيام الذمم المدينة'], f_pay: ['Payable days', 'أيام الذمم الدائنة'],
    o_reserve: ['Cash reserve', 'الاحتياطي النقدي'], o_noOpex: ['Enter operating expenses', 'أدخلوا المصروفات التشغيلية'], o_resOk: ['Within 3–6 months', 'ضمن 3–6 أشهر'],
    o_resHigh: ['{v} above 6 months – available to distribute', '{v} فوق 6 أشهر – متاحة للتوزيع'], o_resLow: ['{v} short of 3 months', 'ينقصه {v} لبلوغ 3 أشهر'],
    o_rev: ['Revenue growth against target', 'نمو الإيرادات مقابل المستهدف'], o_ebitda: ['EBITDA growth against target', 'نمو الأرباح التشغيلية مقابل المستهدف'],
    o_gOk: ['Above 7%', 'أعلى من 7%'], o_gLow: ['Below 7% target', 'أقل من مستهدف 7%'], o_gNeg: ['Contracting', 'في انكماش'],
    o_debt: ['Debt exposure', 'التعرض للمديونية'], o_debt0: ['Zero debt', 'لا ديون'], o_debtCash: ['Above zero, covered by cash', 'فوق الصفر – يغطيه النقد'], o_debtOver: ['{v} beyond available cash', '{v} فوق النقد المتاح'],
    o_rec: ['Receivables', 'الذمم المدينة'], o_pay: ['Payables', 'الذمم الدائنة'], o_inRange: ['Within range', 'ضمن النطاق'], o_recLong: ['Longer than 120 days', 'أطول من 120 يومًا'],
    o_payEarly: ['Earlier than the range – fine if terms require it', 'أبكر من النطاق – مناسب إن كانت الشروط تقتضيه'], o_payLate: ['Check against agreed supplier terms', 'تحققوا من توافقها مع الشروط المتفق عليها'],
    o_gap: ['Working capital gap', 'فجوة رأس المال العامل'], o_gapPos: ['Customers pay later than suppliers are paid', 'العملاء يسددون بعد سداد الموردين'], o_gapNeg: ['Customers pay before suppliers are paid', 'العملاء يسددون قبل سداد الموردين'], o_gapZero: ['Collections and payments are matched', 'التحصيل والسداد متوازنان'],
    of_earn: ['earns', 'يكسب'], of_reserve: ['Operating reserve', 'الاحتياطي التشغيلي'], of_flow: ['receives the surplus', 'يستقبل الفائض'], of_wait: ['waits', 'ينتظر'],
    of_capOk: ['The reserve is funded, so surplus earnings can be distributed to the Wealth Fortress.', 'الاحتياطي مموَّل – ويمكن توزيع فائض الأرباح إلى حصن الثروة.'],
    of_capWait: ['The reserve is funded first. Distributions wait until the business holds three months of expenses.', 'يُموَّل الاحتياطي أولًا. وتنتظر التوزيعات حتى يحتفظ النشاط بمصروفات ثلاثة أشهر.'],

    term_fir: ['Family Financial Independence Ratio', 'معدل تغطية النفقات العائلية بالدخل المستدام'],
    def_fir: ['Sustainable annual net passive income divided by total annual recurring family expenditure. 1.00x means passive income exactly covers spending.', 'الدخل السنوي الصافي المستدام غير المرتبط بالعمل مقسومًا على إجمالي النفقات العائلية السنوية المتكررة. 1.00x تعني أن الدخل يغطي الإنفاق تمامًا.'],
    term_dscr: ['Debt service coverage ratio', 'معدل تغطية خدمة الدين'],
    def_dscr: ['Net operating income divided by the year’s debt service, meaning financing cost plus scheduled principal. Below 1.00x the asset cannot pay its lenders from its own income.', 'صافي الدخل التشغيلي مقسومًا على خدمة الدين السنوية – أي تكلفة التمويل مع أقساط الأصل. دون 1.00x لا يستطيع الأصل السداد من دخله.'],
    term_noi: ['Net operating income', 'صافي الدخل التشغيلي'], def_noi: ['Income from the asset after operating costs and before financing payments.', 'دخل الأصل بعد التكاليف التشغيلية وقبل مدفوعات التمويل.'],
    term_coc: ['Cash-on-cash return', 'العائد النقدي على حقوق الملكية'], def_coc: ['Cash flow after debt service divided by the equity invested. It excludes principal repaid and any change in value.', 'التدفق النقدي بعد خدمة الدين مقسومًا على حقوق الملكية المستثمرة. لا يشمل الأصل المسدَّد ولا تغيّر القيمة.'],
    term_ebitda: ['EBITDA', 'الأرباح التشغيلية'], def_ebitda: ['Earnings before interest, tax, depreciation and amortization: a measure of operating profit.', 'الأرباح قبل الفوائد والضرائب والإهلاك والاستهلاك – مقياس للربح التشغيلي.'],
    band_dependent: ['Financially dependent', 'غير مستقلة ماليًا'], band_basic: ['Basic coverage achieved', 'تحققت التغطية الأساسية'], band_preferred: ['Preferred resilience', 'المتانة المفضّلة'], band_strong: ['Stronger income coverage', 'تغطية دخل أقوى'],
    f_ess: ['Essential family expenditure', 'النفقات العائلية الأساسية'], f_disc: ['Discretionary family expenditure', 'النفقات العائلية الاختيارية'], f_sup: ['Family support budget', 'ميزانية دعم الأسرة'], f_ch: ['Charity and Sadaqat budget', 'ميزانية العمل الخيري والصدقات'],
    f_assets: ['Existing debt-free income-producing assets', 'الأصول الحالية المدرّة للدخل والخالية من الديون'], f_yield: ['Sustainable net income yield', 'عائد الدخل الصافي المستدام'], f_yield_h: ['An assumption, after costs. Not a guaranteed return.', 'افتراض بعد خصم التكاليف – وليس عائدًا مضمونًا.'],
    f_target: ['Target income coverage', 'التغطية المستهدفة للدخل'], f_growth: ['Annual family expenditure growth', 'النمو السنوي للنفقات العائلية'],
    f_actual: ['Existing annual passive income', 'الدخل السنوي الحالي غير المرتبط بالعمل'], f_actual_h: ['If you know the actual figure, enter it. Coverage will then use it in place of the estimate.', 'إن كنتم تعرفون الرقم الفعلي فأدخلوه – وستُحتسب التغطية عليه بدل التقدير.'],
    k_required: ['Required protected assets', 'الأصول المحمية المطلوبة'], k_existing: ['Existing protected assets', 'الأصول المحمية الحالية'], k_additional: ['Additional assets required', 'الأصول الإضافية المطلوبة'],
    k_incomeEst: ['Current passive income · estimated', 'الدخل الحالي · تقديري'], k_incomeActual: ['Current passive income · as entered', 'الدخل الحالي · كما أُدخل'], k_targetIncome: ['Target passive income', 'الدخل المستهدف'],
    k_shortfall: ['Annual income shortfall', 'العجز السنوي في الدخل'], k_surplus: ['Annual income surplus', 'الفائض السنوي في الدخل'],
    ind_noExp: ['Enter the family’s expenditure to see coverage.', 'أدخلوا نفقات العائلة لعرض التغطية.'],
    ind_zeroYield: ['With a yield of zero, no amount of assets produces the target income. Enter a yield above zero.', 'عند عائد صفري لا يحقق أي حجم من الأصول الدخل المستهدف. أدخلوا عائدًا أعلى من الصفر.'],
    ind_basisEst: ['<b>Asset-value-based estimate.</b> Current income is estimated as existing protected assets × the {y} yield assumption. Enter your actual passive income to test it.', '<b>تقدير مبني على قيمة الأصول.</b> الدخل الحالي مقدَّر بضرب الأصول المحمية الحالية في افتراض العائد {y}. أدخلوا دخلكم الفعلي لاختباره.'],
    ind_basisActual: ['<b>Actual-income-based estimate.</b> Coverage uses the {inc} you entered, an implied yield of {y} on existing protected assets. Income short of target: {gap}. Capital needed to close it at the assumed {ay} incremental yield: {cap}. The asset figures above remain asset-value-based.', '<b>تقدير مبني على الدخل الفعلي.</b> التغطية محسوبة على {inc} التي أدخلتموها – بعائد ضمني {y} على الأصول المحمية الحالية. النقص عن الدخل المستهدف: {gap}. رأس المال اللازم لسدّه عند العائد الإضافي المفترض {ay}: {cap}. وأرقام الأصول أعلاه تبقى مبنية على قيمة الأصول.'],
    ind_chartLabel: ['Required passive income, family expenditure and current passive income by year', 'الدخل المطلوب والنفقات العائلية والدخل الحالي حسب السنة'],
    ind_sReq: ['Required passive income', 'الدخل المطلوب'], ind_sExp: ['Family expenditure', 'النفقات العائلية'], ind_sCur: ['Current passive income, held flat', 'الدخل الحالي – ثابت'],

    g_c1: ['Essential family obligations', 'الالتزامات العائلية الأساسية'], g_c2: ['Household operations', 'تشغيل المنازل'], g_c3: ['Education and healthcare', 'التعليم والرعاية الصحية'], g_c4: ['Discretionary lifestyle', 'نمط الحياة الاختياري'],
    g_c5: ['Family employment and support', 'توظيف أفراد العائلة ودعمهم'], g_c6: ['Philanthropy and Sadaqat', 'العمل الخيري والصدقات'], g_c7: ['Reinvestment', 'إعادة الاستثمار'], g_c7_h: ['An allocation of income, not an expense: it is excluded from the protected-wealth requirement.', 'تخصيص من الدخل وليس مصروفًا – ولا يدخل في احتساب الأصول المحمية المطلوبة.'],
    g_add: ['New permanent annual obligation', 'التزام سنوي دائم جديد'], g_alloc: ['Annual allocation by category', 'التخصيص السنوي حسب الفئة'],
    g_recurring: ['Recurring family expenditure', 'النفقات العائلية المتكررة'], g_reinvest: ['Reinvested', 'المعاد استثماره'], g_need: ['Protected wealth required to sustain it', 'الأصول المحمية اللازمة لاستدامتها'],
    g_oblig: ['Adding a permanent obligation of {a} a year requires a further {c} of income-producing assets, at a {y} net yield and a {t} coverage target.', 'إضافة التزام دائم قدره {a} سنويًا تتطلب {c} إضافية من الأصول المدرّة للدخل – عند عائد صافٍ {y} وتغطية مستهدفة {t}.'],

    a_objective: ['Economic objective', 'الهدف الاقتصادي'], a_traits: ['Typical characteristics', 'الخصائص المعتادة'], a_risk: ['Risk profile', 'طبيعة المخاطر'], a_riskScale: ['Illustrative risk', 'مستوى توضيحي للمخاطر'], a_horizon: ['Investment horizon', 'الأفق الاستثماري'],
    a_gov: ['Governance requirements', 'متطلبات الحوكمة'], a_examples: ['Illustrative investments', 'أمثلة توضيحية'], a_funding: ['Capital funding approach', 'أسلوب تمويل رأس المال'],
    armV: ['Venture Development', 'تطوير المشاريع'], armC: ['Core Capital', 'الاستثمارات الأساسية'], armO: ['Opportunity Capital', 'استثمارات الفرص'],
    gr_debtFree: ['debt-free · income-producing', 'بلا ديون · مدرّ للدخل'], gr_capped: ['capped risk allocation', 'مخصص مخاطر بسقف محدد'], gr_mayGraduate: ['may graduate', 'قد ينتقل'], gr_exit: ['Exit or write-down', 'تخارج أو شطب'], gr_contained: ['loss contained', 'خسارة محصورة'],
    stage0: ['CREATE', 'أسِّس'], stage1: ['VALIDATE', 'تحقَّق'], stage2: ['SCALE', 'وسِّع'], stage3: ['STABILIZE', 'ثبِّت'], stage4: ['PRESERVE', 'احفظ'],

    rg_zeroDebt: ['zero debt target', 'المستهدف: لا ديون'], rg_unlev: ['protected · unleveraged', 'محمي · بلا تمويل'], rg_debt: ['Debt', 'الدين'], rg_within: ['leverage within limits', 'التمويل ضمن الحدود'], rg_stress: ['under stress – contained here', 'تحت الضغط – محصور هنا'],
    rg_noG: ['no guarantees', 'لا ضمانات'], rg_noC: ['no cross-collateral', 'لا رهن متقاطع'], rg_assume: ['Fortress unchanged, assuming effective and enforceable ring-fencing', 'الحصن لا يتأثر – بافتراض فصل هيكلي فعّال ونافذ'],
    rg_aria: ['Three pillars with boundaries between them. The Wealth Fortress carries no debt; the Capital Engine carries debt of {l}% of the simulated asset.', 'ثلاث ركائز بينها حدود فاصلة. حصن الثروة بلا ديون – ومحرك رأس المال يحمل دينًا بنسبة {l}% من الأصل في المحاكاة.'],
    l_value: ['Investment asset value', 'قيمة الأصل الاستثماري'], l_ltv: ['Debt-to-asset ratio', 'نسبة الدين إلى الأصل'], l_noi: ['Annual net operating income yield', 'عائد صافي الدخل التشغيلي السنوي'], l_rate: ['Annual financing rate', 'معدل التمويل السنوي'],
    l_years: ['Principal amortization period', 'مدة سداد أصل التمويل'], l_vs: ['Asset valuation stress', 'ضغط على تقييم الأصل'], l_is: ['Income decline stress', 'ضغط على الدخل'],
    lv_debt: ['Investment debt', 'دين الاستثمار'], lv_equity: ['Equity invested', 'حقوق الملكية المستثمرة'], lv_noi: ['Annual operating income', 'الدخل التشغيلي السنوي'], lv_cost: ['Annual financing cost', 'تكلفة التمويل السنوية'],
    lv_ds: ['Annual debt service', 'خدمة الدين السنوية'], lv_dscr: ['Debt service coverage', 'تغطية خدمة الدين'], lv_remain: ['Equity after valuation stress', 'حقوق الملكية بعد ضغط التقييم'], lv_cf: ['Cash flow after debt service', 'التدفق النقدي بعد خدمة الدين'], lv_coc: ['Leveraged cash-on-cash return', 'العائد النقدي على حقوق الملكية'],
    lv_ioNote: ['Financing cost only; principal falls due at maturity', 'تكلفة التمويل فقط – والأصل يُستحق عند نهاية المدة'], lv_prinNote: ['Level annual payment; first-year principal {v}', 'قسط سنوي متساوٍ – أصل السنة الأولى {v}'], lv_noDebt: ['No debt', 'لا دين'], lv_unlev: ['Unleveraged yield {v}', 'العائد دون تمويل {v}'],
    fl_equity: ['Equity', 'حقوق الملكية'], fl_negEq: ['Negative equity', 'حقوق ملكية سالبة'], fl_posEq: ['Equity remains positive', 'حقوق الملكية موجبة'],
    fl_cover: ['Debt coverage', 'تغطية الدين'], fl_cov_ok: ['Adequate, 1.25x or more', 'كافية – 1.25x فأكثر'], fl_cov_watch: ['Thin, below 1.25x', 'ضعيفة – دون 1.25x'], fl_cov_risk: ['Inadequate, below 1.00x', 'غير كافية – دون 1.00x'], fl_cov_na: ['No debt to service', 'لا دين يُخدم'],
    fl_cash: ['Cash flow', 'التدفق النقدي'], fl_deficit: ['Cash flow deficit', 'عجز في التدفق النقدي'], fl_noDeficit: ['Positive after debt service', 'موجب بعد خدمة الدين'],
    st_cap: ['Each stress case applied to the asset, debt and financing terms entered above', 'كل حالة ضغط مطبّقة على الأصل والدين وشروط التمويل المدخلة أعلاه'], st_metric: ['Capital Engine', 'محرك رأس المال'], st_read: ['Reading', 'القراءة'], st_holds: ['Holds', 'يصمد'],
    st_fort: ['Unchanged in every case, only on the assumption that ring-fencing is effective, legal arrangements are enforceable and no cross-pillar obligations exist.', 'لا يتغير في جميع الحالات – فقط بافتراض فعالية الفصل الهيكلي ونفاذ الترتيبات القانونية وعدم وجود التزامات بين الركائز.'],
    sc_base: ['Base case', 'الحالة الأساسية'], scd_base: ['no shock', 'دون صدمة'], sc_income: ['Income decline', 'تراجع الدخل'], scd_income: ['income −20%', 'الدخل −20%'], sc_rate: ['Higher financing cost', 'ارتفاع تكلفة التمويل'], scd_rate: ['rate +2 pts', 'المعدل +2 نقطة'],
    sc_value: ['Valuation decline', 'تراجع التقييم'], scd_value: ['value −25%', 'القيمة −25%'], sc_combined: ['Combined downside', 'السيناريو السلبي المجمّع'], scd_combined: ['all three', 'الثلاثة معًا'],
    lv_note: ['Amortizing financing uses a level annual payment; the profit-only option pays the financing cost each year and leaves the principal outstanding. The two stress sliders affect the figures above; the table applies its own fixed shocks to your base inputs. Rates and yields are assumptions.', 'التمويل مع سداد الأصل يُحتسب بقسط سنوي متساوٍ – وخيار سداد الأرباح فقط يدفع تكلفة التمويل سنويًا ويُبقي الأصل قائمًا. شريطا الضغط يؤثران في الأرقام أعلاه – أما الجدول فيطبّق صدماته الثابتة على مدخلاتكم الأساسية. المعدلات والعوائد افتراضات.'],

    tab0: ['Net Worth Overview', 'نظرة على صافي الثروة'], tab1: ['Financial Independence', 'الاستقلال المالي'], tab2: ['Debt Intelligence', 'تحليل المديونية'], tab3: ['Cash Flow & Liquidity', 'التدفقات والسيولة'], tab4: ['Investment Portfolio', 'المحفظة الاستثمارية'], tab5: ['Family Governance', 'الحوكمة العائلية'],
    d_hist: ['Consolidated net worth by year', 'صافي الثروة الموحّد حسب السنة'], d_3y: ['3 years', '3 سنوات'], d_5y: ['5 years', '5 سنوات'], d_year: ['Year', 'السنة'], d_amount: ['Amount', 'المبلغ'], d_change: ['Change', 'التغيّر'],
    d_alloc: ['Asset allocation by pillar', 'توزيع الأصول حسب الركيزة'], d_allocHint: ['Select a pillar to look inside it.', 'اختر ركيزة للاطلاع على مكوناتها.'], d_inside: ['composition', 'المكونات'],
    d_ceDebt: ['Assumption of this illustration: all {d} of liabilities sit in the Capital Engine, a debt-to-asset ratio of {r} for that pillar.', 'افتراض هذا المثال: جميع الالتزامات البالغة {d} تقع في محرك رأس المال – أي نسبة دين إلى أصول {r} لهذه الركيزة.'],
    d_fDebt: ['Wealth Fortress debt: zero.', 'ديون حصن الثروة: صفر.'],
    d_bridge: ['Net worth bridge from {p}', 'جسر صافي الثروة من {p}'], d_nwAt: ['Net worth, {p}', 'صافي الثروة – {p}'],
    d_ie: ['Income Engine health', 'سلامة محرك الدخل'], d_guar: ['Cross-pillar guarantees', 'الضمانات بين الركائز'],
    d_cnw: ['Consolidated net worth', 'صافي الثروة الموحّد'], d_growth1: ['Annual net worth growth', 'النمو السنوي لصافي الثروة'], d_growth2: ['Net worth growth over two years', 'نمو صافي الثروة خلال عامين'], d_since: ['since {p}', 'منذ {p}'],
    d_cover: ['Income against expenditure', 'الدخل مقابل النفقات'], d_target125: ['Income at the 1.25x target', 'الدخل عند المستهدف 1.25x'], d_coverNote: ['Ratio {r}: {b}. Passive income covers spending, with less margin than the preferred 1.25x.', 'المعدل {r}: {b}. الدخل يغطي الإنفاق – بهامش أقل من المفضّل 1.25x.'],
    d_expMix: ['Recurring expenditure', 'النفقات المتكررة'], d_ess: ['Essential', 'أساسية'], d_disc: ['Discretionary', 'اختيارية'], d_sup: ['Family support', 'دعم الأسرة'], d_char: ['Charity', 'العمل الخيري'],
    d_protReq: ['Protected asset requirement', 'الأصول المحمية المطلوبة'], d_held: ['Wealth Fortress assets held', 'أصول حصن الثروة الحالية'], d_reqAt: ['Required for 1.25x coverage', 'المطلوب لتغطية 1.25x'],
    d_reqNote: ['At the Fortress’s current income yield of {y}, reaching 1.25x would need a further {g} of debt-free income-producing assets.', 'عند عائد الدخل الحالي للحصن {y} – يتطلب بلوغ 1.25x مبلغ {g} إضافيًا من الأصول المدرّة للدخل والخالية من الديون.'],
    d_spi: ['Sustainable passive income', 'الدخل المستدام'], d_firShort: ['Independence ratio', 'معدل التغطية'],
    d_mat: ['Debt maturity profile', 'آجال استحقاق الديون'], d_maturing: ['Debt maturing', 'ديون مستحقة'], d_conc: ['Refinancing concentration: {p} of all debt falls due in {y}.', 'تركّز إعادة التمويل: {p} من إجمالي الدين يُستحق في {y}.'],
    d_byEntity: ['Debt by entity', 'الدين حسب الكيان'], d_assume: ['Stated assumption: all liabilities are borrowed by Capital Engine entities.', 'افتراض معلن: جميع الالتزامات مقترَضة من كيانات محرك رأس المال.'],
    d_exposure: ['Collateral, guarantees and ring-fencing', 'الضمانات والرهون والفصل الهيكلي'], d_collat: ['Assets standing behind the debt', 'الأصول الضامنة للدين'], d_collatN: ['Capital Engine assets only', 'أصول محرك رأس المال فقط'],
    d_fPledged: ['Wealth Fortress assets pledged', 'أصول الحصن المرهونة'], d_ring: ['Ring-fencing status', 'حالة الفصل الهيكلي'], d_ringV: ['Documented', 'موثّق'], d_ringN: ['Assumed for this illustration', 'مفترض في هذا المثال'],
    d_totalDebt: ['Total financial debt', 'إجمالي الديون المالية'], d_cost: ['Average financing cost', 'متوسط تكلفة التمويل'], d_dscrN: ['{a} income ÷ {b} debt service', '{a} دخل ÷ {b} خدمة دين'],
    d_ceLtv: ['Capital Engine debt to assets', 'دين محرك رأس المال إلى أصوله'], d_ceLtvN: ['All debt allocated to this pillar', 'جميع الدين مخصص لهذه الركيزة'], d_consLtv: ['Consolidated debt to assets', 'الدين الموحّد إلى الأصول'],
    d_cf: ['Twelve-month projected cash flow, 2027', 'التدفقات النقدية المتوقعة لاثني عشر شهرًا – 2027'], d_month: ['Month', 'الشهر'], d_open: ['Opening balance', 'الرصيد الافتتاحي'], d_inflow: ['Expected inflows', 'التدفقات الداخلة المتوقعة'], d_outflow: ['Total outflows', 'إجمالي التدفقات الخارجة'],
    d_mand: ['Mandatory expenditure', 'النفقات الإلزامية'], d_fin: ['Financing payments', 'مدفوعات التمويل'], d_commit: ['Capital commitments', 'الالتزامات الرأسمالية'], d_close: ['Closing balance', 'الرصيد الختامي'], d_low: ['Lowest balance', 'أدنى رصيد'],
    d_minLiq: ['Minimum liquidity threshold', 'الحد الأدنى للسيولة'], d_thr: ['Threshold {t}', 'الحد الأدنى {t}'],
    d_breach: ['Potential liquidity shortfall: the balance falls to {v} in {m}, below the {t} minimum, when capital commitments are drawn.', 'نقص محتمل في السيولة: ينخفض الرصيد إلى {v} في {m} – دون الحد الأدنى {t} – عند سحب الالتزامات الرأسمالية.'], d_noBreach: ['The balance stays above the minimum threshold all year.', 'يبقى الرصيد فوق الحد الأدنى طوال العام.'],
    d_arms: ['Capital Engine by investment arm', 'محرك رأس المال حسب الذراع الاستثمارية'], d_arm: ['Arm', 'الذراع'], d_value: ['Current value', 'القيمة الحالية'], d_invested: ['Invested capital', 'رأس المال المستثمر'], d_unreal: ['Unrealized return', 'العائد غير المحقق'], d_real: ['Realized return', 'العائد المحقق'],
    d_distInc: ['Dividend and distribution income', 'دخل الأرباح والتوزيعات'], d_perf: ['Performance', 'الأداء'], d_perfN: ['Performance is an invented annualized figure for illustration; it is not a track record.', 'الأداء رقم سنوي مختلق للتوضيح – وليس سجل أداء.'],
    d_allocArms: ['Capital allocation', 'توزيع رأس المال'], d_concm: ['Concentration', 'التركّز'], d_largest: ['Largest holding', 'أكبر مركز'], d_top3: ['Three largest', 'أكبر ثلاثة مراكز'], d_maturity: ['Investment maturity', 'نضج الاستثمارات'],
    d_commitAvail: ['Committed versus available capital', 'رأس المال الملتزم به مقابل المتاح'], d_committed: ['Committed, not yet drawn', 'ملتزم به وغير مسحوب'], d_available: ['Available liquidity', 'السيولة المتاحة'], d_commitN: ['Commitments are covered, but their timing matters: see Cash Flow & Liquidity.', 'الالتزامات مغطاة – لكن توقيتها مهم: راجعوا التدفقات والسيولة.'],
    d_bva: ['Family expenditure: budget against actual', 'النفقات العائلية: الميزانية مقابل الفعلي'], d_budget: ['Budget', 'الميزانية'], d_actual: ['Actual', 'الفعلي'], d_category: ['Category', 'الفئة'], d_var: ['Variance', 'الفرق'],
    d_policy: ['Governance policy compliance', 'الالتزام بسياسات الحوكمة'], d_compliant: ['Compliant', 'ملتزم'], d_reviewDue: ['Review due', 'مراجعة مستحقة'],
    d_approved: ['Approved annual budget', 'الميزانية السنوية المعتمدة'], d_actualExp: ['Actual expenditure', 'الإنفاق الفعلي'], d_vsBudget: ['against budget', 'عن الميزانية'], d_famEmp: ['Family employment costs', 'تكاليف توظيف أفراد العائلة'], d_famEmpN: ['Within family support', 'ضمن دعم الأسرة'],
    d_essShare: ['Essential share of commitments', 'حصة الالتزامات الأساسية'], d_essShareN: ['The rest is discretionary', 'والباقي اختياري'],

    s_nw: ['Initial consolidated net worth', 'صافي الثروة الموحّد الحالي'], s_cap: ['Capital available for investment', 'رأس المال المتاح للاستثمار'], s_add: ['Annual additional investment', 'الاستثمار الإضافي السنوي'],
    s_dist: ['Annual income distributions', 'توزيعات الدخل السنوية'], s_dist_h: ['Paid to the family out of the invested capital each year. Enter zero if not applicable.', 'تُدفع للعائلة من رأس المال المستثمر كل عام. أدخلوا صفرًا إن لم تنطبق.'], s_exp: ['Annual family expenditure', 'النفقات العائلية السنوية'],
    s_r1: ['Conservative return', 'العائد المتحفظ'], s_r2: ['Balanced return', 'العائد المتوازن'], s_r3: ['Growth return', 'عائد النمو'], s_r1n: ['Conservative', 'متحفظ'], s_r2n: ['Balanced', 'متوازن'], s_r3n: ['Growth', 'نمو'],
    s_other: ['Growth of the rest of the net worth', 'نمو باقي صافي الثروة'], s_other_h: ['Operating businesses, protected assets and other wealth outside the invested capital.', 'الأنشطة التشغيلية والأصول المحمية وباقي الثروة خارج رأس المال المستثمر.'], s_infl: ['Inflation', 'التضخم'],
    s_chart: ['Projected net worth under three hypothetical return scenarios', 'صافي الثروة المتوقع وفق ثلاثة سيناريوهات افتراضية للعائد'], s_after: ['After {y} years', 'بعد {y} سنة'],
    s_pnw: ['Projected net worth', 'صافي الثروة المتوقع'], s_real: ['Inflation-adjusted net worth', 'صافي الثروة بعد أثر التضخم'], s_capEnd: ['of which invested capital', 'منها رأس المال المستثمر'], s_added: ['Total additional capital invested', 'إجمالي رأس المال الإضافي المستثمر'],
    s_growth: ['Compounded investment growth', 'النمو التراكمي للاستثمار'], s_dists: ['Cumulative distributions', 'التوزيعات التراكمية'], s_otherEnd: ['Rest of the net worth', 'باقي صافي الثروة'], s_expEnd: ['Family expenditure in the final year', 'النفقات العائلية في السنة الأخيرة'], s_expCum: ['Cumulative family expenditure', 'النفقات العائلية التراكمية'],
    s_note: ['Hypothetical scenarios, not forecasts or guarantees. Each assumes the same return every year.', 'سيناريوهات افتراضية – وليست توقعات ولا ضمانات. يفترض كل منها العائد نفسه كل عام.'],
    s_capClamp: ['Capital available for investment cannot exceed net worth; it has been limited to the net worth entered.', 'رأس المال المتاح للاستثمار لا يتجاوز صافي الثروة – وقد حُدَّ بصافي الثروة المدخل.'],
    s_exhaust: ['In the {n} scenario the distributions exhaust the invested capital in year {y}.', 'في السيناريو {n} تستنفد التوزيعات رأس المال المستثمر في السنة {y}.'],

    q_of: ['Question {a} of {b}', 'السؤال {a} من {b}'], q_back: ['Back', 'السابق'], q_next: ['Next', 'التالي'], q_see: ['See my result', 'عرض النتيجة'],
    q_score: ['Illustrative resilience score', 'درجة المتانة التوضيحية'], q_resH: ['Your wealth architecture, at a glance', 'بناؤكم المالي في لمحة'],
    q_hi: ['Most of the architecture appears to be in place. The value now lies in testing it: whether what is documented would hold under stress.', 'يبدو أن معظم البناء قائم. والقيمة الآن في اختباره: هل يصمد الموثَّق تحت الضغط؟'],
    q_mid: ['Parts of the architecture are in place and others are informal or incomplete. This is the most common position for a family moving from entrepreneurial to institutional wealth.', 'بعض أجزاء البناء قائم وبعضها غير رسمي أو غير مكتمل. وهذا أكثر المواقع شيوعًا لعائلة تنتقل من الثروة الريادية إلى الثروة المؤسسية.'],
    q_lo: ['The wealth may be substantial, but its architecture is largely still to be built. That is a starting point, not a verdict.', 'قد تكون الثروة كبيرة – لكن بناءها المالي لم يكتمل بعد. وهذه نقطة بداية لا حكم نهائي.'],
    q_gapH: ['{n} visibility gap(s)', 'فجوات في وضوح الصورة: {n}'], q_gapP: ['You answered “Not sure” to the following. Not knowing is itself a finding: it usually means the information exists but has never been brought together.', 'أجبتم بـ «لست متأكدًا» عن الآتي. وعدم المعرفة نتيجة في ذاته: فهو يعني غالبًا أن المعلومة موجودة لكنها لم تُجمع في مكان واحد.'],
    q_priH: ['Where to look first', 'من أين تبدؤون'], q_allGood: ['Every dimension scored in full.', 'جميع الأبعاد حققت الدرجة الكاملة.'],
    q_disc: ['An illustrative self-diagnostic. It is not a credit rating, a suitability assessment or professional financial advice.', 'تقييم ذاتي توضيحي. وهو ليس تصنيفًا ائتمانيًا ولا تقييم ملاءمة ولا مشورة مالية مهنية.'],
    q_cta: ['Discuss Your Wealth Architecture Privately', 'ناقشوا بناءكم المالي في جلسة خاصة'], q_save: ['Download a summary', 'تنزيل الملخص'], q_again: ['Start again', 'البدء من جديد'],
    q_sumTitle: ['Family Wealth Health Assessment – summary', 'تقييم سلامة الثروة العائلية – ملخص'], q_sumSub: ['Created in your browser. Awraq Capital has not received a copy.', 'أُنشئ داخل متصفحكم. ولم تتلقَّ أوراق العالم نسخة منه.'],

    e_name: ['Please enter your full name.', 'يرجى إدخال الاسم الكامل.'], e_email: ['Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.'], e_phone: ['Please enter a telephone number, digits only.', 'يرجى إدخال رقم هاتف بالأرقام فقط.'], e_consent: ['Please confirm your consent so that we may reply.', 'يرجى تأكيد الموافقة لنتمكن من الرد.'],
    e_fix: ['Some details need attention before the request can be prepared.', 'بعض البيانات تحتاج إلى تصحيح قبل تجهيز الطلب.'],
    m_h: ['Your request has been drafted, not yet sent.', 'جُهّز طلبكم – ولم يُرسل بعد.'], m_p: ['Your email app should now be open with the message ready. Press Send there to deliver it. If nothing opened, write to {e} or copy the message below.', 'يُفترض أن تطبيق البريد لديكم مفتوح الآن والرسالة جاهزة. اضغطوا إرسال هناك لتصل إلينا. وإن لم يُفتح شيء فراسلونا على {e} أو انسخوا الرسالة.'],
    m_copy: ['Copy the message', 'نسخ الرسالة'], m_copied: ['Copied.', 'تم النسخ.'], m_copyFail: ['Copying is not available in this browser.', 'النسخ غير متاح في هذا المتصفح.']
  };
  /* Arabic for the aria-labels written in English in family-wealth.html */
  D.AL = {
    'Awraq Capital — home': 'أوراق العالم – الرئيسية', 'Sections': 'الأقسام', 'Scroll to the philosophy': 'انتقل إلى الفلسفة', 'Comparison view': 'طريقة عرض المقارنة',
    'The three pillars of the Awraq Wealth Architecture': 'الركائز الثلاث في منهجية أوراق لهندسة الثروات', 'Family Financial Independence Ratio': 'معدل تغطية النفقات العائلية بالدخل المستدام',
    'Wealth Fortress funding': 'نسبة تمويل حصن الثروة', 'Projection length': 'مدة الإسقاط', 'Capital Engine arms': 'أذرع محرك تنمية رأس المال',
    'An investment moving from Venture Development through Core Capital to the Wealth Fortress': 'استثمار ينتقل من تطوير المشاريع إلى الاستثمارات الأساسية ثم إلى حصن الثروة',
    'Previous step': 'الخطوة السابقة', 'Next step': 'الخطوة التالية', 'Risk containment between the three pillars': 'احتواء المخاطر بين الركائز الثلاث', 'Financing type': 'نوع التمويل',
    'Dashboard views': 'طرق عرض اللوحة', 'Country code': 'رمز الدولة'
  };
  return D;
});
