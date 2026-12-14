import { ContactChannels } from './Features';
import React, { useState } from 'react';
import { HeroArt } from './HeroArt';
import { PageHero } from './PageShared';

export function RelationshipManagerPage({
  formData,
  setFormData,
  summaryText,
  setSummaryText,
  copyLabel,
  onSubmit,
  onCopy,
}) {
  const topics = [
    ['Choose an advisor', 'EA Product 01 · Gold Dragon', 'Compare instruments, platforms and license options.'],
    ['Plan a custom build', 'Custom EA Build', 'Describe the trade you want to automate and the conditions that should stop it.'],
    ['Set up a VPS', 'VPS Onboarding', 'Ask about server location, hosting options and terminal capacity.'],
  ];

  return (
    <div className="page" data-page="relationship-manager">
      <PageHero
        group="Support"
        current="Contact"
        title="What are you"
        accent="working on?"
        lede="Pick a topic to start your message. You can review the details before opening your email app."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="topic-options" role="group" aria-label="Contact topic">
            {topics.map(([title, topic, text]) => (
              <button type="button" key={topic} aria-pressed={formData.interest === topic || (topic.startsWith('EA Product') && formData.interest.startsWith('EA Product'))}
                onClick={() => {
                  setSummaryText('');
                  setFormData({ ...formData, interest: topic });
                }}>
                <strong>{title}</strong><span>{text}</span>
              </button>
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
                      <option>EA Product 02 · Jade Dragon</option>
                      <option>EA Product 03 · Shadow Dragon</option>
                      <option>Custom EA Build</option>
                      <option>VPS Onboarding</option>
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
                    Review my message{' '}
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </button>
                </form>
              ) : (
                <div className="summary show">
                  <h3>Briefing ready to send</h3>
                  <p style={{ color: 'var(--muted)' }}>
                    Check your details and open the draft in your email app to send it to the support desk.
                  </p>
                  <pre>{summaryText}</pre>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <a className="btn btn-gold" href={`mailto:support@shenronglobal.ae?subject=${encodeURIComponent(formData.interest)}&body=${encodeURIComponent(summaryText)}`}>Open email draft</a>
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
                  <b>Support email</b>
                  <span>support@shenronglobal.ae</span>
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
      </section>
      <ContactChannels />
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
              <h1>
                {isLogin ? 'Welcome back' : 'Create your'}{' '}
                <span className="grad">{isLogin ? 'to Shenron.' : 'trader profile.'}</span>
              </h1>
              <p className="lede">This is a preview of the client portal. Use sample details to explore the form. For a license or help with MetaTrader, <a href="#contact">contact our team</a>.</p>
              <HeroArt page="Client portal" />
            </div>

            <div className="sp-auth-card">
              {submitted ? (
                <div className="sp-alert-ok">
                  <h3 style={{ marginBottom: 8 }}>
                    {isLogin ? 'Sign-in preview' : 'Trader profile preview'}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                    {isLogin
                      ? `You entered ${email}. No verification email was sent. Contact our team for account access.`
                      : `Your sample profile for ${name} (${platform} · ${email}) is complete. Contact our team to request access.`}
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
                    {isLogin ? 'Sign in to the client portal' : 'Create trader account'}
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
                    {isLogin ? 'Preview sign-in' : 'Preview registration'}{' '}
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
