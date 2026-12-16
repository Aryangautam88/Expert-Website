import { ArrowUpRight } from 'lucide-react';

const guides = {
  terms: {
    title: 'Keep a record of your order',
    intro: 'Save your quotation, payment receipt and the version of the terms supplied with your order.',
    items: [
      ['Changing brokers or accounts', 'Before moving a license, ask how to deactivate the old installation, whether a transfer fee applies and how long reactivation takes.'],
      ['Custom development', 'Document the entry and exit rules, test period, acceptance criteria and permissions for source code before development begins.'],
      ['Reporting an issue', 'Include your platform build, product version and a redacted terminal log. Remove passwords and account identifiers before sharing screenshots.'],
    ],
    link: ['#disclosure', 'Read the risk disclosure'],
  },
  'relationship-manager': {
    title: 'Planning a change to your setup?',
    intro: 'A few details help the desk check what will carry over to a new installation.',
    items: [
      ['Switching platforms', 'Tell us which Dragon you run and which terminal you plan to use. An MT4 installation needs a different file from an MT5 installation.'],
      ['Moving to a VPS', 'List the terminals you want to run and the one you plan to retire. Ask how to transfer the license and avoid running the same advisor twice.'],
      ['Custom strategy requests', 'Describe one example that should open a trade and one that should be skipped. Include how you would size and exit the position.'],
    ],
    link: ['#how', 'See the development process'],
  },
  backtesting: {
    title: 'Can the result be reproduced?',
    intro: 'A strategy test depends on more than its starting balance.',
    items: [
      ['Match the trading conditions', 'Check the historical data source, broker time zone, spread assumptions, commission and contract size. Save the exact advisor version and input settings.'],
      ['Allow for indicator warm-up', 'Check that both runs have enough price history before the first trade. A moving average needs earlier prices to calculate its first value.'],
      ['Compare with demo execution', 'Match order times and fills against the simulation. Record skipped trades and differences in spread or latency before changing the settings.'],
    ],
    link: ['#return-calculator', 'Model a scenario'],
  },
};

export function PageGuide({ page }) {
  const guide = guides[page];
  if (!guide) return null;
  return <section className="sec guide">
    <div className="wrap">
      <div>
        <h2>{guide.title}</h2>
        <p className="lede">{guide.intro}</p>
        <a className="tlink" href={guide.link[0]}>{guide.link[1]} <ArrowUpRight size={18} /></a>
      </div>
      <div>{guide.items.map(([title, text]) => (
        <article className="guide-chapter" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}</div>
    </div>
  </section>;
}
