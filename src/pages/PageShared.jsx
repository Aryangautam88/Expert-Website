import { ArrowDown } from 'lucide-react';
import { HeroArt } from './HeroArt';

export function PageHero({ group, current, title, accent, lede, actions }) {
  const explore = (event) => {
    const next = event.currentTarget.closest('section').nextElementSibling;
    if (!next) return;
    const header = document.getElementById('nav');
    window.scrollBy({
      top: next.getBoundingClientRect().top - header.offsetHeight,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <section className="phero illustrated">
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
        <HeroArt page={current} />
      </div>
      <button className="explore-cue" onClick={explore}>
        Scroll to explore <ArrowDown size={16} aria-hidden="true" />
      </button>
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
