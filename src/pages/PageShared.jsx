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

const nextPages = {
  'compare-eas': ['Licensing', 'Compare monthly plans', '#pricing'],
  backtesting: ['Next in Performance', 'Sample Trading Records', '#verified-records'],
  'verified-records': ['Next in Performance', 'Accuracy & Win Rate', '#accuracy'],
  accuracy: ['Next in Performance', 'Trading History Ledger', '#trading-history'],
  'trading-history': ['Next category', 'Tools · Risk Management', '#risk-management'],
  'risk-management': ['Next in Tools', 'Risk & Profit Calculator', '#calculator'],
  calculator: ['Next in Tools', 'Trading Timeframe & Sessions', '#timeframes'],
  timeframes: ['Next in Tools', 'VPS Hosting Services', '#vps'],
  vps: ['Next step', 'MetaTrader setup guides', '#tutorials'],
  how: ['Next in Resources', 'Setup tutorials', '#tutorials'],
  faq: ['Next section', 'Relationship Manager', '#relationship-manager'],
  disclosure: ['Back to start', 'Home', '#home'],
};

export function NextPageBridge({ page }) {
  const product = EA_PRODUCTS[page];
  const link = product ? ['Next in Products', product.next.label, product.next.href] : nextPages[page];
  if (!link) return null;
  const [small, label, href] = link;
  return (
    <div className="wrap next-page">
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
