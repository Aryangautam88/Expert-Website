import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import './Home.css';
import './pages/Subpages.css';
import './pages/StorePages.css';
import { PageHero, NextPageBridge } from './pages/PageShared';
import { PageGuide } from './pages/Guides';
import { HelpCover } from './pages/Covers';
import { Chapters } from './pages/Chapters';
import RiskNotice from './pages/RiskNotice';
import { ReturnCalculator } from './pages/Projection';
import { OurBots, PartnerSections, Community, RuleExample } from './pages/DragonSections';
import './pages/Dragons.css';
import './pages/Features.css';
import './pages/Editorial.css';
import './pages/Trading.css';
import './pages/Covers.css';
import './pages/Showroom.css';
import './pages/ToolCovers.css';
import './pages/ReportCovers.css';
import './pages/Profiles.css';
import './pages/AdvisorDetails.css';
import { WorksCover } from './pages/ToolCovers';
import { SiteFooter } from './pages/SiteFooter';
import { HeroPanel } from './pages/Laptop';
import { HomeCalculator, PlanSelector, StorePage } from './pages/StorePages';
import {
  CONTACT_TOPICS,
  FAQ_ITEMS_EXPANDED,
  LEGACY_ALIASES,
  NAV_GROUPS,
  ROUTE_TO_GROUP,
  VALID_PAGE_IDS,
} from './data/siteData';
import { ProductDetailPage } from './pages/ProductsPages';
import { CompareEasPage } from './pages/CompareEasPage';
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
import { TutorialsPage } from './pages/ResourcesPages';
import { AuthPage, RelationshipManagerPage } from './pages/SupportAndAuthPages';

const INITIAL_SWITCHES = [
  { key: 'daily', title: 'Daily loss cap', desc: 'Stops new trades after 3% daily loss', on: true },
  { key: 'equity', title: 'Equity stop', desc: 'Closes all below your account floor', on: true },
  { key: 'news', title: 'News pause', desc: 'No entries 15 min around major news', on: true },
  { key: 'spread', title: 'Spread guard', desc: 'Skips entries when spreads widen', on: true },
  { key: 'weekend', title: 'Weekend close', desc: 'Flattens positions on Friday', on: false },
];

const contactInterest = () => {
  const topic = window.location.hash.match(/^#contact\/([\w-]+)$/)?.[1];
  return Object.hasOwn(CONTACT_TOPICS, topic) ? CONTACT_TOPICS[topic] : null;
};

const getHashRoute = () => {
  if (contactInterest()) return 'relationship-manager';
  const raw = window.location.hash.slice(1);
  if (/^backtesting\/ea-0[123]$/.test(raw)) return 'backtesting';
  const h = LEGACY_ALIASES[raw] || raw;
  return VALID_PAGE_IDS.has(h) ? h : 'home';
};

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
    tag: 'Signal timing',
    title: 'Wait for the 15-minute close',
    desc: 'A brief move above the high can fade before the bar closes. The advisor waits for the closing price and compares it with the morning range.',
    facts: ['Trigger: Candle close', 'Filter: Trend aligned', 'Timeframe: M15'],
  },
  {
    id: 1,
    num: '02',
    label: 'Verify Risk',
    tag: 'Pre-Trade Guard',
    title: 'Size the position',
    desc: 'With a 1% risk setting, a wider stop calls for a smaller position. The advisor checks the proposed order against the remaining daily loss budget.',
    facts: ['Risk: Fixed 1.0%', 'Max spread: 2.5 pips', 'Daily DD cap: Guarded'],
  },
  {
    id: 2,
    num: '03',
    label: 'Execute & Trail',
    tag: 'Auto Management',
    title: 'Set the exit with the order',
    desc: 'The order includes a stop loss and a profit target. In this example the stop moves to the entry price once the trade gains as much as it originally risked.',
    facts: ['Orders: Example settings', 'Reward ratio: 1 : 2.0', 'Trailing SL: Automatic'],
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
    const container = document.createElement('div');
    container.className = 'tradingview-widget-container';
    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    container.appendChild(widget);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.textContent = JSON.stringify({
      autosize: true,
      symbol: tvSymbol,
      interval: '15',
      timezone: 'Etc/UTC',
      theme: 'light',
      style: '1',
      locale: 'en',
      backgroundColor: '#FFFFFF',
      gridColor: 'rgba(31, 106, 71, 0.08)',
      hide_top_toolbar: true,
      hide_side_toolbar: true,
      allow_symbol_change: false,
      save_image: false,
      calendar: false,
      hide_volume: true,
      support_host: 'https://www.tradingview.com',
    });

    // The embed replaces its own script. Keep its parent intact if a symbol
    // changes while the download is in flight, and only load near the chart.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      host.appendChild(container);
      container.appendChild(script);
    }, { rootMargin: '450px' });
    observer.observe(host);
    return () => {
      observer.disconnect();
      container.remove();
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
          <span className="bot-pair">Market chart · {activeSymLabel} M15</span>
        </div>
        <div className="bot-syms" role="group" aria-label="Select live TradingView instrument">
          {TV_SYMBOLS.map((sym) => (
            <button
              key={sym.id}
              type="button"
              aria-pressed={tvSymbol === sym.id}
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
          The {activeSymLabel} chart is loading. If it stays blank, open the TradingView link below.
        </div>
        <div ref={tvWrapRef} className="tv-mount" />
      </div>

      <div className="bot-tv-attr-row">
        <a
          className="bot-tv-attr"
          href={`https://www.tradingview.com/symbols/${tvSymbol.replace(':', '-')}/`}
          rel="noopener nofollow noreferrer"
          target="_blank"
        >
          View {activeSymLabel} on TradingView ↗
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

      <div className="bot-insight" key={step}>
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

function Questions({ query = '' }) {
  const [faqTab, setFaqTab] = useState('g');
  const term = query.trim().toLowerCase();
  const matches = FAQ_ITEMS_EXPANDED.filter(item => term ? (item.q + ' ' + item.a).toLowerCase().includes(term) : item.cat === faqTab);
  return <>
    {!term && <div className="ftabs" role="tablist">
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
    </div>}
    {term && <p role="status">{matches.length ? matches.length + (matches.length === 1 ? ' matching question' : ' matching questions') : 'No matches. Try “VPS”, “license” or “broker”.'}</p>}
    <div>
      {matches.map((item, idx) => (
        <details key={item.q} open={idx === 0}>
          <summary>
            {item.q}
            <i />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  </>;
}

export default function Home() {
  const [page, setPage] = useState(getHashRoute);
  const [query, setQuery] = useState('');
  const [leaving, setLeaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);
  const navRef = useRef(null);
  const [introDone, setIntroDone] = useState(false);
  const afterZoom = useRef(null);

  // Risk calculator state
  const [instrument, setInstrument] = useState('XAUUSD');
  const [bal, setBal] = useState(10000);
  const [rsk, setRsk] = useState(1);
  const [sl, setSl] = useState(30);
  const [switches, setSwitches] = useState(INITIAL_SWITCHES);


  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    wa: '',
    pf: 'MT5',
    interest: contactInterest() || CONTACT_TOPICS['ea-01'],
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
  const deckRef = useRef(null);
  const slSecRef = useRef(null);
  const slARef = useRef(null);
  const slBRef = useRef(null);
  const slStarRef = useRef(null);
  const stepsRef = useRef(null);
  const engRef = useRef(null);
  const etrackRef = useRef(null);
  const edotsRef = useRef(null);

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

  // Discard the pinned portion of the page without moving the visible content.
  useLayoutEffect(() => {
    if (!introDone || afterZoom.current === null) return;
    const position = afterZoom.current;
    afterZoom.current = null;
    window.scrollTo({ top: position, behavior: 'instant' });
    lenisRef.current?.resize();
    lenisRef.current?.reset();
  }, [introDone]);

  const backToTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    if (!openDrop && !menuOpen) return;
    const dismiss = () => {
      setOpenDrop(null);
      setMenuOpen(false);
    };
    const outside = (event) => {
      if (!navRef.current?.contains(event.target)) dismiss();
      else if (!event.target.closest('.nav-item.open')) setOpenDrop(null);
    };
    const escape = (event) => {
      if (event.key === 'Escape') dismiss();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    window.addEventListener('scroll', dismiss, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('scroll', dismiss);
    };
  }, [openDrop, menuOpen]);

  // Hash navigation
  useEffect(() => {
    let busy = false;
    const onHash = () => {
      const next = getHashRoute();
      const interest = contactInterest();
      if (interest) {
        setSummaryText('');
        setFormData(current => ({ ...current, interest }));
      }
      setOpenDrop(null);
      if (next === page) {
        backToTop();
        return;
      }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        setPage(next);
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      if (busy) return;
      busy = true;
      setLeaving(true);
      setTimeout(() => {
        setLeaving(false);
        setPage(getHashRoute());
        setMenuOpen(false);
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
        window.scrollTo({ top: 0, behavior: "instant" });
        busy = false;
      }, 230);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [page]);

  // Lenis + scroll progress + split + how + exact scenic zoom into laptop
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer:fine)').matches && !reduce;

    let rafId = 0;
    let lenis = null;
    if (fine) {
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
    const X1 = 964.32;
    const Y1 = 569.45;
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
      const ph = pw * h / w;
      inn.style.width = `${pw}px`;
      inn.style.height = `${ph}px`;
      inn.style.transform = `scale(${w / pw})`;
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
        txt.inert = false;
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
        hero.inert = false;
        if (scHeroFillRef.current) {
          scHeroFillRef.current.style.borderRadius = '';
          scHeroFillRef.current.style.boxShadow = '';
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
        const pan = hero.querySelector('.wrap > .panel');
        if (pan) {
          pan.style.transform = '';
          pan.style.transformOrigin = '';
          pan.style.opacity = '';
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
      const runway = r.height - H;
      // The laptop is fully revealed once the last easing phase reaches 90%.
      const approach = 0.62;
      const reveal = 1 - approach;
      if (runway > 0 && -r.top >= runway * (approach + reveal * 0.9)) {
        afterZoom.current = Math.max(0, -r.top - runway);
        setIntroDone(true);
        return;
      }
      const p = clamp(-r.top / runway);

      const k = isPortrait
        ? Math.min((W * (isMobHero ? 0.8 : 0.72)) / sw, (H * 0.44) / sh)
        : Math.min((W * 0.5) / sw, (H * 0.5) / sh);
      const zA = clamp(p / approach);
      const zB = clamp((p - approach) / reveal);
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
      txt.inert = p > 0.1;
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
      hero.inert = zB <= 0.9;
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
            h: pr.height,
            mw: W,
            mh: H,
          };
        }

        // Move one continuous landscape from the laptop display into the final panel.
        // Keep it flush with the bezel until the display fills the viewport.
        const fill = scHeroFillRef.current;
        if (fill) {
          const fit = eio(clamp((zB - 0.72) / 0.17));
          const target = W <= 840 ? { w: W, h: H, cx: W / 2, cy: H / 2 } : panCache;
          const width = (scrW + 2) * (1 - fit) + target.w * fit;
          const height = (scrH + 2) * (1 - fit) + target.h * fit;
          const left = scrCx + (target.cx - scrCx) * fit - width / 2;
          const top = scrCy + (target.cy - scrCy) * fit - height / 2;
          fill.style.width = `${width}px`;
          fill.style.height = `${height}px`;
          fill.style.transform = `translate3d(${left}px,${top}px,0)`;
          fill.style.borderRadius = `${(W <= 840 ? 0 : Math.min(32, W * 0.023)) * fit}px`;
          fill.style.boxShadow = W > 840 && fit ? `0 32px 78px -56px rgba(16,62,47,${0.5 * fit})` : 'none';
        }

        if (isMobHero || isPortrait) {
          if (mobScr) {
            const mFade = 1 - clamp((zB - 0.03) / 0.1);
            if (mFade > 0.001) {
              mobScr.style.display = 'block';
              mobScr.style.opacity = `${mFade.toFixed(3)}`;
              mobScr.style.transformOrigin = '50% 50%';
              mobScr.style.transform = `translate3d(${scrCx - 604}px,${
                scrCy - 300
              }px,0) scale(${Math.min(scrW, W) / 1208})`;
            } else {
              mobScr.style.opacity = '0';
              mobScr.style.display = 'none';
            }
          }
          const panFade = clamp((zB - 0.1) / 0.17);
          const fMob = eo(clamp(zB / 0.75));
          // On phones the bezel reaches the sides well before the top and bottom.
          const available = scrH - 2 * fMob * Math.abs(scrCy - panCache.cy);
          const mobScale = Math.min(0.72 + 0.28 * fMob, available / panCache.h);
          pan.style.opacity = `${panFade.toFixed(3)}`;
          pan.style.transformOrigin = '50% 50%';
          pan.style.transform = `translate3d(${(scrCx - panCache.cx) * (1 - fMob)}px,${
            (scrCy - panCache.cy) * (1 - fMob)
          }px,0) scale(${mobScale})`;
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
        }
      }
    };

    const deck = deckRef.current;
    const deckText = deck?.querySelector('.deck-text');
    const onScroll = () => {
      const H = window.innerHeight;
      const max = document.documentElement.scrollHeight - H;
      if (progRef.current) {
        progRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }

      if (page === 'home') {
        updateScene();

        if (!reduce && deckText && isSticky(deck.firstElementChild)) {
          const progress = pinProg(deck, H);
          const offset = progress - 0.5;
          const textX = window.innerWidth * 0.6 - progress * deckText.scrollWidth;
          deckText.style.setProperty('--dx', `${textX}px`);
          deck.style.setProperty('--turn', `${-50 * offset}deg`);
          deck.style.setProperty('--lift', `${40 * offset}px`);
        }

        if (!reduce && slSecRef.current) {
          const mobile = window.innerWidth <= 680;
          const bounds = slSecRef.current.getBoundingClientRect();
          const p = mobile ? clamp((H - bounds.top) / (H + bounds.height)) : pinProg(slSecRef.current, H);
          const span = mobile ? 0 : window.innerWidth <= 1024 ? 4 : 22;
          if (mobile) {
            slSecRef.current.style.setProperty('--glide', `${(0.5 - p) * 14}vw`);
          }
          slARef.current?.style.setProperty('--a', `${-p * span}vw`);
          slBRef.current?.style.setProperty('--b', `${p * span}vw`);
          slStarRef.current?.style.setProperty('--r', `${p * 270}deg`);
          slStarRef.current?.style.setProperty('--s', `${mobile ? .8 + Math.sin(p * Math.PI) * .42 : 1 + p * 1.6}`);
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
        if (!reduce && H > 620 && window.innerWidth > 900 && engRef.current && etrackRef.current) {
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
    // Closing the risk notice restores the scrollbar without a window resize.
    // Keep the laptop mask and its contents aligned before the first scroll.
    const sceneBox = scImgRef.current?.parentElement;
    const sceneObserver = sceneBox && new ResizeObserver(onResize);
    if (sceneBox) sceneObserver.observe(sceneBox);
    onScroll();
    const timer = setTimeout(() => {
      panCache = null;
      onScroll();
    }, 250);

    return () => {
      sceneObserver?.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(crRaf);
      if (lenis) {
        lenis.off('scroll', onScroll);
        lenis.destroy();
        lenisRef.current = null;
      }
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [page]);

  // Page-level observers (card glow and reveal)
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
      const selectors = ['[data-r]'];
      if (window.innerWidth <= 740) selectors.push('.collection .dragon-card');
      if (!CSS.supports('animation-timeline: view()')) {
        selectors.push('.sec > .wrap', '.sp-sec > .wrap', '.end-invite');
      }
      document.querySelectorAll(selectors.join(',')).forEach((el, i) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
          el.classList.add('r-wait');
          requestAnimationFrame(() => el.classList.add('r-in'));
          el.style.transitionDelay = `${(i % 3) * 90}ms`;
          io.observe(el);
        }
      });
    }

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
      cleanups.forEach((fn) => fn());
    };
  }, [page]);

  const handleToggleSwitch = (key) => {
    setSwitches((prev) => prev.map((s) => (s.key === key ? { ...s, on: !s.on } : s)));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const txt = `Hello Shenron Global,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nWhatsApp / Telegram: ${
      formData.wa.trim() || '-'
    }\nPlatform: ${formData.pf}\nInterested in: ${formData.interest}\n\nMessage:\n${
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

      <RiskNotice />
      <header className={`nav${menuOpen ? ' open' : ''}`} id="nav" ref={navRef}>
        <div className="wrap">
          <div className="bar">
            <a
              href="#home"
              className="logo"
              aria-label="Shenron Global home"
              onClick={() => {
                if (page === 'home') backToTop();
                setOpenDrop(null);
                setMenuOpen(false);
              }}
            >
              <img src="/shenron-logo.png" alt="Shenron Global" width="940" height="302" />
            </a>

            <ul id="menu" className="nav-menu" data-lenis-prevent="">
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
                          if (grp.id === page) backToTop();
                        }}
                      >
                        {grp.label}
                      </a>
                    </li>
                  );
                }

                const isOpen = openDrop?.id === grp.id;
                const isGroupActive = ROUTE_TO_GROUP[page] === grp.id;

                return (
                  <li key={grp.id} className={`nav-item${isOpen ? ' open' : ''}`}
                    onPointerEnter={event => {
                      if (event.pointerType === 'mouse' && !menuOpen && !isOpen) setOpenDrop({ id: grp.id });
                    }}
                    onPointerLeave={() => {
                      if (!openDrop?.pinned) setOpenDrop(null);
                    }}
                  >
                    <button
                      type="button"
                      className={`nav-trigger${isGroupActive ? ' act' : ''}`}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() => setOpenDrop(openDrop?.pinned ? null : { id: grp.id, pinned: true })}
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
                            if (item.id === page) backToTop();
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
                >Log in</a>
              </li>
            </ul>

            <div className="nav-auth">
              <a href="#login" className={`nav-login${page === 'login' ? ' act' : ''}`}>Log in</a>
            </div>

            <button
              className="menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => { setOpenDrop(null); setMenuOpen((o) => !o); }}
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

      <main key={page} id="main" data-group={ROUTE_TO_GROUP[page]} className={leaving ? 'leaving' : ''}>
        {/* HOME */}
        {page === 'home' && (
          <div className="page" data-page="home">
            {introDone ? (
              <section className="sc-hero completed-hero">
                <div className="wrap"><HeroPanel primary /></div>
              </section>
            ) : (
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
                      Automate gold, forex and index strategies on MT4 and MT5. See the rules behind each entry, exit and skipped trade.
                    </p>
                    <div className="sc-actions">
                      <form
                        className="sc-pill-form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (heroEmail.trim()) {
                            setFormData((prev) => ({ ...prev, email: heroEmail.trim() }));
                          }
                          window.location.hash = '#contact/custom';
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
            )}

            <OurBots deckRef={deckRef} />
            <PlanSelector />
            <PartnerSections />
            <section className="sec ea-walkthrough">
              <div className="wrap sh-split">
                <div className="walk-copy">
                  <span className="eyebrow">How an EA works</span>
                  <h2>From a price move <span className="grad">to a decision.</span></h2>
                  <p className="lede">A candle closes above the morning high. Gold Dragon checks the session, the spread and your loss limit before it can send an order.</p>
                  <p className="lede">If the gap between the buy and sell prices reaches 2.5 pips, this example skips the entry. The chart shows market prices separately from the sample rules.</p>
                  <a href="#how" className="tlink">See the full process →</a>
                </div>
                <BotTradeDemo />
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
                  Decide how to enter, when to exit and how much to risk before prices start moving.
                </p>
                <p className="sl-note2">✦ Rule-based · No impulse trades · No revenge trades</p>
              </div>
            </section>

            {/* Protection */}
            <section className="sec sec-protect">
              <div className="wrap">
                <div className="prot-head">
                  <div className="sec-head" style={{ margin: 0 }}>
                    <span className="eyebrow">
                      Protection
                    </span>
                    <h2>
                      Set limits <span className="grad">before entry.</span>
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
                        the next trading session. Check the reset time against your broker’s clock.
                      </p>
                    </div>
                    <div className="ui prow-card">
                      <div className="ui-b">
                        <div className="ui-row">
                          <span className="ui-k">Example daily budget</span>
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
                      <span className="prow-idx">02 · Account equity</span>
                      <h3>Equity floor stop</h3>
                      <p>
                        When equity falls to the threshold you set, the EA requests that open positions close. The final fill can differ from the trigger price.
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
                            <span className="ui-k">Example equity</span>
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
                        Try the example switches here. To change a running advisor, edit its inputs in MetaTrader.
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

            <HomeCalculator />
            <Community />
            <section className="sec home-questions">
              <div className="wrap">
                <h2>Frequently asked <span className="grad">questions.</span></h2>
                <Questions />
                <a className="tlink" href="#faq">Visit the help center →</a>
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
            <WorksCover/>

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

            <RuleExample />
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
        {['bots', 'pricing', 'results', 'testimonials', 'about', 'terms'].includes(page) && <StorePage page={page} />}
        {page === 'return-calculator' && <ReturnCalculator />}

        {/* FAQ */}
        {page === 'faq' && (
          <div className="page" data-page="faq">
            <HelpCover query={query} setQuery={setQuery}/>
            <section className="sec" style={{ paddingTop: 30 }}>
              <div className="wrap narrow">
                <Questions query={query} />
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
        {(page === 'login' || page === 'register') && <AuthPage key={`portal-${page}`} mode={page} />}

        {/* RISK DISCLOSURE */}
        {page === 'disclosure' && (
          <div className="page" data-page="disclosure">
            <PageHero current="Risk disclosure" title="Understand" accent="the risks." lede="Read about the limits of automation, historical tests and trading with leverage before using an advisor." />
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
              </div>
            </section>
          </div>
        )}
        {page !== 'home' && <React.Fragment key={page}>
          <PageGuide page={page} />
          <Chapters page={page} />
          <NextPageBridge page={page} />
        </React.Fragment>}
      </main>

      <SiteFooter onTop={backToTop} />
    </>
  );
}
