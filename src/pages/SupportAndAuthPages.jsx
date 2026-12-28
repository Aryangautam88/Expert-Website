import { CONTACT_TOPICS } from '../data/siteData';
import { ContactChannels } from './Features';
import { ContactCover } from './ContactCover';
import React, { useState } from 'react';
import { api } from '../session';

export function RelationshipManagerPage({
  formData,
  setFormData,
  summaryText,
  setSummaryText,
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const {id} = await api('contact',formData);
      setSummaryText('Request #' + id + ' received');
      setFormData(current=>({...current, msg:'', wa:'', name:'', email:''}));
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }
  const topics = [
    ['Choose an advisor', CONTACT_TOPICS['ea-01'], 'Compare instruments, platforms and license options.'],
    ['Plan a custom build', CONTACT_TOPICS.custom, 'Describe the trade you want to automate and the conditions that should stop it.'],
    ['Get VPS setup help', CONTACT_TOPICS.vps, 'Ask about server location, hosting options and terminal capacity.'],
  ];

  return (
    <div className="page" data-page="relationship-manager">
      <ContactCover/>
      <section className="sp-sec">
        <div className="wrap">
          <div className="topic-options" role="group" aria-label="Contact topic">
            {topics.map(([title, topic, text]) => (
              <button type="button" key={topic} aria-pressed={formData.interest === topic || (topic === CONTACT_TOPICS['ea-01'] && ![CONTACT_TOPICS.custom, CONTACT_TOPICS.vps, CONTACT_TOPICS.recovery].includes(formData.interest))}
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
                      maxLength={80} autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      type="email"
                      required
                      maxLength={254} autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </label>
                  <label>
                    WhatsApp / Telegram
                    <input
                      maxLength={80} autoComplete="tel"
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
                      {Object.values(CONTACT_TOPICS).map(topic => <option key={topic}>{topic}</option>)}
                    </select>
                  </label>
                  <label className="full">
                    {formData.interest === CONTACT_TOPICS.recovery ? 'Request a reset code for your registered email. Leave out passwords and codes.' : 'Message for your Relationship Manager'}
                    <textarea
                      maxLength={2000} placeholder="How can we help? Leave out passwords and private account details."
                      value={formData.msg}
                      onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                    />
                  </label>
                  {error && <p className="full" role="alert">{error}</p>}
                  <button className="btn btn-gold full" type="submit" disabled={busy}>
                    {busy ? 'Sending…' : 'Send message'}
                    <svg>
                      <use href="#arr" />
                    </svg>
                  </button>
                </form>
              ) : (
                <div className="summary show">
                  <h3 role="status">{summaryText}</h3>
                  <p>Your message is in the support inbox. Keep the request number for follow-up. {formData.interest === CONTACT_TOPICS.recovery && <a className="tlink" href="#reset">Enter a reset code</a>}</p>
                  <button className="btn btn-ghost" type="button" onClick={() => setSummaryText('')}>Send another message</button>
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
