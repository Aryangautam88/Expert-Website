import React, { useState } from 'react';
import { TESTIMONIALS, TUTORIAL_VIDEOS } from '../data/siteData';
import { NextPageBridge, PageHero } from './PageShared';

export function TutorialsPage() {
  const [cat, setCat] = useState('All');
  const [playing, setPlaying] = useState(null);

  const cats = ['All', 'Getting Started', 'MT4/MT5 Setup', 'Risk Config', 'VPS Deploy'];
  const list = cat === 'All' ? TUTORIAL_VIDEOS : TUTORIAL_VIDEOS.filter((v) => v.cat === cat);

  return (
    <div className="page" data-page="tutorials">
      <PageHero
        group="Resources"
        current="Tutorials & Explanation Videos"
        title="Learn every switch"
        accent="in minutes."
        lede="Guided visual walkthroughs covering MetaTrader installation, risk preset loading, drawdown protection, and Equinix VPS setup."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-toolbar">
            <div className="sp-tabs" role="group" aria-label="Filter tutorial category">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`sp-tab${cat === c ? ' on' : ''}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>
              {list.length} walkthrough{list.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="sp-grid-2">
            {list.map((vid) => (
              <article key={vid.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="sp-vid-thumb">
                  <div className="ui-row">
                    <span className="sp-pill win">{vid.cat}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#cfe7d8' }}>{vid.duration}</span>
                  </div>
                  <button
                    type="button"
                    className="sp-play-btn"
                    aria-label={`Preview ${vid.title}`}
                    onClick={() => setPlaying(vid)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
                <h3 style={{ fontSize: 20 }}>{vid.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--muted)' }}>{vid.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
                  {vid.chapters.map((ch) => (
                    <span
                      key={ch}
                      style={{
                        fontSize: 11.5,
                        padding: '4px 9px',
                        borderRadius: 999,
                        background: '#eff7f2',
                        color: 'var(--em2)',
                        fontWeight: 600,
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {playing && (
          <div className="sp-modal-back" role="dialog" aria-modal="true" aria-label={playing.title} onClick={() => setPlaying(null)}>
            <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
              <div className="ui-row" style={{ marginBottom: 14 }}>
                <span className="sp-pill win">{playing.cat}</span>
                <button
                  type="button"
                  style={{ color: '#cde8d7', fontSize: 13, fontWeight: 600 }}
                  onClick={() => setPlaying(null)}
                >
                  Close ✕
                </button>
              </div>
              <h3 style={{ color: '#ffffff', marginBottom: 10 }}>{playing.title}</h3>
              <p style={{ color: '#b9dbca', fontSize: 14, marginBottom: 16 }}>{playing.summary}</p>
              <div style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(111,219,163,0.2)' }}>
                <strong style={{ display: 'block', marginBottom: 10, fontSize: 13, color: '#6fdba3' }}>
                  Lesson Chapters ({playing.duration})
                </strong>
                <ul className="ticks" style={{ margin: 0 }}>
                  {playing.chapters.map((ch) => (
                    <li key={ch} style={{ color: '#eef7f1' }}>
                      {ch}
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ marginTop: 18, display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <a href="#relationship-manager" className="btn btn-gold" onClick={() => setPlaying(null)}>
                  Request live onboarding call
                </a>
              </div>
            </div>
          </div>
        )}
        <NextPageBridge small="Next in Resources" label="Trader Testimonials" href="#testimonials" />
      </section>
    </div>
  );
}

export function TestimonialsPage() {
  const [filter, setFilter] = useState('All');
  const items =
    filter === 'All'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.product.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="page" data-page="testimonials">
      <PageHero
        group="Resources"
        current="Testimonials"
        title="Trusted by traders who"
        accent="value discipline."
        lede="Rated 4.9 / 5.0 across automated Gold, FX major, prop-firm challenge, and bespoke MetaTrader client deployments."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-toolbar">
            <div className="sp-tabs" role="group" aria-label="Filter testimonials by EA">
              {['All', 'Gold Dragon', 'Jade Dragon', 'Shadow Dragon', 'Custom'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`sp-tab${filter === opt ? ' on' : ''}`}
                  onClick={() => setFilter(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
            <span className="sp-pill win">4.9 ★ Average Rating</span>
          </div>

          <div className="sp-grid-3">
            {items.map((t) => (
              <article key={t.name} className="sp-panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="ui-row">
                  <span className="sp-pill buy">{t.product}</span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--em2)' }}>★ {t.rating}</span>
                </div>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--fg)', flex: 1 }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
                  <strong style={{ display: 'block', fontSize: 14 }}>{t.name}</strong>
                  <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                    {t.role} · {t.region}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <NextPageBridge small="Next in Resources" label="Frequently Asked Questions" href="#faq" />
      </section>
    </div>
  );
}
