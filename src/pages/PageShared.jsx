import { EA_PRODUCTS } from '../data/siteData';
import { HeroArt } from './HeroArt';
import { Explore } from './Covers';
import { ArrowDown } from 'lucide-react';

export function PageHero({ current, title, accent, lede }) {
  return <section className="cover illustrated">
    <div className="wrap">
      <div>
        <span className="imprint">{current}</span>
        <h1>{title} <em>{accent}</em></h1>
        <p>{lede}</p>
        <Explore>Read the {current === 'Risk disclosure' ? 'disclosure' : 'terms'} <ArrowDown/></Explore>
      </div>
      <HeroArt page={current} />
    </div>
  </section>;
}

const tradingTools = [
  ['Account limits', 'Risk Management', '#risk-management'],
  ['Trade size', 'Position Size Calculator', '#calculator'],
  ['MetaTrader setup', 'VPS Hosting', '#vps'],
];

const nextPages = {
  'compare-eas': ['Licensing', 'Compare monthly plans', '#pricing'],
  'verified-records': ['Next in Performance', 'Accuracy & Win Rate', '#accuracy'],
  accuracy: ['Next in Performance', 'Trading History Ledger', '#trading-history'],
  'trading-history': ['Next category', 'Tools · Risk Management', '#risk-management'],
  timeframes: ['Next in Tools', 'VPS Hosting Services', '#vps'],
  faq: ['Next section', 'Relationship Manager', '#relationship-manager'],
  disclosure: ['Back to start', 'Home', '#home'],
};

export function NextPageBridge({ page }) {
  if (page === 'backtesting' || tradingTools.some(([, , href]) => href === '#' + page)) {
    return (
      <nav className="wrap next-page next-tools" aria-label="Related trading tools">
        {tradingTools.map(link => link[2] !== '#' + page && <PageLink key={link[2]} link={link} />)}
      </nav>
    );
  }
  const product = EA_PRODUCTS[page];
  const link = product ? ['Next in Products', 'Compare advisors', '#compare-eas'] : nextPages[page];
  if (!link) return null;
  return <div className="wrap next-page"><PageLink link={link} /></div>;
}

function PageLink({ link: [small, label, href] }) {
  return (
    <a className="nextlink" href={href}>
      <span>
        <small>{small}</small>
        <b>{label}</b>
      </span>
      <span className="arr" aria-hidden="true">
        <svg><use href="#arr" /></svg>
      </span>
    </a>
  );
}

export function DataTable({ headings, rows, emptyMessage }) {
  return <div className="sp-table-wrap">
    <table className="sp-table">
      <thead>
        <tr>{headings.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(({ id, cells }) => <tr key={id}>
          {cells.map((cell, index) => <td key={headings[index]}>
            <span className="column-name" aria-hidden="true">{headings[index]}</span>
            <div>{cell}</div>
          </td>)}
        </tr>)}
        {!rows.length && <tr><td colSpan={headings.length}>{emptyMessage}</td></tr>}
      </tbody>
    </table>
  </div>;
}
