import React, { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import './Home.css';
import './pages/Subpages.css';
import {
  FAQ_ITEMS_EXPANDED,
  LEGACY_ALIASES,
  NAV_GROUPS,
  ROUTE_TO_GROUP,
  VALID_PAGE_IDS,
} from './data/siteData';
import { CompareEasPage, ProductDetailPage } from './pages/ProductsPages';
import {
  AccuracyPage,
  BacktestingPage,
  TradingHistoryPage,
  VerifiedRecordsPage,
} from './pages/PerformancePages';
import {
  CalculatorPage,
  RiskManagementPage,
  TimeframesPage,
  VpsServicesPage,
} from './pages/ToolsPages';
import { TestimonialsPage, TutorialsPage } from './pages/ResourcesPages';
import { AuthPage, RelationshipManagerPage } from './pages/SupportAndAuthPages';

const INITIAL_SWITCHES = [
  { key: 'daily', title: 'Daily loss cap', desc: 'Stops new trades after 3% daily loss', on: true },
  { key: 'equity', title: 'Equity stop', desc: 'Closes all below your account floor', on: true },
  { key: 'news', title: 'News pause', desc: 'No entries 15 min around major news', on: true },
  { key: 'spread', title: 'Spread guard', desc: 'Skips entries when spreads widen', on: true },
  { key: 'weekend', title: 'Weekend close', desc: 'Flattens positions on Friday', on: false },
];

const getHashRoute = () => {
  const raw = window.location.hash.slice(1);
  const h = LEGACY_ALIASES[raw] || raw;
  return VALID_PAGE_IDS.has(h) ? h : 'home';
};

function HeroPanel({ interactive = true }) {
  return (
    <div className="panel">
      <div className="h2-grid">
        <div className="h2-copy">
          <span className="chip">
            <i />
            Expert Advisors for MT4 &amp; MT5
          </span>
          <h1>
            <span className="ln">
              <span>Automated trading,</span>
            </span>
            <span className="ln">
              <span className="grad">radically disciplined.</span>
            </span>
          </h1>
          <p className="lede">
            Shenron turns your trading rules into an Expert Advisor that runs 24/5 on MetaTrader,
            with hard risk limits coded into every single order.
          </p>
          <div className="row">
            <a
              href="#contact"
              className={`btn btn-gold${interactive ? ' mag' : ''}`}
              tabIndex={interactive ? undefined : -1}
            >
              Build my EA{' '}
              <svg>
                <use href="#arr" />
              </svg>
            </a>
            <a
              href="#advisors"
              className="btn btn-ghost"
              tabIndex={interactive ? undefined : -1}
            >
              Explore EAs
            </a>
          </div>
          <div className="h2-stats">
            <div>
              <b>24/5</b>
              <span>Runs on MetaTrader</span>
            </div>
            <div>
              <b>3</b>
              <span>EA products</span>
            </div>
            <div>
              <b>5</b>
              <span>Risk guards per order</span>
            </div>
          </div>
        </div>

        <div className="h2-vis">
          <div className="ui h2-c1">
            <div className="ui-h">
              Gold Dragon EA <span className="live">RUNNING</span>
            </div>
            <div className="ui-b">
              <div className="ui-row">
                <span className="ui-k">Symbol</span>
                <span className="ui-v">XAUUSD · M15</span>
              </div>
              <div className="ui-row">
                <span className="ui-k">Trading</span>
                <span className="sw on" />
              </div>
              <div className="ui-row">
                <span className="ui-k">News filter</span>
                <span className="sw on" />
              </div>
            </div>
          </div>

          <div className="ui h2-c2">
            <div className="ui-h">Risk today</div>
            <div className="ui-b">
              <div className="ui-row">
                <span className="ui-k">Per trade</span>
                <span className="ui-v">1.0%</span>
              </div>
              <div>
                <div className="ui-row" style={{ marginBottom: 6 }}>
                  <span className="ui-k">Daily cap used</span>
                  <span className="ui-v">0.4 / 3%</span>
                </div>
                <div className="meterbar">
                  <i style={{ width: '14%' }} />
                </div>
              </div>
              <div className="logline">
                <em>●</em> Spread guard passed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TV_SYMBOLS = [
  { id: 'OANDA:XAUUSD', label: 'XAUUSD' },
  { id: 'OANDA:EURUSD', label: 'EURUSD' },
  { id: 'COINBASE:BTCUSD', label: 'BTCUSD' },
];

const BOT_STAGES = [
  {
    id: 0,
    num: '01',
    label: 'Detect Setup',
    tag: '24/5 Rule Scan',
    title: 'Waits for confirmed candle structure',
    desc: 'Monitors M15 trend alignment and breakout rules continuously, ignoring mid-bar spikes until candle close confirms.',
    facts: ['Trigger: Candle close', 'Filter: Trend aligned', 'Emotions: Zero'],
  },
  {
    id: 1,
    num: '02',
    label: 'Verify Risk',
    tag: 'Pre-Trade Guard',
    title: 'Checks spread, drawdown & lot size first',
    desc: 'Before any order leaves MetaTrader, the EA verifies live broker spread, daily drawdown limits, and sizes your exact 1% risk lot.',
    facts: ['Risk: Fixed 1.0%', 'Max spread: 2.5 pips', 'Daily DD cap: Guarded'],
  },
  {
    id: 2,
    num: '03',
    label: 'Execute & Trail',
    tag: 'Auto Management',
    title: 'Places SL/TP on entry & trails profit',
    desc: 'Sends the order in ~11ms with hard Stop Loss and Take Profit attached, then shifts Stop Loss to break-even once +1R hits.',
    facts: ['Speed: ~11ms fill', 'Reward ratio: 1 : 2.0', 'Trailing SL: Automatic'],
  },
];

function BotTradeDemo() {
  const [step, setStep] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  const [tvSymbol, setTvSymbol] = useState(TV_SYMBOLS[0].id);
  const rootRef = useRef(null);
  const tvWrapRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const el = rootRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.2 }
    );
    if (el) io.observe(el);

    const timer = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      if (!visibleRef.current) return;
      setStep((prev) => (prev + 1) % BOT_STAGES.length);
    }, 3200);

    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [pausedUntil]);

  useEffect(() => {
    const host = tvWrapRef.current;
    if (!host) return;
    host.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.textContent = JSON.stringify({
      autosize: true,
      symbol: tvSymbol,
      interval: '15',
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '1',
      locale: 'en',
      backgroundColor: '#05150d',
      gridColor: 'rgba(111, 219, 163, 0.08)',
      hide_top_toolbar: true,
      hide_side_toolbar: true,
      allow_symbol_change: false,
      save_image: false,
      calendar: false,
      hide_volume: true,
      support_host: 'https://www.tradingview.com',
    });

    host.appendChild(script);

    return () => {
      host.innerHTML = '';
    };
  }, [tvSymbol]);

  const handleSelectStep = (idx) => {
    setStep(idx);
    setPausedUntil(Date.now() + 8000);
  };

  const active = BOT_STAGES[step];
  const activeSymLabel = TV_SYMBOLS.find((s) => s.id === tvSymbol)?.label || 'XAUUSD';

  return (
    <div className="bot-card" ref={rootRef} aria-label="Live TradingView chart and automated bot execution overview">
      <div className="bot-head">
        <div className="bot-title">
          <span className="bot-live-dot" aria-hidden="true" />
          <span className="bot-pair">Gold Dragon EA · {activeSymLabel} M15</span>
        </div>
        <div className="bot-syms" role="group" aria-label="Select live TradingView instrument">
          {TV_SYMBOLS.map((sym) => (
            <button
              key={sym.id}
              type="button"
              className={`bot-sym${tvSymbol === sym.id ? ' on' : ''}`}
              onClick={() => setTvSymbol(sym.id)}
            >
              {sym.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live TradingView Embed Chart */}
      <div className="bot-tv-wrap">
        <div className="bot-tv-fallback" aria-hidden="true">
          Connecting live {tvSymbol} feed from TradingView...
        </div>
        <div className="tradingview-widget-container" style={{ height: '100%', width: '100%' }}>
          <div
            ref={tvWrapRef}
            className="tradingview-widget-container__widget"
            style={{ height: '100%', width: '100%' }}
          />
        </div>
      </div>

      <div className="bot-tv-attr-row">
        <a
          className="bot-tv-attr"
          href={`https://www.tradingview.com/symbols/${tvSymbol.replace(':', '-')}/`}
          rel="noopener nofollow noreferrer"
          target="_blank"
        >
          Live {activeSymLabel} feed by TradingView
        </a>
      </div>

      {/* Simple 3-Step Informative Guide */}
      <div className="bot-steps" role="tablist" aria-label="How our bot trades">
        {BOT_STAGES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            role="tab"
            aria-selected={step === idx}
            className={`bot-step${step === idx ? ' on' : ''}${idx < step ? ' done' : ''}`}
            onClick={() => handleSelectStep(idx)}
          >
            <span className="bot-step-n">{st.num}</span>
            <span className="bot-step-t">{st.label}</span>
          </button>
        ))}
      </div>

      <div className="bot-insight" aria-live="polite">
        <div className="bot-insight-top">
          <h4>{active.title}</h4>
          <span className="bot-insight-tag">{active.tag}</span>
        </div>
        <p className="bot-insight-p">{active.desc}</p>
        <div className="bot-insight-meta">
          {active.facts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [page, setPage] = useState(getHashRoute);
  const [leaving, setLeaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);
  const navRef = useRef(null);

  // Risk calculator state
  const [instrument, setInstrument] = useState('XAUUSD');
  const [bal, setBal] = useState(10000);
  const [rsk, setRsk] = useState(1);
  const [sl, setSl] = useState(30);
  const [switches, setSwitches] = useState(INITIAL_SWITCHES);

  // FAQ state
  const [faqTab, setFaqTab] = useState('g');

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    wa: '',
    pf: 'MT5',
    interest: 'Gold Dragon EA',
    msg: '',
  });
  const [summaryText, setSummaryText] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copy request');
  const [heroEmail, setHeroEmail] = useState('');

  // Scene refs (exact zoom into laptop -> hero panel)
  const sceneRef = useRef(null);
  const scImgRef = useRef(null);
  const scCloseupRef = useRef(null);
  const scMacroRef = useRef(null);
  const scEdgeBlurRef = useRef(null);
  const scShadeRef = useRef(null);
  const scTextRef = useRef(null);
  const scCueRef = useRef(null);
  const scHeroRef = useRef(null);
  const scHeroFillRef = useRef(null);
  const scMobScrRef = useRef(null);
  const scrBoxRef = useRef(null);
  const scrInnRef = useRef(null);

  // Other DOM refs
  const lenisRef = useRef(null);
  const cringRef = useRef(null);
  const progRef = useRef(null);
  const galleryRef = useRef(null);
  const deckRef = useRef(null);
  const deckTextRef = useRef(null);
  const deckCardsRef = useRef(null);
  const slSecRef = useRef(null);
  const slARef = useRef(null);
  const slBRef = useRef(null);
  const slStarRef = useRef(null);
  const stepsRef = useRef(null);
  const engRef = useRef(null);
  const etrackRef = useRef(null);
  const edotsRef = useRef(null);
  const phasesRef = useRef(null);
  const fanRef = useRef(null);

  const calcStats = useMemo(() => {
    const amt = (bal * rsk) / 100;
    const lot = Math.max(0.01, Math.floor((amt / (sl * 10)) * 100) / 100);
    const widthPct = Math.min(100, (rsk / 5) * 100);
    let level = 'Conservative';
    let bg = 'var(--ok)';
    if (rsk > 1 && rsk <= 2.5) {
      level = 'Moderate';
      bg = 'linear-gradient(90deg,var(--ok),var(--warn))';
    } else if (rsk > 2.5) {
      level = 'Aggressive';
      bg = 'linear-gradient(90deg,var(--warn),var(--bad))';
    }
    return {
      amt: '$' + Math.round(amt).toLocaleString('en-US'),
      lot: lot.toFixed(2),
      widthPct: `${widthPct}%`,
      level,
      bg,
    };
  }, [bal, rsk, sl]);

  // Close dropdown menus on outside click / Escape
  useEffect(() => {
    const onDocDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDrop(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDrop(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onDocDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onDocDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Hash navigation
  useEffect(() => {
    let busy = false;
    const onHash = () => {
      const next = getHashRoute();
      setOpenDrop(null);
      if (next === page) {
        if (lenisRef.current) lenisRef.current.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        setPage(next);
        setMenuOpen(false);
        window.scrollTo(0, 0);
        return;
      }
      if (busy) return;
      busy = true;
      setLeaving(true);
      setTimeout(() => {
        setLeaving(false);
        setPage(next);
        setMenuOpen(false);
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        busy = false;
      }, 230);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [page]);

  // Lenis + scroll progress + deck + split + how + exact scenic zoom into laptop
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer:fine)').matches && !reduce;

    let rafId = 0;
    let lenis = null;
    if (!reduce) {
      try {
        lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
        lenisRef.current = lenis;
        const loop = (t) => {
          lenis.raf(t);
          rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
      } catch {
        lenis = null;
      }
    }

    // Cursor ring
    let cx = -100;
    let cy = -100;
    let rx = -100;
    let ry = -100;
    let crRaf = 0;

    const onPointerMove = (e) => {
      cx = e.clientX;
      cy = e.clientY;
      if (cringRef.current) cringRef.current.style.opacity = '1';
    };
    const onPointerOver = (e) => {
      if (cringRef.current) {
        cringRef.current.classList.toggle(
          'link',
          !!e.target.closest('a,button,input,select,textarea,summary')
        );
      }
    };

    if (fine) {
      window.addEventListener('pointermove', onPointerMove);
      document.addEventListener('pointerover', onPointerOver);
      const cr = () => {
        rx += (cx - rx) * 0.2;
        ry += (cy - ry) * 0.2;
        if (cringRef.current) {
          cringRef.current.style.transform = `translate(${rx}px,${ry}px)`;
        }
        crRaf = requestAnimationFrame(cr);
      };
      crRaf = requestAnimationFrame(cr);
    }

    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const eo = (t) => 1 - Math.pow(1 - t, 3);
    const eio = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const pinProg = (el, H) => {
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return clamp(-r.top / (r.height - H));
    };
    const isSticky = (el) => el && getComputedStyle(el).position === 'sticky';

    // Exact inner laptop screen coordinates calibrated directly to scenic-laptop-macro pixels
    const AR = 1738 / 905;
    const IW = 1738;
    const IH = 905;
    const X0 = 889.44;
    const Y0 = 520.5;
    const X1 = 964.07;
    const Y1 = 569.36;
    const LX = (X0 + X1) / 2 / IW;
    const LY = (Y0 + Y1) / 2 / IH;
    const SW = (X1 - X0) / IW;
    const SH = (Y1 - Y0) / IH;

    let panCache = null;

    const placeScreen = () => {
      const img = scImgRef.current;
      const box = scrBoxRef.current;
      const inn = scrInnRef.current;
      if (!img || !box || !inn) return;
      const cw = img.clientWidth;
      const ch = img.clientHeight;
      if (!cw || !ch) return;
      const mob = getComputedStyle(img).position === 'relative';
      const sc = Math.max(cw / IW, ch / IH);
      const dw = IW * sc;
      const dh = IH * sc;
      const ox = (cw - dw) * (mob ? 0.54 : 0.5);
      const oy = (ch - dh) * (mob ? 0.6 : 0.5);
      const w = (X1 - X0) * sc;
      const h = (Y1 - Y0) * sc;
      box.style.left = `${ox + X0 * sc}px`;
      box.style.top = `${oy + Y0 * sc}px`;
      box.style.width = `${w}px`;
      box.style.height = `${h}px`;
      const pw = 1208;
      const ph = 600;
      inn.style.width = `${pw}px`;
      inn.style.height = `${ph}px`;
      const k = w / pw;
      inn.style.transform = `translate(0,${(h - ph * k) / 2}px) scale(${k})`;
    };

    const updateScene = () => {
      const st = sceneRef.current;
      const img = scImgRef.current;
      const txt = scTextRef.current;
      const hero = scHeroRef.current;
      if (!st || !img || !txt || !hero) return;
      const stick = img.parentElement;
      const W = stick ? stick.clientWidth : document.documentElement.clientWidth;
      const H = stick ? stick.clientHeight : window.innerHeight;

      if (reduce) {
        img.style.width = '';
        img.style.height = '';
        img.style.left = '';
        img.style.top = '';
        img.style.transform = '';
        img.style.transformOrigin = '';
        txt.style.opacity = '';
        txt.style.transform = '';
        txt.style.pointerEvents = '';
        hero.style.clipPath = '';
        hero.style.opacity = '';
        hero.style.zIndex = '';
        hero.style.pointerEvents = '';
        hero.style.removeProperty('--he');
        if (scHeroFillRef.current) {
          scHeroFillRef.current.style.opacity = '';
          scHeroFillRef.current.style.width = '';
          scHeroFillRef.current.style.height = '';
          scHeroFillRef.current.style.transform = '';
        }
        if (scMobScrRef.current) {
          scMobScrRef.current.style.display = 'none';
          scMobScrRef.current.style.opacity = '';
          scMobScrRef.current.style.transform = '';
        }
        if (scEdgeBlurRef.current) {
          scEdgeBlurRef.current.style.opacity = '';
          scEdgeBlurRef.current.style.maskImage = '';
          scEdgeBlurRef.current.style.webkitMaskImage = '';
        }
        if (scShadeRef.current) scShadeRef.current.style.opacity = '';
        if (scCueRef.current) scCueRef.current.style.opacity = '';
        if (scCloseupRef.current) {
          scCloseupRef.current.style.opacity = '';
          scCloseupRef.current.style.visibility = '';
          scCloseupRef.current.style.transform = '';
          scCloseupRef.current.style.maskImage = '';
          scCloseupRef.current.style.webkitMaskImage = '';
        }
        if (scMacroRef.current) {
          scMacroRef.current.style.opacity = '';
          scMacroRef.current.style.visibility = '';
          scMacroRef.current.style.transform = '';
          scMacroRef.current.style.maskImage = '';
          scMacroRef.current.style.webkitMaskImage = '';
        }
        if (scrBoxRef.current) {
          scrBoxRef.current.style.display = '';
          scrBoxRef.current.style.opacity = '';
        }
        const pan = hero.querySelector('.panel');
        if (pan) {
          pan.style.transform = '';
          pan.style.transformOrigin = '';
          pan.style.opacity = '';
          pan.style.borderRadius = '';
          pan.style.borderColor = '';
          pan.style.boxShadow = '';
        }
        placeScreen();
        return;
      }

      if (scrBoxRef.current) {
        scrBoxRef.current.style.display = 'none';
      }

      const isPortrait = W < H;
      const isMobHero = W <= 680;
      const w = Math.max(W, H * AR);
      const h = w / AR;
      const deskMid = 0.506;
      const l = isPortrait
        ? Math.min(0, Math.max(W - w, W / 2 - deskMid * w))
        : (W - w) / 2;
      const t = (H - h) / 2;
      img.style.width = `${w}px`;
      img.style.height = `${h}px`;
      img.style.left = `${l}px`;
      img.style.top = `${t}px`;

      const px = l + LX * w;
      const py = t + LY * h;
      const sw = SW * w;
      const sh = SH * h;
      const r = st.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - H));

      const k = isPortrait
        ? Math.min((W * (isMobHero ? 0.8 : 0.72)) / sw, (H * 0.44) / sh)
        : Math.min((W * 0.5) / sw, (H * 0.5) / sh);
      const zA = clamp(p / 0.62);
      const zB = clamp((p - 0.62) / 0.38);
      const e = eo(zB);
      const sA = 1 + (k - 1) * eio(zA);
      const sB = Math.max(W / sw, H / sh) * 1.02;
      const s = zB > 0 ? k + (sB - k) * e : sA;
      const mv = zB > 0 ? 1 : eio(zA);

      const tx = (W / 2 - px) * mv;
      const ty = (H / 2 - py) * mv;
      img.style.transformOrigin = `${px - l}px ${py - t}px`;
      img.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${s})`;

      txt.style.opacity = `${1 - clamp(p / 0.16)}`;
      txt.style.transform = `translateY(${-clamp(p / 0.16) * 30}px)`;
      txt.style.pointerEvents = p > 0.1 ? 'none' : '';
      if (scCueRef.current) scCueRef.current.style.opacity = `${1 - clamp(p / 0.08)}`;
      if (scShadeRef.current) scShadeRef.current.style.opacity = `${1 - clamp(p / 0.25)}`;

      // Keep peripheral + top-center sky blur constant during scenic scroll while keeping table/chair sharp
      const blurEl = scEdgeBlurRef.current;
      if (blurEl) {
        blurEl.style.opacity = `${1 - clamp((zB - 0.45) / 0.45)}`;
        const mCx = (isPortrait ? 50 : 52 - 2 * mv).toFixed(2);
        const mCy = (isPortrait ? 68 - 7 * mv : 72 - 10 * mv).toFixed(2);
        const mRx = (isPortrait ? 84 - 4 * mv : 52 + 3 * mv).toFixed(2);
        const mRy = (isPortrait ? 34 + 38 * mv : 38 + 36 * mv).toFixed(2);
        const mT0 = (isPortrait ? 56 - 2 * mv : 46 + 7 * mv).toFixed(2);
        const mT1 = (isPortrait ? 80 : 72 + 8 * mv).toFixed(2);
        const blurMask = `radial-gradient(ellipse ${mRx}% ${mRy}% at ${mCx}% ${mCy}%, transparent ${mT0}%, rgba(0, 0, 0, 0.72) ${mT1}%, #000 94%)`;
        blurEl.style.webkitMaskImage = blurMask;
        blurEl.style.maskImage = blurMask;
      }

      // Continuous single-layer screen-to-panel tracking (zero handoff jump or ghosting)
      const scrCx = px + tx;
      const scrCy = py + ty;

      // Native-scale Stage-2 close-up desk/chair/forest overlay (active from p=0 for crisp unzoomed table too)
      const closeup = scCloseupRef.current;
      if (closeup) {
        const cuAlpha = zB >= 0.999 ? 0 : 1;
        if (cuAlpha > 0.001) {
          const CU_UC = 0.54085156;
          const CU_VC = 0.61878453;
          const CU_WN = 0.36823936;
          const CU_HN = 0.39779006;
          const cW = CU_WN * w * s;
          const cH = CU_HN * h * s;
          const cCx = scrCx + (CU_UC - LX) * w * s;
          const cCy = scrCy + (CU_VC - LY) * h * s;
          closeup.style.visibility = 'visible';
          closeup.style.opacity = `${cuAlpha}`;
          closeup.style.transformOrigin = '0 0';
          closeup.style.transform = `translate3d(${cCx - cW / 2}px,${
            cCy - cH / 2
          }px,0) scale(${cW / 1376},${cH / 768})`;
          if (cW >= W && cH >= H) {
            closeup.style.webkitMaskImage = 'none';
            closeup.style.maskImage = 'none';
          } else {
            const cuMask =
              'radial-gradient(ellipse closest-side at 50% 50%, #000 58%, rgba(0, 0, 0, 0.5) 82%, transparent 98%)';
            closeup.style.webkitMaskImage = cuMask;
            closeup.style.maskImage = cuMask;
          }
        } else {
          closeup.style.opacity = '0';
          closeup.style.visibility = 'hidden';
        }
      }

      // Native-scale Stage-3 MacBook & desk macro overlay (active from p=0 so keyboard/desk stay sharp even unzoomed)
      const macro = scMacroRef.current;
      if (macro) {
        const mAlpha = zB >= 0.999 ? 0 : 1;
        if (mAlpha > 0.001) {
          const MACRO_UC = 0.53309071;
          const MACRO_VC = 0.60272791;
          const MACRO_WN = 0.12845559;
          const MACRO_HN = 0.13984807;
          const mW = MACRO_WN * w * s;
          const mH = MACRO_HN * h * s;
          const mCx = scrCx + (MACRO_UC - LX) * w * s;
          const mCy = scrCy + (MACRO_VC - LY) * h * s;
          macro.style.visibility = 'visible';
          macro.style.opacity = `${mAlpha}`;
          macro.style.transformOrigin = '0 0';
          macro.style.transform = `translate3d(${mCx - mW / 2}px,${
            mCy - mH / 2
          }px,0) scale(${mW / 1376},${mH / 768})`;
          if (mW >= W && mH >= H) {
            macro.style.webkitMaskImage = 'none';
            macro.style.maskImage = 'none';
          } else {
            const mMask =
              'radial-gradient(ellipse closest-side at 50% 50%, #000 56%, rgba(0, 0, 0, 0.5) 82%, transparent 98%)';
            macro.style.webkitMaskImage = mMask;
            macro.style.maskImage = mMask;
          }
        } else {
          macro.style.opacity = '0';
          macro.style.visibility = 'hidden';
        }
      }
      const scrW = sw * s;
      const scrH = sh * s;
      const cTop = Math.max(0, scrCy - scrH / 2);
      const cRight = Math.max(0, W - (scrCx + scrW / 2));
      const cBottom = Math.max(0, H - (scrCy + scrH / 2));
      const cLeft = Math.max(0, scrCx - scrW / 2);
      const rTop = Math.max(0, (scrH / (Y1 - Y0)) * 1.15 * (1 - e));
      const rBot = Math.max(0, (scrH / (Y1 - Y0)) * 0.28 * (1 - e));

      hero.style.clipPath =
        zB > 0.999
          ? 'none'
          : `inset(${cTop}px ${cRight}px ${cBottom}px ${cLeft}px round ${rTop}px ${rTop}px ${rBot}px ${rBot}px)`;
      hero.style.opacity = '1';
      hero.style.zIndex = p > 0.18 ? '5' : '3';
      hero.style.pointerEvents = zB > 0.9 ? 'auto' : 'none';
      hero.style.setProperty('--he', e.toFixed(3));

      const fillEl = scHeroFillRef.current;
      if (fillEl) {
        if (e < 0.999) {
          fillEl.style.opacity = `${(1 - e).toFixed(3)}`;
          fillEl.style.width = `${scrW}px`;
          fillEl.style.height = `${scrH}px`;
          fillEl.style.transform = `translate3d(${scrCx - scrW / 2}px,${scrCy - scrH / 2}px,0)`;
        } else {
          fillEl.style.opacity = '0';
        }
      }

      const pan = hero.querySelector('.wrap > .panel');
      const mobScr = scMobScrRef.current;
      if (pan) {
        if (!panCache || panCache.mw !== W || panCache.mh !== H) {
          pan.style.transform = 'none';
          const sr = stick ? stick.getBoundingClientRect() : { left: 0, top: 0 };
          const pr = pan.getBoundingClientRect();
          panCache = {
            cx: pr.left - sr.left + pr.width / 2,
            cy: pr.top - sr.top + pr.height / 2,
            w: pr.width,
            mw: W,
            mh: H,
          };
        }

        if (isMobHero) {
          if (mobScr) {
            const mFade = 1 - clamp((zB - 0.04) / 0.28);
            if (mFade > 0.001) {
              mobScr.style.display = 'block';
              mobScr.style.opacity = `${mFade.toFixed(3)}`;
              mobScr.style.transformOrigin = '50% 50%';
              mobScr.style.transform = `translate3d(${scrCx - 604}px,${
                scrCy - 300
              }px,0) scale(${scrW / 1208})`;
            } else {
              mobScr.style.opacity = '0';
              mobScr.style.display = 'none';
            }
          }
          const panFade = clamp((zB - 0.1) / 0.32);
          const fMob = eo(clamp(zB / 0.75));
          const mobScale = 0.72 + 0.28 * fMob;
          pan.style.opacity = `${panFade.toFixed(3)}`;
          pan.style.transformOrigin = '50% 50%';
          pan.style.transform = `translate3d(${(scrCx - panCache.cx) * (1 - fMob)}px,${
            (scrCy - panCache.cy) * (1 - fMob)
          }px,0) scale(${mobScale})`;
          pan.style.borderRadius = `${(24 * e).toFixed(2)}px`;
          pan.style.borderColor = `rgba(23, 74, 51, ${(0.12 * e).toFixed(3)})`;
          pan.style.boxShadow =
            e > 0.01
              ? `0 24px 60px -36px rgba(15, 60, 38, ${(0.4 * e).toFixed(3)})`
              : 'none';
        } else {
          if (mobScr) {
            mobScr.style.opacity = '0';
            mobScr.style.display = 'none';
          }
          pan.style.opacity = '1';
          const k0 = Math.min(1, scrW / panCache.w);
          const wA = sw * k;
          const f = zB > 0 ? clamp((scrW - wA) / Math.max(1, panCache.w - wA)) : 0;
          const targetCx = scrCx * (1 - f) + panCache.cx * f;
          const targetCy = scrCy * (1 - f) + panCache.cy * f;
          pan.style.transformOrigin = '50% 50%';
          pan.style.transform = `translate3d(${targetCx - panCache.cx}px,${
            targetCy - panCache.cy
          }px,0) scale(${k0})`;
          pan.style.borderRadius = `${(32 * e).toFixed(2)}px`;
          pan.style.borderColor = `rgba(23, 74, 51, ${(0.12 * e).toFixed(3)})`;
          pan.style.boxShadow =
            e > 0.01
              ? `0 40px 90px -50px rgba(15, 60, 38, ${(0.45 * e).toFixed(3)})`
              : 'none';
        }
      }
    };

    const onScroll = () => {
      const H = window.innerHeight;
      const max = document.documentElement.scrollHeight - H;
      if (progRef.current) {
        progRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }

      if (page === 'home') {
        updateScene();

        if (
          !reduce &&
          deckRef.current &&
          deckTextRef.current &&
          deckCardsRef.current &&
          isSticky(deckRef.current.firstElementChild)
        ) {
          const p = pinProg(deckRef.current, H);
          deckTextRef.current.style.setProperty(
            '--dx',
            `${window.innerWidth * 0.6 - p * deckTextRef.current.scrollWidth}px`
          );
          const dcards = deckCardsRef.current.querySelectorAll('.dcard');
          dcards.forEach((c, i) => {
            const o = i - 1;
            c.style.transform = `translateZ(${-Math.abs(o) * 80}px) rotateY(${
              o * 28 - (p - 0.5) * 50
            }deg) translateY(${Math.abs(o) * 20 - (p - 0.5) * 40 * (o ? 1 : -1)}px)`;
          });
        }

        if (!reduce && slSecRef.current && isSticky(slSecRef.current.firstElementChild)) {
          const p = pinProg(slSecRef.current, H);
          const span = window.innerWidth <= 1024 ? 4 : 22;
          slARef.current?.style.setProperty('--a', `${-p * span}vw`);
          slBRef.current?.style.setProperty('--b', `${p * span}vw`);
          slStarRef.current?.style.setProperty('--r', `${p * 270}deg`);
          slStarRef.current?.style.setProperty('--s', `${1 + p * 1.6}`);
        }
      }

      if (page === 'how') {
        if (stepsRef.current) {
          const sr = stepsRef.current.getBoundingClientRect();
          const f = clamp((H * 0.6 - sr.top) / sr.height);
          const rail = stepsRef.current.querySelector('.vrail i');
          if (rail) rail.style.setProperty('--fill', `${f}`);
          const stepEls = stepsRef.current.querySelectorAll('.step');
          stepEls.forEach((s, i) => s.classList.toggle('lit', f >= i / (stepEls.length - 1) - 0.02));
        }
        if (window.innerWidth > 900 && engRef.current && etrackRef.current) {
          const p = pinProg(engRef.current, H);
          const vis = etrackRef.current.parentElement.clientWidth;
          const m2 = Math.max(0, etrackRef.current.scrollWidth - vis);
          etrackRef.current.style.transform = `translateX(${-p * m2}px)`;
          const idx = Math.min(3, Math.floor(p * 4.0001));
          etrackRef.current
            .querySelectorAll('.ecard')
            .forEach((c, i) => c.classList.toggle('on', i === idx));
          edotsRef.current
            ?.querySelectorAll('i')
            .forEach((d, i) => d.classList.toggle('on', i === idx));
        }
      }
    };

    const onResize = () => {
      panCache = null;
      onScroll();
    };
    if (lenis) lenis.on('scroll', onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
    const timer = setTimeout(() => {
      panCache = null;
      onScroll();
    }, 250);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(crRaf);
      if (lenis) {
        lenis.off('scroll', onScroll);
        lenis.destroy();
      }
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [page]);

  // Page-level observers (counters, phases, fan, card glow, reveal)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer:fine)').matches && !reduce;

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.remove('r-wait');
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    if (!reduce) {
      document.querySelectorAll('[data-r]').forEach((el, i) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
          el.classList.add('r-wait');
          requestAnimationFrame(() => el.classList.add('r-in'));
          el.style.transitionDelay = `${(i % 3) * 90}ms`;
          io.observe(el);
        }
      });
    }

    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          const to = Number(el.dataset.count);
          cio.unobserve(el);
          if (reduce) {
            el.textContent = String(to);
            return;
          }
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - t0) / 1400);
            el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }),
      { threshold: 0.5 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

    const onIO = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            const el = en.target;
            if (el === phasesRef.current) {
              [...el.children].forEach((c, i) => setTimeout(() => c.classList.add('on'), i * 280));
            } else {
              el.classList.add('open');
            }
            onIO.unobserve(el);
          }
        }),
      { threshold: 0.4 }
    );
    if (phasesRef.current) onIO.observe(phasesRef.current);
    if (fanRef.current) onIO.observe(fanRef.current);

    const cleanups = [];
    document.querySelectorAll('.card').forEach((c) => {
      const fn = (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', `${e.clientX - r.left}px`);
        c.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      c.addEventListener('pointermove', fn);
      cleanups.push(() => c.removeEventListener('pointermove', fn));
    });

    if (fine) {
      document.querySelectorAll('.mag').forEach((b) => {
        const move = (e) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${
            (e.clientY - r.top - r.height / 2) * 0.25
          }px)`;
        };
        const leave = () => {
          b.style.transform = '';
        };
        b.addEventListener('pointermove', move);
        b.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          b.removeEventListener('pointermove', move);
          b.removeEventListener('pointerleave', leave);
        });
      });

      document.querySelectorAll('.tilt').forEach((c) => {
        const move = (e) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          c.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${
            x * 9
          }deg) translateY(-4px)`;
        };
        const leave = () => {
          c.style.transform = '';
        };
        c.addEventListener('pointermove', move);
        c.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          c.removeEventListener('pointermove', move);
          c.removeEventListener('pointerleave', leave);
        });
      });
    }

    return () => {
      io.disconnect();
      cio.disconnect();
      onIO.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [page]);

  const handleToggleSwitch = (key) => {
    setSwitches((prev) => prev.map((s) => (s.key === key ? { ...s, on: !s.on } : s)));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const txt = `Hello Shenron Global,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nWhatsApp: ${
      formData.wa.trim() || '-'
    }\nPlatform: ${formData.pf}\nInterested in: ${formData.interest}\n\nStrategy:\n${
      formData.msg.trim() || '-'
    }`;
    setSummaryText(txt);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyLabel('Copied');
      setTimeout(() => setCopyLabel('Copy request'), 1800);
    } catch {
      setCopyLabel('Selected, press Ctrl+C');
    }
  };

  const [year] = useState(() => new Date().getFullYear());

  return (
    <>
      <div className="cring" ref={cringRef} aria-hidden="true" />
      <div className="progress" ref={progRef} aria-hidden="true" />

      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <symbol id="arr" viewBox="0 0 24 24">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="star4" viewBox="0 0 100 100">
          <path
            d="M50 0C53 36 64 47 100 50 64 53 53 64 50 100 47 64 36 53 0 50 36 47 47 36 50 0Z"
            fill="url(#sg)"
          />
        </symbol>
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eef5ee" />
            <stop offset=".5" stopColor="#8fae9d" />
            <stop offset="1" stopColor="#2b4c41" />
          </linearGradient>
        </defs>
      </svg>

      <header className={`nav${menuOpen ? ' open' : ''}`} id="nav" ref={navRef}>
        <div className="wrap">
          <div className="bar">
            <a
              href="#home"
              className="logo"
              aria-label="Shenron Global home"
              onClick={() => {
                setOpenDrop(null);
                setMenuOpen(false);
              }}
            >
              <img src="/shenron-logo.png" alt="Shenron Global" width="940" height="302" />
            </a>

            <ul id="menu" className="nav-menu">
              {NAV_GROUPS.map((grp) => {
                if (!grp.items) {
                  return (
                    <li key={grp.id} className="nav-item">
                      <a
                        href={grp.href}
                        className={`nav-trigger${page === grp.id ? ' act' : ''}`}
                        onClick={() => {
                          setOpenDrop(null);
                          setMenuOpen(false);
                        }}
                      >
                        {grp.label}
                      </a>
                    </li>
                  );
                }

                const isOpen = openDrop === grp.id;
                const isGroupActive = ROUTE_TO_GROUP[page] === grp.id;

                return (
                  <li key={grp.id} className={`nav-item${isOpen ? ' open' : ''}`}>
                    <button
                      type="button"
                      className={`nav-trigger${isGroupActive ? ' act' : ''}`}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() => setOpenDrop((prev) => (prev === grp.id ? null : grp.id))}
                    >
                      {grp.label}
                      <svg
                        className="nav-chev"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    <div className="nav-drop" role="menu">
                      {grp.items.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          role="menuitem"
                          className={page === item.id ? 'act' : ''}
                          onClick={() => {
                            setOpenDrop(null);
                            setMenuOpen(false);
                          }}
                        >
                          <strong>{item.label}</strong>
                          <span>{item.sub}</span>
                        </a>
                      ))}
                    </div>
                  </li>
                );
              })}

              <li className="mob-only">
                <a
                  href="#login"
                  className={`nav-login${page === 'login' ? ' act' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </a>
                <a
                  href="#register"
                  className="nav-reg"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </a>
              </li>
            </ul>

            <div className="nav-auth">
              <a href="#login" className={`nav-login${page === 'login' ? ' act' : ''}`}>
                Login
              </a>
              <a href="#register" className="nav-reg mag">
                Register
              </a>
            </div>

            <button
              className="menu-btn"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main id="main" className={leaving ? 'leaving' : ''}>
        {/* HOME */}
        {page === 'home' && (
          <div className="page" data-page="home">
            <section className="scene" id="scene" ref={sceneRef}>
              <div className="sc-stick">
                <div className="sc-img" ref={scImgRef}>
                  <img
                    src="/scenic-hero.jpg"
                    alt="Expert Advisor running on a laptop on a hilltop at sunrise"
                    width="1738"
                    height="905"
                  />
                  {/* Live miniature hero panel rendered directly onto the laptop screen */}
                  <div className="scr" ref={scrBoxRef} aria-hidden="true">
                    <div className="scr-in" ref={scrInnRef}>
                      <HeroPanel interactive={false} />
                    </div>
                  </div>
                </div>

                <img
                  src="/scenic-closeup.jpg"
                  alt=""
                  aria-hidden="true"
                  className="sc-closeup"
                  ref={scCloseupRef}
                  width="1376"
                  height="768"
                />

                <img
                  src="/scenic-laptop-macro.jpg"
                  alt=""
                  aria-hidden="true"
                  className="sc-macro"
                  ref={scMacroRef}
                  width="1376"
                  height="768"
                />

                <div className="sc-edge-blur" ref={scEdgeBlurRef} aria-hidden="true" />
                <div className="sc-shade" ref={scShadeRef} />

                <div className="sc-text" ref={scTextRef}>
                  <h1 className="sc-head">Precision Expert Advisors</h1>
                  <p className="sc-sub">
                    Turn your trading rules into automated MT4 &amp; MT5 systems running calmly across
                    every session, 24/5.
                  </p>
                  <div className="sc-actions">
                    <form
                      className="sc-pill-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (heroEmail.trim()) {
                          setFormData((prev) => ({ ...prev, email: heroEmail.trim() }));
                        }
                        window.location.hash = '#contact';
                      }}
                    >
                      <input
                        type="email"
                        aria-label="Work email"
                        placeholder="Enter your email"
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                      />
                      <button type="submit" className="sc-cta-main">
                        Build my EA
                      </button>
                    </form>
                    <a href="#advisors" className="sc-cta-ghost">
                      Explore EAs
                    </a>
                  </div>
                </div>

                <span className="sc-cue" ref={scCueRef}>
                  <i />
                  Scroll to zoom in
                </span>

                <div className="sc-hero" ref={scHeroRef}>
                  <div className="sc-hero-fill" ref={scHeroFillRef} aria-hidden="true" />
                  <div className="sc-mob-scr" ref={scMobScrRef} aria-hidden="true">
                    <HeroPanel interactive={false} />
                  </div>
                  <div className="wrap">
                    <HeroPanel interactive />
                  </div>
                </div>
              </div>
            </section>

            <div className="marquee" aria-label="Supported platforms and instruments">
              <div className="track">
                {[0, 1].map((dup) => (
                  <React.Fragment key={dup}>
                    <span>MetaTrader 4</span>
                    <span>MetaTrader 5</span>
                    <span>XAUUSD</span>
                    <span>EURUSD</span>
                    <span>GBPUSD</span>
                    <span>USDJPY</span>
                    <span>US30</span>
                    <span>NAS100</span>
                    <span>VPS ready</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <section className="sec sec-intro">
              <div className="wrap">
                <div className="split" style={{ alignItems: 'end', marginBottom: 36 }}>
                  <div className="sec-head" style={{ margin: 0 }}>
                    <span className="eyebrow">
                      <b>01</b> &nbsp;The product
                    </span>
                    <h2>
                      Trading on autopilot. <span className="grad">Control in your hands.</span>
                    </h2>
                  </div>
                  <p className="lede">
                    Watch the EA work, change its settings and see exactly how much risk is in play.
                    Everything stays inside your own MetaTrader account.
                  </p>
                </div>

                <div className="trio">
                  <figure data-r>
                    <div className="stage s1">
                      <div className="ui">
                        <div className="ui-h">
                          Account overview <span className="live">LIVE</span>
                        </div>
                        <div className="ui-b">
                          <div className="ui-k">EA status</div>
                          <div className="ui-big">Running</div>
                          <div className="ui-row">
                            <span className="ui-k">Trades today</span>
                            <span className="ui-v">3</span>
                          </div>
                          <div className="ui-row">
                            <span className="ui-k">Open positions</span>
                            <span className="ui-v">1</span>
                          </div>
                          <div className="logline">
                            <em>●</em> 10:42 SL moved to break-even
                          </div>
                        </div>
                      </div>
                    </div>
                    <figcaption>
                      <h3>Always-on execution</h3>
                      <p>Your EA watches every tick and acts the moment your rules line up.</p>
                    </figcaption>
                  </figure>

                  <figure data-r>
                    <div className="stage s2">
                      <div className="ui">
                        <div className="ui-h">Risk per trade</div>
                        <div
                          className="ui-b"
                          style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}
                        >
                          <div className="ring" style={{ '--p': 33 }}>
                            <b>1.0%</b>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                            <span className="ui-k">Daily cap</span>
                            <span className="ui-v">3.0%</span>
                            <span className="ui-k">Equity stop</span>
                            <span className="ui-v">-8%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <figcaption>
                      <h3>Risk you can see</h3>
                      <p>
                        Lot size, daily limits and an equity floor, set once and enforced on every
                        order.
                      </p>
                    </figcaption>
                  </figure>

                  <figure data-r>
                    <div className="stage s3">
                      <div className="ui">
                        <div className="ui-h">Sessions</div>
                        <div className="ui-b">
                          <div className="sess">
                            <span>Asia</span>
                            <span className="on">London</span>
                            <span className="on">New York</span>
                          </div>
                          <div className="ui-row">
                            <span className="ui-k">News pause</span>
                            <span className="sw on" />
                          </div>
                          <div className="ui-row">
                            <span className="ui-k">Friday close</span>
                            <span className="sw on" />
                          </div>
                          <div className="ui-row">
                            <span className="ui-k">Max spread</span>
                            <span className="ui-v">2.5</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <figcaption>
                      <h3>Trades when you would</h3>
                      <p>Pick sessions, pause around news and close before the weekend.</p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>

            {/* Three Engines 3D Deck */}
            <section className="deck" id="deck" ref={deckRef}>
              <div className="deck-pin">
                <div className="deck-text" ref={deckTextRef} aria-hidden="true">
                  Gold Dragon <em>· Trend Rider</em> ✦ Apex Shield <em>· Three EAs</em> ✦
                </div>

                <div className="deck-head">
                  <span className="eyebrow">
                    <b>✦</b> Three Expert Advisors
                  </span>
                  <h2>
                    Built for <span className="grad">three distinct edges.</span>
                  </h2>
                  <p className="lede">
                    Explore all three Shenron automated engines — tuned for XAUUSD volatility, FX
                    majors momentum, and strict prop-firm equity protection.
                  </p>
                </div>

                <div className="deck-cards" ref={deckCardsRef}>
                  <a href="#ea-02" className="dcard c1">
                    <div className="dcard-top">
                      <span className="dt">EA Product 02</span>
                      <span className="dcard-tag">FX Majors</span>
                    </div>
                    <div className="dcard-mid">
                      <h3>Trend Rider</h3>
                      <p>Multi-pair momentum across EURUSD, GBPUSD &amp; USDJPY with correlation caps.</p>
                      <div className="dcard-stat">1.95 PF · -6.4% Max DD</div>
                    </div>
                    <div className="dcard-bot">
                      <span className="dt">MT4 · MT5</span>
                      <span className="dcard-go">View EA →</span>
                    </div>
                  </a>

                  <a href="#ea-01" className="dcard c2">
                    <div className="dcard-top">
                      <span className="dt">EA Product 01</span>
                      <span className="dcard-tag">Flagship · Gold</span>
                    </div>
                    <div className="dcard-mid">
                      <img src="/mark.png" alt="" width="40" height="40" />
                      <h3>Gold Dragon</h3>
                      <p>Intraday XAUUSD engine for London &amp; NY sessions with ATR trailing stops.</p>
                      <div className="dcard-stat">2.08 PF · -7.6% Max DD</div>
                    </div>
                    <div className="dcard-bot">
                      <span className="dt">MT4 · MT5</span>
                      <span className="dcard-go">View EA →</span>
                    </div>
                  </a>

                  <a href="#ea-03" className="dcard c3">
                    <div className="dcard-top">
                      <span className="dt">EA Product 03</span>
                      <span className="dcard-tag">Prop Shield</span>
                    </div>
                    <div className="dcard-mid">
                      <h3>Apex Shield</h3>
                      <p>Real-time equity floor &amp; daily drawdown defense for XAUUSD, US30 &amp; NAS100.</p>
                      <div className="dcard-stat">2.22 PF · -4.9% Max DD</div>
                    </div>
                    <div className="dcard-bot">
                      <span className="dt">MT5 Native</span>
                      <span className="dcard-go">View EA →</span>
                    </div>
                  </a>
                </div>
              </div>
            </section>

            <section className="sec sec-bento">
              <div className="wrap">
                <div className="sec-head center">
                  <span className="eyebrow">
                    <b>02</b> &nbsp;Core capabilities
                  </span>
                  <h2>
                    One engine. <span className="grad">Every safeguard.</span>
                  </h2>
                  <p className="lede">
                    The same core ships inside every Shenron EA, whether you pick a ready engine or
                    bring your own strategy.
                  </p>
                </div>

                <div className="bento">
                  <div className="card tall bento-hero">
                    <div className="bento-hero-top">
                      <span className="bento-status-pill">
                        <i aria-hidden="true" />
                        24/5 Engine Active
                      </span>
                      <span className="bento-plat-pill">MT4 · MT5 Native</span>
                    </div>

                    <div className="bento-core" aria-label="Automated EA pre-trade safety gates">
                      <div className="bento-core-head">
                        <img src="/mark.png" alt="" width="34" height="34" />
                        <div>
                          <b>Shenron Guard Pipeline</b>
                          <span>Pre-order checks · 0.9 ms avg</span>
                        </div>
                      </div>
                      <div className="bento-checks">
                        <div className="bento-chk">
                          <span>Trend Structure</span>
                          <b>EMA21 &gt; EMA50</b>
                          <em>Pass</em>
                        </div>
                        <div className="bento-chk">
                          <span>Broker Spread</span>
                          <b>1.1p / 2.5p max</b>
                          <em>Pass</em>
                        </div>
                        <div className="bento-chk">
                          <span>Daily DD Guard</span>
                          <b>0.4% / 3.0% used</b>
                          <em>Safe</em>
                        </div>
                        <div className="bento-chk">
                          <span>Position Sizing</span>
                          <b>1.0% → 0.33 lots</b>
                          <em>Ready</em>
                        </div>
                      </div>
                    </div>

                    <div className="cap">
                      <span className="eyebrow">
                        <b>✦</b> Meet your EA
                      </span>
                      <h3>A trader that never sleeps, panics or chases.</h3>
                      <a href="#risk-management" className="bento-cap-link">
                        Inspect 5 risk safeguards →
                      </a>
                    </div>
                  </div>

                  <article className="card tilt" data-r>
                    <div className="viz viz-sessions" aria-hidden="true">
                      <div className="viz-ses-top">
                        <span>07:00 – 16:30 UTC</span>
                        <b>Active Window</b>
                      </div>
                      <div className="viz-ses-pills">
                        <span className="dim">Tokyo</span>
                        <span className="live">● London</span>
                        <span className="live">● NY Open</span>
                      </div>
                    </div>
                    <h3>Session filters</h3>
                    <p>Trades only the hours your strategy is built for.</p>
                  </article>

                  <article className="card tilt" data-r>
                    <div className="viz viz-spread" aria-hidden="true">
                      <div className="bars">
                        <i style={{ height: '42%' }} />
                        <i style={{ height: '68%', animationDelay: '.2s' }} />
                        <i style={{ height: '54%', animationDelay: '.4s' }} />
                        <i style={{ height: '88%', animationDelay: '.6s' }} />
                        <i style={{ height: '38%', animationDelay: '.8s' }} />
                      </div>
                      <div className="viz-tag">1.1p ≤ 2.5p</div>
                    </div>
                    <h3>Spread guard</h3>
                    <p>Skips entries when spreads widen around news or rollover.</p>
                  </article>

                  <article className="card tilt" data-r>
                    <div className="viz viz-trail" aria-hidden="true">
                      <div className="viz-trail-labels">
                        <span>Entry</span>
                        <span>+1R BE</span>
                        <b>Trail Locked</b>
                      </div>
                      <div className="slide">
                        <b />
                        <i />
                      </div>
                    </div>
                    <h3>Trailing stop</h3>
                    <p>Follows price and locks in a move as it extends.</p>
                  </article>

                  <article className="card tilt" data-r>
                    <div className="viz viz-vps" aria-hidden="true">
                      <div className="rack">
                        <span>
                          <i />
                          <b>LD4</b>
                          <em>0.9ms</em>
                        </span>
                        <span>
                          <i />
                          <b>NY4</b>
                          <em>1.4ms</em>
                        </span>
                        <span>
                          <i />
                          <b>24/5</b>
                          <em>Online</em>
                        </span>
                      </div>
                    </div>
                    <h3>VPS ready</h3>
                    <p>Runs 24/5 on a server near your broker.</p>
                  </article>

                  <article className="card tilt wide bento-split" data-r>
                    <div className="bento-wide-copy">
                      <span className="eyebrow">
                        <b>✦</b> Portfolio scale
                      </span>
                      <h3>Multi-account licences</h3>
                      <p>Run the same EA on several accounts, each with its own risk settings.</p>
                    </div>
                    <div className="bento-accounts" aria-hidden="true">
                      <div className="bento-acc">
                        <span>IC Markets · Live A</span>
                        <b>1.0% Risk</b>
                      </div>
                      <div className="bento-acc">
                        <span>Prop Firm · Shield B</span>
                        <b>0.5% Risk</b>
                      </div>
                      <div className="bento-acc muted">
                        <span>Forward · Demo C</span>
                        <b>Test Mode</b>
                      </div>
                    </div>
                  </article>

                  <article className="card tilt wide bento-split" data-r>
                    <div className="bento-wide-copy">
                      <span className="eyebrow">
                        <b>✦</b> Audit log
                      </span>
                      <h3>Full trade journal</h3>
                      <p>Every decision is logged, so you always know why the EA acted.</p>
                    </div>
                    <div className="bento-journal" aria-hidden="true">
                      <div>
                        <span>14:15:00</span>
                        <em>RISK</em>
                        <b>Spread 1.1p · DD OK</b>
                      </div>
                      <div>
                        <span>14:15:00</span>
                        <em>EXEC</em>
                        <b>BUY 0.30 @ 2,642.4</b>
                      </div>
                      <div>
                        <span>14:42:18</span>
                        <em>EXIT</em>
                        <b>Trail SL → BE +20p</b>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* Split headline */}
            <section className="splitline" id="splitline" ref={slSecRef}>
              <div className="sl-pin">
                <div className="sl-w a" ref={slARef}>
                  Trade
                </div>
                <svg className="star" ref={slStarRef} viewBox="0 0 100 100">
                  <use href="#star4" />
                </svg>
                <div className="sl-w b" ref={slBRef}>
                  <span>without</span> emotion
                </div>
                <p className="sl-note">
                  Fear and greed cost traders more than bad setups do. An EA executes the plan exactly
                  as written, every single time.
                </p>
                <p className="sl-note2">✦ Rule-based · No impulse trades · No revenge trades</p>
              </div>
            </section>

            {/* Use cases gallery */}
            <section className="band band-usecases">
              <div className="wrap gal-head">
                <div className="sec-head" style={{ margin: 0 }}>
                  <span className="eyebrow">
                    <b>03</b> &nbsp;Use cases
                  </span>
                  <h2>
                    Built for traders <span className="grad">like you.</span>
                  </h2>
                </div>
                <div className="gal-nav">
                  <button
                    aria-label="Previous use case"
                    onClick={() => galleryRef.current?.scrollBy({ left: -360, behavior: 'smooth' })}
                  >
                    <svg viewBox="0 0 24 24" style={{ transform: 'rotate(180deg)' }}>
                      <use href="#arr" />
                    </svg>
                  </button>
                  <button
                    aria-label="Next use case"
                    onClick={() => galleryRef.current?.scrollBy({ left: 360, behavior: 'smooth' })}
                  >
                    <svg viewBox="0 0 24 24">
                      <use href="#arr" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="gallery" ref={galleryRef} tabIndex={0}>
                {[
                  {
                    tag: 'XAUUSD',
                    metric: 'London · NY Impulse',
                    title: 'Gold traders',
                    desc: 'Catch London and New York moves on XAUUSD without staring at charts all day.',
                    art: 'radial-gradient(circle at 75% 22%, rgba(111, 219, 163, 0.38), rgba(20, 74, 48, 0.72) 52%, #071911 92%)',
                    icon: <path d="M3 18h18M5 18l2-6h10l2 6M8 12l1.5-4h5L16 12" />,
                    scene: (
                      <svg viewBox="0 0 280 120" className="gscene" aria-hidden="true">
                        <path d="M16 92 L58 84 L92 90 L132 68 L170 74 L214 38 L264 26 L264 114 L16 114 Z" fill="rgba(70,207,142,0.16)" />
                        <path d="M16 92 L58 84 L92 90 L132 68 L170 74 L214 38 L264 26" fill="none" stroke="#6fdba3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="132" cy="68" r="4.5" fill="#fff" stroke="#46cf8e" strokeWidth="2" />
                        <circle cx="214" cy="38" r="4.5" fill="#46cf8e" stroke="#fff" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    tag: '9 TO 5',
                    metric: '24/5 Autopilot',
                    title: 'Busy professionals',
                    desc: 'Your day job keeps going. So does your strategy, with risk limits that hold.',
                    art: 'radial-gradient(circle at 25% 25%, rgba(126, 224, 174, 0.34), rgba(24, 79, 53, 0.72) 55%, #081b12 92%)',
                    icon: (
                      <>
                        <rect x="3" y="7" width="18" height="13" rx="2" />
                        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </>
                    ),
                    scene: (
                      <svg viewBox="0 0 280 120" className="gscene" aria-hidden="true">
                        <rect x="78" y="24" width="186" height="24" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(111,219,163,0.3)" />
                        <circle cx="94" cy="36" r="4" fill="#46cf8e" />
                        <rect x="106" y="33" width="96" height="6" rx="3" fill="rgba(232,247,238,0.65)" />
                        <rect x="102" y="58" width="162" height="24" rx="8" fill="rgba(70,207,142,0.14)" stroke="rgba(111,219,163,0.4)" />
                        <rect x="116" y="67" width="112" height="6" rx="3" fill="#8cf2c0" />
                      </svg>
                    ),
                  },
                  {
                    tag: 'CHALLENGE',
                    metric: '4% Daily DD Floor',
                    title: 'Prop-firm challenges',
                    desc: 'Daily loss and drawdown rules coded in, so one bad day never breaks the account.',
                    art: 'radial-gradient(circle at 70% 72%, rgba(92, 198, 146, 0.34), rgba(18, 66, 44, 0.78) 54%, #06170f 92%)',
                    icon: <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" />,
                    scene: (
                      <svg viewBox="0 0 280 120" className="gscene" aria-hidden="true">
                        <line x1="20" y1="88" x2="262" y2="88" stroke="#e7a23a" strokeWidth="1.6" strokeDasharray="5 4" />
                        <path d="M20 74 L68 62 L114 66 L164 46 L210 50 L262 28" fill="none" stroke="#6fdba3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="262" cy="28" r="4.5" fill="#6fdba3" stroke="#fff" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    tag: 'YOUR SYSTEM',
                    metric: 'MQL4 / MQL5 Logic',
                    title: 'Strategy owners',
                    desc: 'You have a system that works manually. We turn it into code that runs it the same way.',
                    art: 'radial-gradient(circle at 30% 68%, rgba(111, 219, 163, 0.32), rgba(21, 70, 47, 0.78) 52%, #071810 92%)',
                    icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />,
                    scene: (
                      <svg viewBox="0 0 280 120" className="gscene" aria-hidden="true">
                        <rect x="86" y="22" width="174" height="58" rx="10" fill="rgba(5,19,12,0.58)" stroke="rgba(111,219,163,0.3)" />
                        <rect x="100" y="34" width="66" height="5" rx="2.5" fill="#6fdba3" />
                        <rect x="174" y="34" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
                        <rect x="108" y="48" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
                        <rect x="108" y="62" width="128" height="5" rx="2.5" fill="#9ceec4" />
                      </svg>
                    ),
                  },
                  {
                    tag: 'SCALE',
                    metric: 'Multi-Account Sync',
                    title: 'Account managers',
                    desc: 'One EA across several accounts, each with its own lot sizing and limits.',
                    art: 'radial-gradient(circle at 75% 32%, rgba(92, 198, 146, 0.34), rgba(19, 64, 43, 0.78) 54%, #071810 92%)',
                    icon: (
                      <>
                        <circle cx="9" cy="8" r="3" />
                        <circle cx="17" cy="10" r="2.5" />
                        <path d="M3 20c0-3 3-5 6-5s6 2 6 5M14 20c0-2 1.5-4 4-4s3 1.5 3 4" />
                      </>
                    ),
                    scene: (
                      <svg viewBox="0 0 280 120" className="gscene" aria-hidden="true">
                        <rect x="92" y="24" width="168" height="12" rx="6" fill="rgba(255,255,255,0.12)" />
                        <rect x="92" y="24" width="132" height="12" rx="6" fill="#46cf8e" />
                        <rect x="92" y="46" width="168" height="12" rx="6" fill="rgba(255,255,255,0.12)" />
                        <rect x="92" y="46" width="98" height="12" rx="6" fill="#6fdba3" />
                        <rect x="92" y="68" width="168" height="12" rx="6" fill="rgba(255,255,255,0.12)" />
                        <rect x="92" y="68" width="146" height="12" rx="6" fill="#9ceec4" />
                      </svg>
                    ),
                  },
                  {
                    tag: 'LEARN',
                    metric: '1% Disciplined Rules',
                    title: 'New traders',
                    desc: 'Start with a tested engine and a strict rulebook instead of guesswork.',
                    art: 'radial-gradient(circle at 35% 30%, rgba(111, 219, 163, 0.35), rgba(20, 68, 45, 0.78) 54%, #071911 92%)',
                    icon: (
                      <>
                        <path d="M3 8l9-4 9 4-9 4z" />
                        <path d="M7 10v5c3 2 7 2 10 0v-5" />
                      </>
                    ),
                    scene: (
                      <svg viewBox="0 0 280 120" className="gscene" aria-hidden="true">
                        <path d="M24 88 Q 104 82, 160 54 T 260 28" fill="none" stroke="#6fdba3" strokeWidth="2.5" strokeLinecap="round" />
                        <circle cx="96" cy="74" r="4" fill="#6fdba3" />
                        <circle cx="176" cy="48" r="4" fill="#8cf2c0" />
                        <circle cx="260" cy="28" r="5" fill="#fff" stroke="#46cf8e" strokeWidth="2" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <article className="gcard" key={item.tag}>
                    <div className="gart" style={{ '--art': item.art }}>
                      {item.scene}
                      <span className="gtag">{item.tag}</span>
                      <span className="gmetric">{item.metric}</span>
                      <span className="gico" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                          {item.icon}
                        </svg>
                      </span>
                    </div>
                    <div className="gbody">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Why Shenron */}
            <section className="xp" id="xp">
              <div className="xp-pin">
                <div className="xp-box" />
                <div className="wrap xp-in">
                  <div>
                    <span className="eyebrow">
                      <b>04</b> &nbsp;Why Shenron
                    </span>
                    <h2 style={{ margin: '18px 0 22px' }}>
                      Built beyond <span className="grad">every limit.</span>
                    </h2>
                    <p className="lede">
                      We are traders and developers in Dubai. We build EAs the way we would want our
                      own money handled: tested, transparent and strict about risk.
                    </p>
                    <ul className="ticks">
                      <li>Every EA backtested and forward-tested before go-live</li>
                      <li>Risk limits written into the code, not left as settings to forget</li>
                      <li>Clean MQL4 / MQL5 with optional full source code</li>
                      <li>Install help and updates after launch</li>
                    </ul>
                    <div className="row">
                      <a href="#how" className="btn btn-gold">
                        See how we build{' '}
                        <svg>
                          <use href="#arr" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="sec sec-stats">
              <div className="wrap">
                <div className="stats-shell">
                  <div className="stats-head">
                    <div className="sec-head" style={{ margin: 0 }}>
                      <span className="eyebrow">
                        <b>05</b> &nbsp;By the numbers
                      </span>
                      <h2>
                        Made to <span className="grad">stand the test</span> of every session.
                      </h2>
                    </div>
                    <p className="lede" style={{ fontSize: 15.5, maxWidth: '38ch' }}>
                      Deterministic rules coded cleanly once — executing across Asia, London, and New York without manual hesitation.
                    </p>
                  </div>

                  <div className="stats">
                    <div className="stat" data-r>
                      <span className="stat-tag">Session Uptime</span>
                      <b>
                        <span data-count="24">24</span>
                        <sup>/5</sup>
                      </b>
                      <p>Continuous monitoring across Tokyo, London &amp; New York sessions</p>
                    </div>
                    <div className="stat" data-r>
                      <span className="stat-tag">Execution</span>
                      <b>
                        <span data-count="100">100</span>
                        <sup>%</sup>
                      </b>
                      <p>Rule-based entries, hard stops &amp; dynamic position sizing</p>
                    </div>
                    <div className="stat" data-r>
                      <span className="stat-tag">Delivery</span>
                      <b>
                        <span data-count="4">4</span>
                        <sup>Steps</sup>
                      </b>
                      <p>Structured workflow from written rules to audited live VPS</p>
                    </div>
                    <div className="stat" data-r>
                      <span className="stat-tag">Platforms</span>
                      <b>
                        <span data-count="2">2</span>
                        <sup>MT</sup>
                      </b>
                      <p>Native builds engineered for both MetaTrader 4 &amp; MetaTrader 5</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Protection */}
            <section className="sec sec-protect">
              <div className="wrap">
                <div className="prot-head">
                  <div className="sec-head" style={{ margin: 0 }}>
                    <span className="eyebrow">
                      <b>06</b> &nbsp;Protection
                    </span>
                    <h2>
                      Standard EAs trade. <span className="grad">Ours protect first.</span>
                    </h2>
                  </div>
                  <a href="#risk-management" className="tlink">
                    Explore full risk engine{' '}
                    <svg width="16" height="16">
                      <use href="#arr" />
                    </svg>
                  </a>
                </div>

                <div className="rows">
                  <div className="prow" data-r>
                    <div className="prow-copy">
                      <span className="prow-idx">01 · Daily Hard Halt</span>
                      <h3>Daily loss cap</h3>
                      <p>
                        When your daily loss limit is reached, the EA halts all new entries until
                        the next trading session. No exceptions or override chase.
                      </p>
                    </div>
                    <div className="ui prow-card">
                      <div className="ui-b">
                        <div className="ui-row">
                          <span className="ui-k">Daily drawdown budget</span>
                          <span className="ui-v">1.86% / 3.0%</span>
                        </div>
                        <div className="meterbar" style={{ height: 8 }}>
                          <i style={{ width: '62%' }} />
                        </div>
                        <div className="prow-foot">
                          <div className="logline">
                            <em>●</em> Buffer remaining: 1.14%
                          </div>
                          <span className="prow-pill ok">Entries Permitted</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="prow" data-r>
                    <div className="prow-copy">
                      <span className="prow-idx">02 · Prop-Safe Guardrail</span>
                      <h3>Equity floor stop</h3>
                      <p>
                        Locks an absolute balance protection floor inside MetaTrader. If live
                        floating equity tags it, open exposure flattens cleanly.
                      </p>
                    </div>
                    <div className="ui prow-card">
                      <div className="ui-b">
                        <div className="prow-eq-grid">
                          <div>
                            <span className="ui-k">Account Floor</span>
                            <b className="prow-num">$9,200</b>
                          </div>
                          <div>
                            <span className="ui-k">Live Equity</span>
                            <b className="prow-num pos">$10,140</b>
                          </div>
                        </div>
                        <div className="prow-foot">
                          <div className="logline">
                            <em>●</em> +$940 cushion above cutoff
                          </div>
                          <span className="prow-pill ok">Shield Armed</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="prow" data-r>
                    <div className="prow-copy">
                      <span className="prow-idx">03 · Toggle Controls</span>
                      <h3>Permission switches</h3>
                      <p>
                        Toggle institutional guard rails on or off inside EA inputs without
                        recompiling code — news pauses, weekend closes, or spread gates.
                      </p>
                    </div>
                    <div className="ui prow-card">
                      <div className="ui-b">
                        {switches.slice(0, 3).map((sw) => (
                          <div className="ui-row" key={sw.key}>
                            <span style={{ fontSize: 13.5, fontWeight: 500 }}>{sw.title}</span>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={sw.on}
                              aria-label={sw.title}
                              className={`sw${sw.on ? ' on' : ''}`}
                              onClick={() => handleToggleSwitch(sw.key)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Roadmap */}
            <section className="sec sec-roadmap">
              <div className="wrap">
                <div className="prot-head" style={{ marginBottom: 32 }}>
                  <div className="sec-head" style={{ margin: 0 }}>
                    <span className="eyebrow">
                      <b>07</b> &nbsp;Your roadmap
                    </span>
                    <h2>
                      From idea to <span className="grad">autopilot.</span>
                    </h2>
                  </div>
                  <p className="lede" style={{ fontSize: 15, maxWidth: '36ch' }}>
                    Clear milestones from specification through 99.9% tick testing and live VPS deployment.
                  </p>
                </div>

                <div className="phases" ref={phasesRef}>
                  <div className="phase">
                    <div className="phase-top">
                      <span className="pn">Phase 01</span>
                      <span className="phase-time">Day 1</span>
                    </div>
                    <h3>Define the rules</h3>
                    <p>We formalize your entries, exits, session filters, and risk caps into an exact spec.</p>
                  </div>
                  <div className="phase">
                    <div className="phase-top">
                      <span className="pn">Phase 02</span>
                      <span className="phase-time">Days 2–4</span>
                    </div>
                    <h3>Code &amp; backtest</h3>
                    <p>Native MQL4/MQL5 engineering stress-tested across multi-year real tick data.</p>
                  </div>
                  <div className="phase">
                    <div className="phase-top">
                      <span className="pn">Phase 03</span>
                      <span className="phase-time">Live Demo</span>
                    </div>
                    <h3>Forward verification</h3>
                    <p>Watch the EA trade real live quotes on demo while every fill is audited.</p>
                  </div>
                  <div className="phase">
                    <div className="phase-top">
                      <span className="pn">Phase 04</span>
                      <span className="phase-time">24/5 Live</span>
                    </div>
                    <h3>Deploy on VPS</h3>
                    <p>Installed on colocated Equinix servers with presets tuned to your broker.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Duo */}
            <section className="sec sec-duo">
              <div className="wrap">
                <div className="duo">
                  <div className="card tilt duo-light" data-r>
                    <div className="duo-top">
                      <span className="eyebrow">
                        <b>Ready-made</b>
                      </span>
                      <span className="duo-meta">3 Proven Engines</span>
                    </div>
                    <h3>Start with a proven engine</h3>
                    <p>
                      Gold Dragon, Trend Rider, or Apex Shield — pre-tuned MetaTrader packages with
                      risk presets ready in a day.
                    </p>
                    <div className="duo-tags">
                      <span>.ex4 / .ex5</span>
                      <span>Presets included</span>
                      <span>Equinix VPS guide</span>
                    </div>
                    <a href="#compare-eas" className="btn btn-ink">
                      Compare all EAs{' '}
                      <svg>
                        <use href="#arr" />
                      </svg>
                    </a>
                  </div>

                  <div className="card tilt duo-dark" data-r>
                    <div className="duo-top">
                      <span className="eyebrow">
                        <b>Custom build</b>
                      </span>
                      <span className="duo-meta">MQL4 &amp; MQL5</span>
                    </div>
                    <h3>Bring your own strategy</h3>
                    <p>
                      Your exact edge coded from scratch, backtested on 99.9% tick data, and forward-tested on demo before live capital.
                    </p>
                    <div className="duo-tags">
                      <span>Full spec</span>
                      <span>Backtest audit</span>
                      <span>Source option</span>
                    </div>
                    <a href="#relationship-manager" className="btn btn-gold">
                      Request a build{' '}
                      <svg>
                        <use href="#arr" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Final CTA */}
            <section className="band cta">
              <i className="ringdeco ringdeco-1" aria-hidden="true" />
              <i className="ringdeco ringdeco-2" aria-hidden="true" />
              <div className="wrap final-grid">
                <div className="final-copy">
                  <span className="eyebrow">
                    <b>✦</b> Ready when the market is
                  </span>
                  <h2>
                    Where your strategy <span className="grad">trades itself.</span>
                  </h2>
                  <p className="lede">
                    Send us your strategy or pick an EA. We reply with a plan, a quote and a demo
                    you can watch trade.
                  </p>
                  <div className="cta-specs" aria-label="Execution highlights">
                    <span>MT4 &amp; MT5 native</span>
                    <span>Spread &amp; DD guarded</span>
                    <span>11ms auto execution</span>
                  </div>
                  <div className="row">
                    <a href="#contact" className="btn btn-gold mag">
                      Let&apos;s talk{' '}
                      <svg>
                        <use href="#arr" />
                      </svg>
                    </a>
                    <a href="#pricing" className="btn btn-ghost">
                      See pricing
                    </a>
                  </div>
                </div>
                <div className="final-bot">
                  <BotTradeDemo />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PRODUCTS */}
        {(page === 'ea-01' || page === 'ea-02' || page === 'ea-03') && (
          <ProductDetailPage productId={page} />
        )}
        {page === 'compare-eas' && <CompareEasPage />}

        {/* PERFORMANCE */}
        {page === 'backtesting' && <BacktestingPage />}
        {page === 'verified-records' && <VerifiedRecordsPage />}
        {page === 'accuracy' && <AccuracyPage />}
        {page === 'trading-history' && <TradingHistoryPage />}

        {/* HOW IT WORKS */}
        {page === 'how' && (
          <div className="page" data-page="how">
            <section className="phero">
              <div className="wrap">
                <div>
                  <span className="crumb">
                    <a href="#home">Home</a> / <b>How it works</b>
                  </span>
                  <h1>
                    From your idea to <span className="grad">a live EA.</span>
                  </h1>
                  <p className="lede" style={{ marginTop: 22 }}>
                    A clear four-step process, with a working demo before anything touches real money.
                  </p>
                </div>
              </div>
            </section>

            <section className="sec" style={{ paddingTop: 40 }}>
              <div className="wrap split">
                <div className="vsteps" ref={stepsRef}>
                  <div className="vrail">
                    <i />
                  </div>
                  <div className="step">
                    <div className="n">01</div>
                    <h3>Share your strategy</h3>
                    <p>
                      Send your entry, exit and risk rules as a document, a chart walkthrough or on a
                      call. We ask questions until every rule is clear.
                    </p>
                  </div>
                  <div className="step">
                    <div className="n">02</div>
                    <h3>We code &amp; backtest</h3>
                    <p>
                      Our developers write the EA in MQL4 or MQL5 and run it across years of historical
                      data. You get the full report.
                    </p>
                  </div>
                  <div className="step">
                    <div className="n">03</div>
                    <h3>Forward test on demo</h3>
                    <p>
                      The EA trades a demo account in live market conditions. You review every trade and
                      we fine-tune.
                    </p>
                  </div>
                  <div className="step">
                    <div className="n">04</div>
                    <h3>Go live on VPS</h3>
                    <p>
                      We help install it on your MetaTrader and VPS, then stay on hand for tweaks and
                      updates.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="s-engine" ref={engRef}>
              <div className="pin">
                <div className="wrap eng">
                  <div className="eng-left">
                    <span className="eyebrow">
                      <b>✦</b> Inside the engine
                    </span>
                    <h2>
                      What happens in the <span className="grad">milliseconds</span> before a trade.
                    </h2>
                    <div className="edots" ref={edotsRef}>
                      <i className="on" />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="eng-right">
                    <div className="etrack" ref={etrackRef}>
                      <article className="card ecard on">
                        <span className="num">01</span>
                        <h3>Read the market</h3>
                        <p>
                          Every tick is read live: price, session, volatility and the indicators your
                          strategy uses.
                        </p>
                        <div className="readout">
                          <span className="t">feed</span> XAUUSD · M15
                          <br />
                          <span className="t">session</span> <span className="g">London</span>
                          <br />
                          <span className="t">volatility</span> rising
                        </div>
                      </article>
                      <article className="card ecard">
                        <span className="num">02</span>
                        <h3>Filter the noise</h3>
                        <p>
                          Spread, news windows and trend filters decide whether conditions are clean
                          enough to act.
                        </p>
                        <div className="readout">
                          <span className="t">spread</span> 1.8 <span className="k">✓</span>
                          <br />
                          <span className="t">news window</span> clear <span className="k">✓</span>
                          <br />
                          <span className="t">trend</span> aligned <span className="k">✓</span>
                        </div>
                      </article>
                      <article className="card ecard">
                        <span className="num">03</span>
                        <h3>Size the risk</h3>
                        <p>
                          Lot size is calculated from balance and stop distance, then checked against
                          your daily limits.
                        </p>
                        <div className="readout">
                          <span className="t">risk</span> <span className="g">1.0%</span> of balance
                          <br />
                          <span className="t">daily used</span> 0.4% / 3%
                          <br />
                          <span className="t">lot</span> <span className="g">0.10</span>
                        </div>
                      </article>
                      <article className="card ecard">
                        <span className="num">04</span>
                        <h3>Execute &amp; manage</h3>
                        <p>
                          The order goes out with stop and target attached, then the EA trails and
                          closes by the rules.
                        </p>
                        <div className="readout">
                          <span className="t">order</span> <span className="g">BUY 0.10</span> sent{' '}
                          <span className="k">✓</span>
                          <br />
                          <span className="t">sl / tp</span> attached
                          <br />
                          <span className="t">trailing</span> <span className="k">armed</span>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="sec">
              <div className="wrap">
                <div className="sec-head">
                  <span className="eyebrow">
                    <b>✦</b> What you receive
                  </span>
                  <h2>
                    Everything to <span className="grad">run it yourself.</span>
                  </h2>
                </div>
                <div className="deliver">
                  {[
                    ['.ex5', 'The EA file', 'Compiled for MT4 (.ex4) or MT5 (.ex5), ready to attach to a chart.'],
                    ['.set', 'Preset files', 'Conservative and standard risk settings, loaded in one click.'],
                    ['.pdf', 'Backtest report', 'How the logic behaved on historical data, with drawdown figures.'],
                    ['.pdf', 'Setup guide', 'Step-by-step install for MetaTrader and your VPS.'],
                    ['.mq5', 'Source code', 'Optional on custom builds, so you fully own the logic.'],
                    ['24/5', 'Ongoing support', 'Help with installs, broker changes and updates.'],
                  ].map(([ico, title, desc]) => (
                    <article className="card" data-r key={title}>
                      <div className="fileico">{ico}</div>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </article>
                  ))}
                </div>
                <a className="nextlink" href="#tutorials">
                  <span>
                    <small>Next in Resources</small>
                    <b>Tutorials &amp; Videos</b>
                  </span>
                  <span className="arr">
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </span>
                </a>
              </div>
            </section>
          </div>
        )}

        {/* TOOLS */}
        {page === 'risk-management' && (
          <RiskManagementPage switches={switches} onToggleSwitch={handleToggleSwitch} />
        )}
        {page === 'calculator' && (
          <CalculatorPage
            instrument={instrument}
            setInstrument={setInstrument}
            bal={bal}
            setBal={setBal}
            rsk={rsk}
            setRsk={setRsk}
            sl={sl}
            setSl={setSl}
            calcStats={calcStats}
          />
        )}
        {page === 'timeframes' && <TimeframesPage />}
        {page === 'vps' && <VpsServicesPage />}

        {/* RESOURCES */}
        {page === 'tutorials' && <TutorialsPage />}
        {page === 'testimonials' && <TestimonialsPage />}

        {/* FAQ */}
        {page === 'faq' && (
          <div className="page" data-page="faq">
            <section className="phero">
              <div className="wrap">
                <div>
                  <span className="crumb">
                    <a href="#home">Home</a> / <b>FAQ</b>
                  </span>
                  <h1>
                    Questions, <span className="grad">answered.</span>
                  </h1>
                  <p className="lede" style={{ marginTop: 22 }}>
                    The things traders ask us most. Can&apos;t find yours? Message us.
                  </p>
                </div>
              </div>
            </section>

            <section className="sec" style={{ paddingTop: 30 }}>
              <div className="wrap narrow">
                <div className="ftabs" role="tablist">
                  {[
                    ['g', 'General'],
                    ['c', 'Custom builds'],
                    ['t', 'Technical'],
                    ['r', 'Risk'],
                  ].map(([k, label]) => (
                    <button
                      key={k}
                      role="tab"
                      aria-selected={faqTab === k}
                      onClick={() => setFaqTab(k)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div>
                  {FAQ_ITEMS_EXPANDED.filter((item) => item.cat === faqTab).map((item, idx) => (
                    <details key={item.q} open={idx === 0}>
                      <summary>
                        {item.q}
                        <i />
                      </summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
                <a className="nextlink" href="#relationship-manager">
                  <span>
                    <small>Next section</small>
                    <b>Relationship Manager</b>
                  </span>
                  <span className="arr">
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </span>
                </a>
              </div>
            </section>
          </div>
        )}

        {/* SUPPORT: RELATIONSHIP MANAGER */}
        {page === 'relationship-manager' && (
          <RelationshipManagerPage
            formData={formData}
            setFormData={setFormData}
            summaryText={summaryText}
            setSummaryText={setSummaryText}
            copyLabel={copyLabel}
            onSubmit={handleContactSubmit}
            onCopy={handleCopySummary}
          />
        )}

        {/* CLIENT AUTH */}
        {(page === 'login' || page === 'register') && <AuthPage mode={page} />}

        {/* RISK DISCLOSURE */}
        {page === 'disclosure' && (
          <div className="page" data-page="disclosure">
            <section className="phero">
              <div className="wrap">
                <div>
                  <span className="crumb">
                    <a href="#home">Home</a> / <b>Risk disclosure</b>
                  </span>
                  <h1>
                    Risk <span className="grad">disclosure.</span>
                  </h1>
                </div>
              </div>
            </section>
            <section className="sec" style={{ paddingTop: 20 }}>
              <div className="wrap narrow legal">
                <p>
                  <em>
                    Template text. Please have it reviewed by your compliance or legal advisor before
                    publishing.
                  </em>
                </p>
                <h2>Trading involves risk</h2>
                <p>
                  Trading foreign exchange, gold and other leveraged products carries a high level of
                  risk and may not be suitable for all investors. You could lose some or all of your
                  deposit, and in some cases more.
                </p>
                <h2>Automated trading</h2>
                <p>
                  Expert Advisors follow programmed rules. They do not remove market risk. Technical
                  failures, connectivity issues, broker conditions, slippage and price gaps can affect
                  results.
                </p>
                <h2>Past performance</h2>
                <p>
                  Backtests and demo results show how logic behaved in the past or under test
                  conditions. They are not a guarantee of future results.
                </p>
                <h2>No investment advice</h2>
                <p>
                  Information on this website is for general purposes only and is not personal
                  financial advice. Consider your objectives and circumstances, and seek independent
                  advice if needed.
                </p>
                <a className="nextlink" href="#home">
                  <span>
                    <small>Back to start</small>
                    <b>Home</b>
                  </span>
                  <span className="arr">
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </span>
                </a>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <a href="#home" className="logo" aria-label="Shenron Global">
                <img src="/shenron-logo.png" alt="Shenron Global" width="940" height="302" />
              </a>
              <p style={{ color: 'var(--muted)', fontSize: 14.5, maxWidth: '34ch' }}>
                Automated trading systems and market education for disciplined traders.
              </p>
            </div>
            <div>
              <h4>Products &amp; Data</h4>
              <ul>
                <li>
                  <a href="#ea-01">EA Product 01 · Gold Dragon</a>
                </li>
                <li>
                  <a href="#ea-02">EA Product 02 · Trend Rider</a>
                </li>
                <li>
                  <a href="#ea-03">EA Product 03 · Apex Shield</a>
                </li>
                <li>
                  <a href="#compare-eas">Compare EAs</a>
                </li>
                <li>
                  <a href="#backtesting">Backtesting Results</a>
                </li>
                <li>
                  <a href="#verified-records">Verified Trading Records</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Tools &amp; Resources</h4>
              <ul>
                <li>
                  <a href="#risk-management">Risk Management</a>
                </li>
                <li>
                  <a href="#calculator">Risk &amp; Profit Calculator</a>
                </li>
                <li>
                  <a href="#timeframes">Trading Timeframe</a>
                </li>
                <li>
                  <a href="#vps">VPS Services</a>
                </li>
                <li>
                  <a href="#how">How It Works</a>
                </li>
                <li>
                  <a href="#tutorials">Tutorials &amp; Videos</a>
                </li>
                <li>
                  <a href="#testimonials">Testimonials</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Support &amp; Portal</h4>
              <ul>
                <li>
                  <a href="#relationship-manager">Relationship Manager</a>
                </li>
                <li>
                  <a href="#faq">FAQs</a>
                </li>
                <li>
                  <a href="#login">Login</a>
                </li>
                <li>
                  <a href="#register">Register</a>
                </li>
                <li>
                  <a href="#disclosure">Risk disclosure</a>
                </li>
                <li>
                  <a href="https://www.shenronglobal.ae" target="_blank" rel="noopener noreferrer">
                    www.shenronglobal.ae
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="bigmark" aria-hidden="true">
            SHENRON
          </div>
          <p className="disclaimer">
            <strong>Risk warning:</strong> Trading forex, gold and CFDs on margin carries a high
            level of risk and may not be suitable for all investors. You could lose more than your
            initial deposit. Backtested or past performance does not guarantee future results. Expert
            Advisors follow programmed rules; they do not remove market risk. © {year} Shenron
            Global.
          </p>
        </div>
      </footer>
    </>
  );
}
