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
    "label": "Results & Feedback",
    "href": "#results"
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
        "id": "brokers",
        "label": "Partner brokers",
        "sub": "Check your 50% license discount"
      },
      {
        "id": "backtesting",
        "label": "Backtests",
        "sub": "Check historical market examples"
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
        "sub": "Licensing, delivery and support"
      }
    ]
  }
];

export const LEGACY_ALIASES = {
  advisors: 'bots',
  testimonials: 'results',
  feedback: 'results',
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
  'risk-management',
  'calculator',
  'timeframes',
  'vps',
  'how',
  'faq',
  'relationship-manager',
  'brokers',
  'account',
  'login',
  'register',
  'reset',
  'disclosure',
]);

export const RISK_PERCENT = 2;
export const RISK_LABEL = RISK_PERCENT + '%';
export const TERMS = [
  { key: 'monthly', label: 'Monthly', unit: 'month', months: 1 },
  { key: 'quarterly', label: 'Quarterly', unit: 'quarter', months: 3 },
  { key: 'yearly', label: 'Yearly', unit: 'year', months: 12 },
];

export const EA_PRODUCTS = {
  'ea-01': {
    id: 'ea-01', name: 'Gold Surge EA', market: 'Gold',
    prices: { monthly: 249, quarterly: 599, yearly: 1999 },
    symbols: 'XAUUSD', platforms: ['MT4', 'MT5'], interval: 'M15',
    entry: 'Gold breakout', filter: 'Spread and news',
    summary: 'Looks for a 15-minute close above the morning range in spot gold during London and New York trading.',
    steps: [
      ['Mark the range', 'Gold Surge tracks the morning high on XAUUSD. A brief move above it during a candle is too early.'],
      ['Confirm the break', 'Once a candle closes above the high, the advisor checks the spread and the scheduled news window.'],
      ['Trail the stop', 'As price moves in your favor, the trailing stop adjusts to recent gold price ranges.'],
    ],
  },
  'ea-02': {
    id: 'ea-02', name: 'Jade Flow EA', market: 'Currency',
    prices: { monthly: 199, quarterly: 499, yearly: 1599 },
    symbols: 'EURUSD · GBPUSD · USDJPY', platforms: ['MT4', 'MT5'], interval: 'H1 / M15',
    entry: 'Trend pullback', filter: 'Shared USD exposure',
    summary: 'Follows the hourly trend across three major currency pairs and waits for a pullback on the 15-minute chart.',
    steps: [
      ['Read the trend', 'Jade Flow checks the hourly direction on EURUSD, GBPUSD and USDJPY.'],
      ['Wait for a pullback', 'The advisor watches the 15-minute chart for a dip in an uptrend or a bounce in a downtrend.'],
      ['Check currency exposure', 'Buying EURUSD and GBPUSD would sell dollars twice. The advisor checks existing positions before adding that exposure.'],
    ],
  },
  'ea-03': {
    id: 'ea-03', name: 'Onyx Guard EA', market: 'Indices',
    prices: { monthly: 299, quarterly: 749, yearly: 2299 },
    symbols: 'US30 · NAS100', platforms: ['MT5'], interval: 'M15 / M5',
    entry: 'Index breakout', filter: 'Daily loss and equity',
    summary: 'Watches US30 and NAS100 for a London range breakout and checks account equity before opening a position.',
    steps: [
      ['Set the range', 'Onyx Guard uses 15-minute bars to mark the London trading range on US30 and NAS100.'],
      ['Watch the break', 'The five-minute chart shows when price moves beyond the range.'],
      ['Check the account', 'Open losses reduce available equity. New entries pause if the daily loss limit or equity floor is reached.'],
    ],
  },
};
export const advisors = Object.values(EA_PRODUCTS);
export const CONTACT_TOPICS = {
  ...Object.fromEntries(advisors.map(product => [product.id, product.name])),
  recovery: 'Account recovery',
  custom: 'Custom EA Build',
  vps: 'VPS Setup Help',
};

export const TRADING_SESSIONS = [
  { name: 'Tokyo / Asian', utcStart: 0, utcEnd: 8, hours: '00:00 – 08:00 UTC', pairs: 'USDJPY · Range Liquidity', eaNote: 'Jade Flow Selective · Gold Surge Paused' },
  { name: 'London Open', utcStart: 7, utcEnd: 16, hours: '07:00 – 16:00 UTC', pairs: 'XAUUSD · EURUSD · GBPUSD', eaNote: 'Peak breakout engine window (Gold Surge + Onyx Guard)' },
  { name: 'New York Overlap', utcStart: 12, utcEnd: 20, hours: '12:00 – 20:00 UTC', pairs: 'XAUUSD · US30 · Majors', eaNote: 'Highest volatility · Tight spread & news gate active' },
  { name: 'Rollover / Quiet', utcStart: 20, utcEnd: 24, hours: '20:00 – 00:00 UTC', pairs: 'Wide Broker Spreads', eaNote: 'Spread Guard auto-blocks all new entries' },
];

export const TIMEFRAME_GUIDE = [
  { tf: 'M5', role: 'Onyx Guard Fast Entry', avgHold: '45m – 2h', pros: 'Precise London breakout timing', cons: 'Check the broker spread at entry' },
  { tf: 'M15', role: 'Gold Surge & Jade Flow Core', avgHold: '2h – 8h', pros: 'Detects a close outside the session range', cons: 'Requires strict news pause around CPI / FOMC' },
  { tf: 'H1', role: 'Macro Direction Filter', avgHold: 'Structural context', pros: 'Filters out counter-trend noise before M15 triggers', cons: 'Check the M15 pullback separately' },
  { tf: 'H4', role: 'Swing Position Sizing Reference', avgHold: 'Multi-day benchmark', pros: 'Identifies weekly supply/demand ceilings cleanly', cons: 'Fewer setups; reserved for bespoke swing custom EAs' },
];

export const VPS_PLANS = [
  { name: 'Single workspace', hardware: '2 vCPU · 4 GB RAM', use: 'For one or two terminals', check: 'Start with a demo chart and check memory use with your usual indicators loaded.' },
  { name: 'Multiple terminals', hardware: '4 vCPU · 8 GB RAM', use: 'For several terminals', check: 'Open each terminal in turn and watch CPU use when multiple symbols update together.' },
  { name: 'Separate workspaces', hardware: '8 vCPU · 16 GB RAM', use: 'For separate account workspaces', check: 'Keep presets and logs separate. After a restart, confirm each terminal connects to the intended account.' },
];

export const FAQ_ITEMS_EXPANDED = [
  { cat: 'g', q: 'How do I get 50% off?', a: 'Open Partner brokers, choose your broker and submit your trading account for review. After approval, log in to see half-price monthly, quarterly and yearly licenses for all three EAs.' },
  { cat: 'g', q: 'Can I download the EAs today?', a: 'The three EAs are in development. You can request a quote now without paying. Download files and live results are not available yet.' },
  { cat: 'g', q: 'Can I move my license to another account?', a: 'Ask support to confirm the transfer rules for your license before switching accounts or brokers.' },
  { cat: 'g', q: 'How do payments and delivery work?', a: 'You can request a free quote by email or save it in your account. Checkout and EA downloads are unavailable while the advisors are in development.' },
  { cat: 'g', q: 'What exactly is an Expert Advisor?', a: 'A program that runs inside MetaTrader 4 or 5. It reads price data, checks the rules of a strategy and opens, manages and closes trades automatically.' },
  { cat: 'g', q: 'Do I keep full custody and control of my funds?', a: 'Yes. Shenron never holds client capital. Your EA runs locally inside your own MetaTrader account with your chosen regulated broker, and you can pause it anytime.' },
  { cat: 'g', q: 'Which brokers and funded firms are supported?', a: 'Confirm whether your broker offers the required MetaTrader version, markets and symbol specifications. For funded accounts, check the firm’s automation rules before enabling an EA.' },
  { cat: 'c', q: 'Can you code my manual strategy into a custom EA?', a: 'Yes. Send the indicators, trading window, entry and exit rules, plus one annotated chart. We’ll help specify what the EA should do when two signals conflict.' },
  { cat: 'c', q: 'Is my custom trading strategy kept confidential?', a: 'Strictly private under NDA terms if requested. We never resell client custom logic, and complete source code can be transferred directly upon handoff.' },
  { cat: 't', q: 'When do I need a VPS?', a: 'A Windows VPS can keep MetaTrader running when your computer is off. Check the connection from the VPS to your broker’s trading server before going live.' },
  { cat: 't', q: 'Do Shenron EAs use Grid, Martingale, or averaging down?', a: 'No. Every ready-made Shenron EA enforces single-entry fixed % risk and a mandatory Stop Loss before firing orders.' },
  { cat: 'r', q: 'Are profits guaranteed and what is realistic drawdown?', a: 'No automated system guarantees future profits. Review dated strategy reports and demo results before going live. Real spreads, gaps and volatility can change outcomes.' },
];
