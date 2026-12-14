import { DragonArt, RuleExample } from './DragonSections';
import React, { useState } from 'react';
import { COMPARE_ROWS, EA_PRODUCTS } from '../data/siteData';
import { NextPageBridge, PageHero } from './PageShared';

export function ProductDetailPage({ productId }) {
  const product = EA_PRODUCTS[productId] || EA_PRODUCTS['ea-01'];
  const presetKeys = Object.keys(product.presets);
  const [preset, setPreset] = useState(presetKeys[1] || presetKeys[0]);
  const activePreset = product.presets[preset] || product.presets[presetKeys[0]];

  return (
    <div className="page" data-page={product.id}>
      <PageHero
        group="Products"
        current={product.name}
        title={product.name.split(' ').slice(0, -1).join(' ')}
        accent={product.name.split(' ').slice(-1)[0]}
        lede={product.tagline}
        actions={
          <>
            <a href="#relationship-manager" className="btn btn-gold">
              Request live demo{' '}
              <svg>
                <use href="#arr" />
              </svg>
            </a>
            <a href="#backtesting" className="btn btn-ghost">
              View sample backtests
            </a>
          </>
        }
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="product-identity">
            <DragonArt product={product} />
            <div>
              <h2 style={{ fontSize: 'clamp(24px, 2.6vw, 36px)' }}>{product.traits}</h2>
              <p className="lede">{product.meaning}</p>
            </div>
          </div>
          <div className="sp-grid-2" style={{ alignItems: 'start' }}>
            <div className="sp-panel">
              <span className="chip">
                <i />
                {product.badge}
              </span>
              <h2 style={{ marginTop: 14, fontSize: 'clamp(26px, 3vw, 38px)' }}>
                How {product.name} trades
              </h2>
              <p className="lede" style={{ marginTop: 12, fontSize: 16 }}>
                {product.desc}
              </p>
              <ul className="ticks" style={{ marginTop: 22 }}>
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="sp-panel tinted">
              <div className="ui-row" style={{ marginBottom: 14 }}>
                <div>
                  <span className="eyebrow" style={{ color: 'var(--em2)' }}>
                    Interactive preset
                  </span>
                  <h3 style={{ marginTop: 4, color: 'var(--fg)' }}>Risk profile &amp; sample performance</h3>
                </div>
              </div>
              <div className="sp-tabs" role="tablist" aria-label={`${product.name} risk presets`}>
                {presetKeys.map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={preset === k}
                    className={`sp-tab${preset === k ? ' on' : ''}`}
                    onClick={() => setPreset(k)}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <div className="sp-preset-grid">
                <div className="sp-preset-box">
                  <span>Risk / Trade</span>
                  <b>{activePreset.risk}</b>
                </div>
                <div className="sp-preset-box">
                  <span>Daily Loss Cap</span>
                  <b>{activePreset.dailyCap}</b>
                </div>
                <div className="sp-preset-box">
                  <span>Trailing Mode</span>
                  <b>{activePreset.trail}</b>
                </div>
                <div className="sp-preset-box">
                  <span>Profit Factor</span>
                  <b>{activePreset.pf}</b>
                </div>
                <div className="sp-preset-box">
                  <span>Sample max drawdown</span>
                  <b>{activePreset.dd}</b>
                </div>
                <div className="sp-preset-box">
                  <span>Annualized Avg</span>
                  <b>{activePreset.yr}</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RuleExample key={product.id} productId={product.id} />
      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-panel">
            <h3 style={{ marginBottom: 14 }}>Technical specifications</h3>
            <dl className="specs" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 28px' }}>
              {product.specs.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <NextPageBridge small="Next in Products" label={product.next.label} href={product.next.href} />
      </section>
    </div>
  );
}

export function CompareEasPage() {
  const [platformFilter, setPlatformFilter] = useState('All');

  const plans = [
    {
      badge: 'Ready Engine',
      title: 'Gold Dragon or Jade Dragon',
      price: '$290',
      sub: 'One-time setup · MT4 or MT5',
      items: ['Full licensed .ex4 / .ex5 delivery', 'Conservative & Balanced .set presets', 'Hard drawdown & spread guards built-in', '1-on-1 VPS onboarding session'],
      href: '#ea-01',
      cta: 'Inspect EA Product 01',
    },
    {
      badge: 'Most Popular · Bundle',
      title: 'All three Dragons',
      price: '$540',
      sub: 'Complete suite + dual terminal license',
      items: ['Gold Dragon + Jade Dragon + Shadow Dragon', 'Funded evaluation risk profiles ready', 'Equinix LD4 VPS pre-install checklist', 'Priority Relationship Manager desk'],
      href: '#ea-03',
      cta: 'Explore EA Product 03',
      featured: true,
    },
    {
      badge: 'Bespoke Code',
      title: 'Custom Strategy Build',
      price: 'Scoped',
      sub: 'Your strategy rules coded from scratch',
      items: ['Complete MQL4 & MQL5 engineering', '99.9% tick-data backtest dossier', 'Forward demo phase before real capital', 'Optional full private source handoff'],
      href: '#relationship-manager',
      cta: 'Meet Relationship Manager',
    },
  ];

  return (
    <div className="page" data-page="compare-eas">
      <PageHero
        group="Products"
        current="Compare EAs"
        title="Compare every"
        accent="Shenron engine."
        lede="Side-by-side rules, drawdown behavior, and platform support so you pick the exact fit for your broker or funded challenge."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-toolbar">
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>Specification comparison</h2>
            <div className="sp-tabs" role="group" aria-label="Filter platform compatibility">
              {['All', 'MT4 Ready', 'Prop-Firm'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`sp-tab${platformFilter === opt ? ' on' : ''}`}
                  onClick={() => setPlatformFilter(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Specification</th>
                  <th>EA 01 · Gold Dragon</th>
                  <th>EA 02 · Jade Dragon</th>
                  <th>EA 03 · Shadow Dragon</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.filter((r) => {
                  if (platformFilter === 'MT4 Ready') return r.metric !== 'Grid / Martingale';
                  return true;
                }).map((row) => (
                  <tr key={row.metric}>
                    <td style={{ fontWeight: 600 }}>{row.metric}</td>
                    <td>{row.ea1}</td>
                    <td>{row.ea2}</td>
                    <td>
                      {platformFilter === 'Prop-Firm' && row.metric === 'Prop-Firm Mode' ? (
                        <span className="sp-pill win">{row.ea3}</span>
                      ) : (
                        row.ea3
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sp-sec">
        <div className="wrap">
          <h2 style={{ marginBottom: 20, fontSize: 'clamp(24px, 3vw, 34px)' }}>Licensing &amp; onboarding options</h2>
          <div className="sp-grid-3">
            {plans.map((p) => (
              <div key={p.title} className={`sp-panel${p.featured ? ' tinted' : ''}`} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="eyebrow" style={{ color: p.featured ? 'var(--em2)' : 'var(--dim)' }}>
                  {p.badge}
                </span>
                <h3 style={{ color: 'var(--fg)' }}>{p.title}</h3>
                <div style={{ fontFamily: 'var(--f-display)', fontSize: 38, fontWeight: 700, letterSpacing: '-0.03em' }}>
                  {p.price}
                </div>
                <p style={{ fontSize: 13.5, color: p.featured ? 'var(--muted)' : 'var(--muted)' }}>{p.sub}</p>
                <ul className="ticks" style={{ marginTop: 6, flex: 1 }}>
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href={p.href}
                  className={`btn ${p.featured ? 'btn-ghost' : 'btn-gold'}`}
                  style={
                    p.featured
                      ? { background: '#ffffff', color: '#0c271a', borderColor: '#ffffff', marginTop: 10 }
                      : { marginTop: 10 }
                  }
                >
                  {p.cta}{' '}
                  <svg>
                    <use href="#arr" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
        <NextPageBridge small="Next category" label="Performance · Backtesting Results" href="#backtesting" />
      </section>
    </div>
  );
}
