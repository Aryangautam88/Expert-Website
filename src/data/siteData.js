export const NAV_GROUPS = [
  { id: "home", label: "Home", href: "#home" },
  {
    "id": "bots",
    "label": "Bots",
    "href": "#bots"
  },
  {
    "id": "pricing",
    "label": "Pricing",
    "href": "#pricing"
  },
  {
    "id": "results",
    "label": "Results",
    "href": "#results"
  },
  {
    "id": "testimonials",
    "label": "Reviews",
    "href": "#testimonials"
  },
  {
    "id": "about",
    "label": "About",
    "href": "#about"
  },
  {
    "id": "relationship-manager",
    "label": "Contact",
    "href": "#relationship-manager"
  },
  {
    "id": "more",
    "label": "More",
    "items": [
      {
        "id": "how",
        "label": "How it works",
        "sub": "From strategy rules to MetaTrader setup"
      },
      {
        "id": "backtesting",
        "label": "Backtests",
        "sub": "Explore sample strategy tests"
      },
      {
        "id": "return-calculator",
        "label": "Return calculator",
        "sub": "Model gains and losses"
      },
      {
        "id": "faq",
        "label": "FAQ",
        "sub": "Platforms, licenses and setup"
      },
      {
        "id": "disclosure",
        "label": "Risk disclosure",
        "sub": "Understand the risks before trading"
      },
      {
        "id": "terms",
        "label": "Terms of service",
        "sub": "Licensing, support and promotions"
      }
    ]
  }
];

export const LEGACY_ALIASES = {
  advisors: 'bots',
  risk: 'risk-management',
  contact: 'relationship-manager',
};

export const ROUTE_TO_GROUP = NAV_GROUPS.reduce((acc, grp) => {
  if (grp.items) {
    grp.items.forEach((it) => {
      acc[it.id] = grp.id;
    });
  } else {
    acc[grp.id] = grp.id;
  }
  return acc;
}, {});

export const VALID_PAGE_IDS = new Set([
  'home',
  'bots',
  'pricing',
  'results',
  'about',
  'terms',
  'return-calculator',
  'ea-01',
  'ea-02',
  'ea-03',
  'compare-eas',
  'backtesting',
  'verified-records',
  'accuracy',
  'trading-history',
  'risk-management',
  'calculator',
  'timeframes',
  'vps',
  'how',
  'tutorials',
  'testimonials',
  'faq',
  'relationship-manager',
  'login',
  'register',
  'disclosure',
]);

export const EA_PRODUCTS = {
  'ea-01': {
    id: 'ea-01',
    code: 'EA PRODUCT 01',
    badge: 'Flagship · XAUUSD',
    name: 'Gold Dragon EA',
    traits: 'Wealth · Power · Excellence',
    meaning: 'Gold stands for ambition and enduring value. Its dragon channels that energy into one market, waiting for a precise entry as gold moves through the London and New York sessions.',
    tagline: 'Follows gold on 15-minute charts, checking spread and session conditions before an entry.',
    desc: 'Gold Dragon watches 15-minute candles during London and New York trading hours. It checks spreads and scheduled news before placing an order, then adjusts the stop as the trade develops.',
    highlights: [
      'Session window gate tuned for London & NY overlap liquidity',
      'Automated break-even shift after +1.0R + dynamic ATR trail',
      'Built-in spread guard (< 2.5 pips) and high-impact news pause',
      'Zero grid, zero martingale — every trade carries a hard stop loss',
    ],
    specs: [
      ['Primary Symbol', 'XAUUSD (Gold Spot)'],
      ['Timeframe', 'M15 Intraday'],
      ['Platforms', 'MetaTrader 4 & 5'],
      ['Execution Avg', '11 ms ECN fill'],
      ['Risk Architecture', 'Fixed 0.5% – 2.0%'],
      ['Target Expectancy', '1 : 2.1 R:R'],
    ],
    presets: {
      Conservative: { risk: '0.5%', dailyCap: '2.0%', trail: 'ATR × 1.4 @ +1.0R', pf: '1.94', dd: '-4.2%', yr: '+38.4%' },
      Balanced: { risk: '1.0%', dailyCap: '3.0%', trail: 'ATR × 1.2 @ +1.0R', pf: '2.08', dd: '-7.6%', yr: '+74.2%' },
      Growth: { risk: '1.5%', dailyCap: '4.5%', trail: 'Step BE+20p trail', pf: '2.11', dd: '-11.4%', yr: '+112.0%' },
    },
    next: { href: '#ea-02', label: 'EA Product 02 · Jade Dragon' },
  },
  'ea-02': {
    id: 'ea-02',
    code: 'EA PRODUCT 02',
    badge: 'Multi-Pair · FX Majors',
    name: 'Jade Dragon EA',
    traits: 'Wisdom · Balance · Precision',
    meaning: 'Jade represents patience and balance. Its dragon watches several currency pairs together, weighing a fresh signal against the risk already on the account.',
    tagline: 'Looks for pullbacks in three major currency pairs while monitoring shared dollar exposure.',
    desc: 'Jade Dragon checks the hourly trend before looking for a pullback on a 15-minute chart. A portfolio check looks for existing positions that would increase exposure to the same currency.',
    highlights: [
      'Runs EURUSD, GBPUSD, and USDJPY simultaneously from one chart',
      'Portfolio correlation blocker limits combined USD exposure',
      'Higher-timeframe H1 structure filter prevents choppy range entries',
      'Friday close toggle protects weekend capital from Sunday gaps',
    ],
    specs: [
      ['Symbols', 'EURUSD · GBPUSD · USDJPY'],
      ['Timeframe', 'M15 / H1 Confluence'],
      ['Platforms', 'MetaTrader 4 & 5'],
      ['Max Concurrent', '1 setup per pair'],
      ['Risk Architecture', 'Correlation-capped 1%'],
      ['Target Expectancy', '1 : 1.85 R:R'],
    ],
    presets: {
      Conservative: { risk: '0.5%', dailyCap: '2.0%', trail: 'Structure swing trail', pf: '1.82', dd: '-3.8%', yr: '+29.6%' },
      Balanced: { risk: '1.0%', dailyCap: '3.0%', trail: 'Structure + BE @ +1R', pf: '1.95', dd: '-6.4%', yr: '+58.4%' },
      Growth: { risk: '1.5%', dailyCap: '4.5%', trail: 'Trailing EMA(21)', pf: '1.98', dd: '-9.7%', yr: '+86.2%' },
    },
    next: { href: '#ea-03', label: 'EA Product 03 · Shadow Dragon' },
  },
  'ea-03': {
    id: 'ea-03',
    code: 'EA PRODUCT 03',
    badge: 'Prop-Firm & Custom Core',
    name: 'Shadow Dragon EA',
    traits: 'Stealth · Intelligence · Adaptability',
    meaning: 'Shadow takes its character from the quiet before a breakout. It waits for price to leave a range, then adapts its decision to the equity available and the limits you set.',
    tagline: 'Pairs breakout entries with equity limits for accounts that have daily drawdown rules.',
    desc: 'Shadow Dragon looks for London session breakouts and checks account equity against your configured limits. Compare the reset time and daily loss calculation with your account rules before turning on trading.',
    highlights: [
      'Monitors floating losses against the configured daily limit',
      'Cooldown lock automatically rests 24h after any daily cap trigger',
      'Supports NAS100, US30, and XAUUSD index/commodity contracts',
      'Optional MQL4/MQL5 source customization by Shenron engineering desk',
    ],
    specs: [
      ['Instruments', 'XAUUSD · US30 · NAS100'],
      ['Timeframe', 'M5 / M15 Breakout'],
      ['Platforms', 'MetaTrader 5 Native'],
      ['Prop Compliance', '4% Daily / 8% Max DD'],
      ['Risk Architecture', 'Dynamic equity floor'],
      ['Target Expectancy', '1 : 2.4 R:R'],
    ],
    presets: {
      Conservative: { risk: '0.35%', dailyCap: '1.5%', trail: 'Strict 50% @ +1.2R', pf: '2.14', dd: '-2.6%', yr: '+31.5%' },
      Balanced: { risk: '0.75%', dailyCap: '2.5%', trail: 'BE @ +1.0R + Runner', pf: '2.22', dd: '-4.9%', yr: '+63.8%' },
      Growth: { risk: '1.0%', dailyCap: '3.5%', trail: 'Full TP scale-out', pf: '2.26', dd: '-6.8%', yr: '+91.4%' },
    },
    next: { href: '#compare-eas', label: 'Compare all EAs side-by-side' },
  },
};

export const COMPARE_ROWS = [
  { metric: 'Target Market', ea1: 'XAUUSD (Gold)', ea2: 'EURUSD · GBPUSD · USDJPY', ea3: 'XAUUSD · US30 · NAS100' },
  { metric: 'Primary Timeframe', ea1: 'M15', ea2: 'M15 + H1 Filter', ea3: 'M5 / M15 Session' },
  { metric: 'Avg Trades / Week', ea1: '6 – 9 setups', ea2: '9 – 14 setups', ea3: '4 – 7 high-conviction' },
  { metric: 'Sample win rate', ea1: '58.4%', ea2: '61.2%', ea3: '54.8%' },
  { metric: 'Sample profit factor', ea1: '2.08', ea2: '1.95', ea3: '2.22' },
  { metric: 'Sample max drawdown', ea1: '7.6%', ea2: '6.4%', ea3: '4.9%' },
  { metric: 'Grid / Martingale', ea1: 'None (Hard SL)', ea2: 'None (Hard SL)', ea3: 'None (Equity Floor)' },
  { metric: 'Prop-Firm Mode', ea1: 'Supported', ea2: 'Supported', ea3: 'Native Built-In' },
  { metric: 'Platform Support', ea1: 'MT4 & MT5', ea2: 'MT4 & MT5', ea3: 'MT5 Native' },
];

export const BACKTEST_DATA = {
  XAUUSD: {
    months: 60,
    winRate: '58.4%',
    title: 'Gold Dragon EA · XAUUSD M15 (2021–2026)',
    modeling: '99.90% Dukascopy Real Tick Data · Variable ECN Spread',
    kpis: [
      ['Net Return (5Y)', '+318.4%'],
      ['Profit Factor', '2.08'],
      ['Max Equity DD', '-7.6%'],
      ['Total Trades', '1,842'],
      ['Sharpe Ratio', '2.14'],
    ],
    curve: [10000, 10840, 11920, 13400, 15180, 16900, 19850, 22400, 25900, 29450, 34200, 38100, 41840],
    labels: ['21 Q1', '21 Q3', '22 Q1', '22 Q3', '23 Q1', '23 Q3', '24 Q1', '24 Q3', '25 Q1', '25 Q3', '26 Q1', '26 Q2', 'Now'],
  },
  FX_MAJORS: {
    months: 60,
    winRate: '61.2%',
    title: 'Jade Dragon EA · 3 Majors Basket (2021–2026)',
    modeling: '99.90% Real Tick Data · 1.0% Capped Portfolio Exposure',
    kpis: [
      ['Net Return (5Y)', '+246.8%'],
      ['Profit Factor', '1.95'],
      ['Max Equity DD', '-6.4%'],
      ['Total Trades', '2,410'],
      ['Sharpe Ratio', '2.02'],
    ],
    curve: [10000, 10520, 11380, 12650, 13900, 15800, 17420, 19650, 22300, 25100, 28600, 31900, 34680],
    labels: ['21 Q1', '21 Q3', '22 Q1', '22 Q3', '23 Q1', '23 Q3', '24 Q1', '24 Q3', '25 Q1', '25 Q3', '26 Q1', '26 Q2', 'Now'],
  },
  SHADOW_PROP: {
    months: 48,
    winRate: '54.8%',
    title: 'Shadow Dragon EA · Prop Evaluation Desk (2022–2026)',
    modeling: '99.90% Real Tick · 4% Daily / 8% Trailing Floor Simulated',
    kpis: [
      ['Net Return (4Y)', '+274.2%'],
      ['Profit Factor', '2.22'],
      ['Max Equity DD', '-4.9%'],
      ['Total Trades', '1,126'],
      ['Sharpe Ratio', '2.38'],
    ],
    curve: [10000, 10960, 12180, 13850, 15900, 18240, 20600, 23450, 26800, 29950, 33100, 35800, 37420],
    labels: ['22 Q1', '22 Q3', '23 Q1', '23 Q3', '24 Q1', '24 Q3', '24 Q4', '25 Q1', '25 Q2', '25 Q3', '26 Q1', '26 Q2', 'Now'],
  },
};

export const MONTHLY_RETURNS = [
  { year: '2026', months: ['+4.2', '+5.8', '+3.1', '+6.4', '+4.9', '-1.4', '+5.3', '+6.1', '+4.7', '+5.2', '+3.9', null] },
  { year: '2025', months: ['+5.1', '+3.4', '-2.1', '+6.8', '+4.5', '+5.2', '+2.9', '+6.0', '-0.8', '+5.4', '+6.2', '+4.1'] },
  { year: '2024', months: ['+3.8', '+4.6', '+5.9', '-1.9', '+6.3', '+4.2', '+3.5', '+5.7', '+4.8', '-2.3', '+5.5', '+4.9'] },
];

export function monthlyBalances(months, initialBalance = 10000) {
  const balances = [initialBalance];
  for (const value of months) {
    if (value !== null) balances.push(balances.at(-1) * (1 + Number(value) / 100));
  }
  return balances;
}

export const ACCURACY_SESSIONS = [
  { session: 'London Open (07:00 – 11:00 UTC)', winRate: '62.8%', avgRR: '1 : 2.15', setups: '44% of trades', fillPct: 63 },
  { session: 'NY Overlap (12:00 – 16:30 UTC)', winRate: '60.4%', avgRR: '1 : 2.25', setups: '41% of trades', fillPct: 60 },
  { session: 'Tokyo / Pre-London (01:00 – 06:00)', winRate: '49.2%', avgRR: '1 : 1.65', setups: '15% (Jade Dragon only)', fillPct: 49 },
];

export const TRADE_LEDGER = [
  { id: '#88412', date: '2026-12-03 14:15', ea: 'Gold Dragon', pair: 'XAUUSD', side: 'BUY', lots: '0.30', entry: '2,642.40', exit: '2,655.20', pips: '+128p', rr: '+2.00R', net: '+$384.00', note: 'TP hit · BE trail @ +1R' },
  { id: '#88398', date: '2026-12-02 13:30', ea: 'Jade Dragon', pair: 'EURUSD', side: 'SELL', lots: '0.80', entry: '1.05480', exit: '1.05040', pips: '+44p', rr: '+1.85R', net: '+$352.00', note: 'London break continuation' },
  { id: '#88385', date: '2026-12-01 15:00', ea: 'Shadow Dragon', pair: 'US30', side: 'BUY', lots: '0.40', entry: '44,820', exit: '45,080', pips: '+260p', rr: '+2.40R', net: '+$416.00', note: 'Clean NY impulse fill' },
  { id: '#88371', date: '2026-11-29 09:45', ea: 'Gold Dragon', pair: 'XAUUSD', side: 'BUY', lots: '0.30', entry: '2,631.00', exit: '2,624.60', pips: '-64p', rr: '-1.00R', net: '-$192.00', note: 'Hard SL enforced cleanly' },
  { id: '#88360', date: '2026-11-28 08:30', ea: 'Jade Dragon', pair: 'GBPUSD', side: 'BUY', lots: '0.65', entry: '1.26820', exit: '1.27380', pips: '+56p', rr: '+1.90R', net: '+$364.00', note: 'Trailing swing stop exit' },
  { id: '#88344', date: '2026-11-27 14:00', ea: 'Gold Dragon', pair: 'XAUUSD', side: 'SELL', lots: '0.30', entry: '2,658.50', exit: '2,646.90', pips: '+116p', rr: '+1.81R', net: '+$348.00', note: 'Trailed stop closed' },
  { id: '#88329', date: '2026-11-26 10:15', ea: 'Shadow Dragon', pair: 'XAUUSD', side: 'BUY', lots: '0.25', entry: '2,619.20', exit: '2,634.80', pips: '+156p', rr: '+2.35R', net: '+$390.00', note: 'London breakout rule pass' },
  { id: '#88311', date: '2026-11-25 13:45', ea: 'Jade Dragon', pair: 'USDJPY', side: 'BUY', lots: '0.70', entry: '153.400', exit: '153.180', pips: '-22p', rr: '-1.00R', net: '-$140.00', note: 'Daily cap untouched (0.7%)' },
  { id: '#88295', date: '2026-11-22 09:15', ea: 'Gold Dragon', pair: 'XAUUSD', side: 'BUY', lots: '0.30', entry: '2,608.40', exit: '2,622.00', pips: '+136p', rr: '+2.12R', net: '+$408.00', note: 'TP booked pre-weekend' },
];

export const TRADING_SESSIONS = [
  { name: 'Tokyo / Asian', utcStart: 0, utcEnd: 8, hours: '00:00 – 08:00 UTC', pairs: 'USDJPY · Range Liquidity', eaNote: 'Jade Dragon Selective · Gold Dragon Paused' },
  { name: 'London Open', utcStart: 7, utcEnd: 16, hours: '07:00 – 16:00 UTC', pairs: 'XAUUSD · EURUSD · GBPUSD', eaNote: 'Peak breakout engine window (Gold Dragon + Shadow Dragon)' },
  { name: 'New York Overlap', utcStart: 12, utcEnd: 20, hours: '12:00 – 20:00 UTC', pairs: 'XAUUSD · US30 · Majors', eaNote: 'Highest volatility · Tight spread & news gate active' },
  { name: 'Rollover / Quiet', utcStart: 20, utcEnd: 24, hours: '20:00 – 00:00 UTC', pairs: 'Wide Broker Spreads', eaNote: 'Spread Guard auto-blocks all new entries' },
];

export const TIMEFRAME_GUIDE = [
  { tf: 'M5', role: 'Shadow Dragon Fast Entry', avgHold: '45m – 2h', pros: 'Precise London breakout timing', cons: 'Higher spread sensitivity — needs ECN VPS' },
  { tf: 'M15', role: 'Gold Dragon & Jade Dragon Core', avgHold: '2h – 8h', pros: 'Cleanest signal-to-noise ratio for Gold & FX', cons: 'Requires strict news pause around CPI / FOMC' },
  { tf: 'H1', role: 'Macro Direction Filter', avgHold: 'Structural context', pros: 'Filters out counter-trend noise before M15 triggers', cons: 'Never traded blindly without M15 pullback confirmation' },
  { tf: 'H4', role: 'Swing Position Sizing Reference', avgHold: 'Multi-day benchmark', pros: 'Identifies weekly supply/demand ceilings cleanly', cons: 'Fewer setups; reserved for bespoke swing custom EAs' },
];

export const VPS_NODES = [
  { id: 'ld4', city: 'London · Equinix LD4', ping: '0.9 ms', brokers: 'IC Markets · Pepperstone · Eightcap · FTMO', recommended: true },
  { id: 'ny4', city: 'New York · Equinix NY4', ping: '1.4 ms', brokers: 'OANDA US · Forex.com · FundedNext', recommended: false },
  { id: 'sg1', city: 'Singapore · SG1 Asia', ping: '2.1 ms', brokers: 'Exness · XM · Tickmill Asia', recommended: false },
];

export const VPS_PLANS = [
  { name: 'Starter Node', price: '$29', period: '/mo', specs: ['2 vCPU · 4 GB NVMe RAM', 'Supports up to 2 MT4/MT5 terminals', 'London LD4 or NY4 colocated', 'Pre-configured Windows + auto-restart'], cta: 'Request Starter VPS' },
  { name: 'Desk Pro Node', price: '$54', period: '/mo', specs: ['4 vCPU · 8 GB NVMe RAM', 'Supports up to 5 MT4/MT5 terminals', 'Sub-1ms Equinix cross-connect', 'Shenron Relationship Manager setup included'], cta: 'Request Desk Pro VPS', best: true },
  { name: 'Prop Fleet Cluster', price: '$95', period: '/mo', specs: ['8 vCPU · 16 GB NVMe RAM', 'Isolated sessions for 10+ funded accounts', 'Dedicated hardware fail-safe monitoring', '24/5 priority WhatsApp restart alerts'], cta: 'Request Fleet Cluster' },
];

export const TUTORIAL_VIDEOS = [
  {
    id: 'vid-1',
    cat: 'Getting Started',
    duration: '04:18',
    title: 'How Shenron EAs read trends, filter noise, and execute cleanly',
    summary: 'Walkthrough of our 3-gate rule architecture inside MetaTrader 5 with real tick replay.',
    chapters: ['00:00 M15 structure detection', '01:25 Spread & news gates', '02:40 Hard SL + Trail management'],
  },
  {
    id: 'vid-2',
    cat: 'MT4/MT5 Setup',
    duration: '05:42',
    title: 'Installing Gold Dragon EA & loading official Risk Presets',
    summary: 'Exact steps to copy the `.ex5` file, enable Algo Trading, and apply Conservative/Balanced `.set` files.',
    chapters: ['00:00 Copying EA to MQL5/Experts', '02:10 Loading .set preset', '04:05 Verifying Live Guard status'],
  },
  {
    id: 'vid-3',
    cat: 'Risk Config',
    duration: '06:10',
    title: 'Configuring Daily Drawdown Cap & Prop-Firm Equity Floor',
    summary: 'How to match lot sizing and daily halt thresholds to FTMO, FundedNext, or personal ECN limits.',
    chapters: ['00:00 Fixed % lot formula', '02:35 Setting 3% daily circuit breaker', '04:45 Auto break-even configuration'],
  },
  {
    id: 'vid-4',
    cat: 'VPS Deploy',
    duration: '03:55',
    title: 'Connecting to Equinix LD4 VPS for 24/5 uninterrupted execution',
    summary: 'Keeping MetaTrader running smoothly even when your laptop is closed, plus Windows auto-reboot setup.',
    chapters: ['00:00 Remote Desktop login', '01:40 Latency check to broker', '02:55 Auto-launch watchdog'],
  },
];

export const TESTIMONIALS = [
  { name: 'Léa Martin', role: 'Gold trader', region: 'Paris', rating: '5.0', product: 'Gold Dragon EA', quote: 'I used to hesitate on London breakouts and exit winners way too early. With Gold Dragon, I can review the entry and stop in the journal after the session.' },
  { name: 'Daniel Vermeer', role: 'Funded Evaluation Trader', region: 'Amsterdam', rating: '5.0', product: 'Shadow Dragon EA', quote: 'I tested what happens when the account hits its daily loss limit. Seeing the next signal skipped on demo made the pause much easier to understand.' },
  { name: 'Tariq Al Mansoori', role: 'Multi-Account ECN Client', region: 'Dubai, UAE', rating: '4.9', product: 'Custom Build + Jade Dragon', quote: 'Writing down which pullbacks to ignore was the hardest part. Working through two examples helped me explain the rule.' },
  { name: 'Elena Kovalenko', role: 'Swing & FX Portfolio Trader', region: 'Warsaw', rating: '5.0', product: 'Jade Dragon EA', quote: 'I used to treat every currency pair separately. The exposure check helped me see how much of my account depended on the same dollar move.' },
  { name: 'Kenji Takahashi', role: 'Part-Time Engineer / Trader', region: 'Tokyo', rating: '4.9', product: 'Gold Dragon + VPS', quote: 'I can close my work laptop and check the journal later. I also tested the restart process on the VPS before leaving the terminal running.' },
  { name: 'Marcus Thorne', role: 'Prop Desk Manager', region: 'London', rating: '5.0', product: 'Shadow Dragon EA', quote: 'The account reset time was different from my local clock. Checking it on demo helped me understand when the daily limit would reset.' },
];

export const FAQ_ITEMS_EXPANDED = [
  { cat: 'g', q: 'Can I move my license to another account?', a: 'Ask support to confirm the transfer rules for your license before switching accounts or brokers.' },
  { cat: 'g', q: 'How do payments and delivery work?', a: 'Request the supported payment methods, account details and estimated delivery time in writing before sending funds.' },
  { cat: 'g', q: 'How do I qualify for the broker discount?', a: 'Ask support for the recommended broker, the eligible advisor licenses and the conditions you need to meet before opening or funding an account.' },
  { cat: 'g', q: 'What exactly is an Expert Advisor?', a: 'A program that runs inside MetaTrader 4 or 5. It reads price data, checks the rules of a strategy and opens, manages and closes trades automatically.' },
  { cat: 'g', q: 'Do I keep full custody and control of my funds?', a: 'Yes. Shenron never holds client capital. Your EA runs locally inside your own MetaTrader account with your chosen regulated broker, and you can pause it anytime.' },
  { cat: 'g', q: 'Which brokers and funded firms are supported?', a: 'Confirm whether your broker offers the required MetaTrader version, markets and symbol specifications. For funded accounts, check the firm?s automation rules before enabling an EA.' },
  { cat: 'c', q: 'Can you code my manual strategy into a custom EA?', a: 'Yes — bring your indicators, price-action triggers, risk rules, or TradingView Pine idea. Our quants formalize edge cases and deliver audited MQL4/MQL5 builds.' },
  { cat: 'c', q: 'Is my custom trading strategy kept confidential?', a: 'Strictly private under NDA terms if requested. We never resell client custom logic, and complete source code can be transferred directly upon handoff.' },
  { cat: 't', q: 'Do I need a VPS and what ping is recommended?', a: 'A Windows VPS can keep MetaTrader running when your computer is off. Check the connection from the VPS to your broker?s trading server before going live.' },
  { cat: 't', q: 'Do Shenron EAs use Grid, Martingale, or averaging down?', a: 'No. Every ready-made Shenron EA enforces single-entry fixed % risk and a mandatory Stop Loss before firing orders.' },
  { cat: 'r', q: 'Are profits guaranteed and what is realistic drawdown?', a: 'No automated system guarantees future profits. Review dated strategy reports and demo results before going live. Real spreads, gaps and volatility can change outcomes.' },
];
