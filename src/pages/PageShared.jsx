import React from 'react';

export function PageHero({ group, current, title, accent, lede, actions }) {
  return (
    <section className="phero">
      <div className="wrap">
        <div>
          <span className="crumb">
            <a href="#home">Home</a>
            {group ? (
              <>
                {' '}
                / <span>{group}</span>
              </>
            ) : null}{' '}
            / <b>{current}</b>
          </span>
          <h1>
            {title} <span className="grad">{accent}</span>
          </h1>
          {lede ? <p className="lede" style={{ marginTop: 20 }}>{lede}</p> : null}
          {actions ? <div className="phero-actions">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function NextPageBridge({ small = 'Next section', label, href }) {
  return (
    <div className="wrap">
      <a className="nextlink" href={href}>
        <span>
          <small>{small}</small>
          <b>{label}</b>
        </span>
        <span className="arr">
          <svg>
            <use href="#arr" />
          </svg>
        </span>
      </a>
    </div>
  );
}
