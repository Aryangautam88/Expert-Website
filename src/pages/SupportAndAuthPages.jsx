import React, { useState } from 'react';
import { NextPageBridge, PageHero } from './PageShared';

export function RelationshipManagerPage({
  formData,
  setFormData,
  summaryText,
  setSummaryText,
  copyLabel,
  onSubmit,
  onCopy,
}) {
  const specialists = [
    {
      name: 'Aarav Mehta',
      role: 'Lead Quant Onboarding',
      desk: 'Gold Dragon & Custom EA Architecture',
      hours: 'Mon – Fri · 07:00 – 18:00 UTC',
    },
    {
      name: 'Layla Al-Hashimi',
      role: 'Senior Client Desk (Dubai)',
      desk: 'Prop-Firm Setup, VPS & Account Sizing',
      hours: 'Sun – Fri · 05:00 – 16:00 UTC',
    },
  ];

  return (
    <div className="page" data-page="relationship-manager">
      <PageHero
        group="Support"
        current="Relationship Manager"
        title="Dedicated desk for"
        accent="every account."
        lede="Speak directly with a Shenron onboarding engineer for EA recommendations, custom MQL4/MQL5 scoping, or live Equinix VPS setup."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-grid-2" style={{ marginBottom: 24 }}>
            {specialists.map((sp) => (
              <div key={sp.name} className="sp-panel dark">
                <div className="ui-row">
                  <span className="sp-pill win">Active Desk</span>
                  <span style={{ fontSize: 12, color: '#9ed9b9' }}>{sp.hours}</span>
                </div>
                <h3 style={{ marginTop: 12, color: '#ffffff' }}>{sp.name}</h3>
                <p style={{ marginTop: 4, color: '#6fdba3', fontWeight: 600, fontSize: 13.5 }}>{sp.role}</p>
                <p style={{ marginTop: 8, fontSize: 14 }}>{sp.desk}</p>
              </div>
            ))}
          </div>

          <div className="wrap split" style={{ padding: 0, alignItems: 'start' }}>
            <div className="card" style={{ padding: 30 }}>
              {!summaryText ? (
                <form className="cform" onSubmit={onSubmit}>
                  <label>
                    Full name
                    <input
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </label>
                  <label>
                    WhatsApp / Telegram
                    <input
                      autoComplete="tel"
                      value={formData.wa}
                      onChange={(e) => setFormData({ ...formData, wa: e.target.value })}
                    />
                  </label>
                  <label>
                    MetaTrader platform
                    <select
                      value={formData.pf}
                      onChange={(e) => setFormData({ ...formData, pf: e.target.value })}
                    >
                      <option>MT5</option>
                      <option>MT4</option>
                      <option>Not sure</option>
                    </select>
                  </label>
                  <label className="full">
                    Topic / EA product
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    >
                      <option>EA Product 01 · Gold Dragon</option>
                      <option>EA Product 02 · Trend Rider</option>
                      <option>EA Product 03 · Apex Shield</option>
                      <option>Custom EA Build</option>
                      <option>Equinix VPS Onboarding</option>
                    </select>
                  </label>
                  <label className="full">
                    Message for your Relationship Manager
                    <textarea
                      placeholder="Share your broker, target risk %, or custom strategy rules..."
                      value={formData.msg}
                      onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                    />
                  </label>
                  <button className="btn btn-gold full" type="submit">
                    Generate briefing for manager{' '}
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </button>
                </form>
              ) : (
                <div className="summary show">
                  <h3>Briefing ready to send</h3>
                  <p style={{ color: 'var(--muted)' }}>
                    Copy your formatted request and send directly to your Relationship Manager via WhatsApp or shenronglobal.ae.
                  </p>
                  <pre>{summaryText}</pre>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button className="btn btn-ink" type="button" onClick={onCopy}>
                      {copyLabel}
                    </button>
                    <button className="btn btn-ghost" type="button" onClick={() => setSummaryText('')}>
                      Edit request
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="ccards">
              <div className="ccard">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
                <div>
                  <b>Official Portal</b>
                  <span>www.shenronglobal.ae</span>
                </div>
              </div>
              <div className="ccard">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <b>Advisory Desk</b>
                  <span>Dubai, United Arab Emirates</span>
                </div>
              </div>
              <div className="ccard">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <div>
                  <b>Response SLA</b>
                  <span>Under 4 working hours</span>
                </div>
              </div>
              <a
                className="btn btn-ink"
                href="https://www.shenronglobal.ae"
                target="_blank"
                rel="noopener noreferrer"
                style={{ justifySelf: 'start', marginTop: 6 }}
              >
                Open shenronglobal.ae{' '}
                <svg>
                  <use href="#arr" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <NextPageBridge small="Account access" label="Client Login Portal" href="#login" />
      </section>
    </div>
  );
}

export function AuthPage({ mode = 'login' }) {
  const isLogin = mode === 'login';
  const [showPw, setShowPw] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('MT5');

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page" data-page={mode}>
      <section className="phero" style={{ paddingBottom: 24 }}>
        <div className="wrap">
          <span className="crumb">
            <a href="#home">Home</a> / <b>{isLogin ? 'Login' : 'Register'}</b>
          </span>
        </div>
      </section>

      <section className="sp-sec" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="sp-auth-wrap">
            <div className="sp-auth-side">
              <div>
                <span className="sp-pill win">{isLogin ? 'Client Portal' : '2-Minute Onboarding'}</span>
                <h1 style={{ fontSize: 'clamp(30px, 3.6vw, 46px)', marginTop: 18, color: '#ffffff' }}>
                  {isLogin ? 'Welcome back to Shenron.' : 'Start automating your rules.'}
                </h1>
                <p style={{ marginTop: 14, color: '#cfe7d8', fontSize: 15, lineHeight: 1.6 }}>
                  {isLogin
                    ? 'Access licensed .ex4/.ex5 builds, download risk preset files, manage Equinix VPS slots, and connect with your Relationship Manager.'
                    : 'Register your trader profile to request demo EA builds, test MetaTrader presets safely, and schedule onboarding with our Dubai desk.'}
                </p>
              </div>
              <ul className="ticks" style={{ margin: 0 }}>
                <li style={{ color: '#e6f5ec' }}>MT4 &amp; MT5 license key management</li>
                <li style={{ color: '#e6f5ec' }}>Direct .set preset &amp; backtest downloads</li>
                <li style={{ color: '#e6f5ec' }}>1-on-1 Relationship Manager access</li>
              </ul>
            </div>

            <div className="sp-auth-card">
              {submitted ? (
                <div className="sp-alert-ok">
                  <h3 style={{ marginBottom: 8 }}>
                    {isLogin ? 'Portal Verification Dispatched' : 'Trader Profile Prepared'}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                    {isLogin
                      ? `Security verification link prepared for ${email || 'your account'}. Because this is a front-end preview portal, contact your Relationship Manager if you need immediate EA file delivery.`
                      : `Profile created for ${name || 'Trader'} (${platform} · ${email}). Next step: connect with your Relationship Manager to activate your demo license.`}
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                    <a href="#relationship-manager" className="btn btn-gold">
                      Go to Relationship Manager
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={() => setSubmitted(false)}>
                      Reset form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit}>
                  <h2 style={{ fontSize: 28, marginBottom: 6 }}>
                    {isLogin ? 'Sign in to client desk' : 'Create trader account'}
                  </h2>
                  <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 22 }}>
                    {isLogin ? 'Need access first? ' : 'Already have credentials? '}
                    <a
                      href={isLogin ? '#register' : '#login'}
                      style={{ color: 'var(--em2)', fontWeight: 600 }}
                    >
                      {isLogin ? 'Register here →' : 'Sign in here →'}
                    </a>
                  </p>

                  {!isLogin && (
                    <label className="sp-field">
                      Full name
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rohan Malhotra"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                  )}

                  <label className="sp-field">
                    Work or trading email
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>

                  {!isLogin && (
                    <label className="sp-field">
                      Primary trading platform
                      <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                        <option value="MT5">MetaTrader 5 (MT5)</option>
                        <option value="MT4">MetaTrader 4 (MT4)</option>
                        <option value="Both">Both MT4 &amp; MT5</option>
                      </select>
                    </label>
                  )}

                  <label className="sp-field">
                    Password
                    <div style={{ position: 'relative', display: 'flex' }}>
                      <input
                        type={showPw ? 'text' : 'password'}
                        required
                        minLength={6}
                        placeholder="Enter at least 6 characters"
                        style={{ width: '100%', paddingRight: 64 }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((s) => !s)}
                        style={{
                          position: 'absolute',
                          right: 10,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          fontSize: 12,
                          fontWeight: 600,
                          color: 'var(--em2)',
                          padding: '4px 6px',
                        }}
                      >
                        {showPw ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </label>

                  <button type="submit" className="btn btn-gold" style={{ width: '100%', marginTop: 8 }}>
                    {isLogin ? 'Sign in securely' : 'Create trader account'}{' '}
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
