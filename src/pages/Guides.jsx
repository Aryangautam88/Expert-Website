import { ArrowUpRight } from 'lucide-react';

const guides = {
  bots: {
    title: 'Which market do you follow?',
    intro: 'Start with the instrument you already understand. Then check what could prevent a trade.',
    items: [
      ['I follow gold around the London open', 'Gold Dragon watches XAUUSD on 15-minute candles. On demo, compare the spread during a quiet hour with the spread just after a major announcement. A valid price signal can still be too expensive to trade.'],
      ['I watch several currency pairs', 'Jade Dragon combines hourly direction with shorter pullbacks. Check how simultaneous EURUSD and GBPUSD trades affect total exposure to the dollar.'],
      ['I trade under account limits', 'Shadow Dragon tracks equity alongside session breakouts. Compare the daily reset time, open losses and trailing limits with the written rules for your account.'],
    ],
    link: ['#compare-eas', 'Compare specifications'],
  },
  pricing: {
    title: 'Before you choose a license',
    intro: 'A little preparation makes the first demo session easier.',
    items: [
      ['Which version should I request?', 'Check the platform name in your desktop terminal. An MT4 file and an MT5 file use different formats. Include the platform, broker and exact chart symbol with your request.'],
      ['What does the broker offer cover?', 'The offer discounts an eligible Expert Advisor by 50%. Ask for written eligibility and the final price before registering. Compare trading costs and any account requirements separately.'],
      ['Do I need hosting?', 'Your terminal needs a connection while the strategy is running. If your computer sleeps during a trading session, ask about VPS options and any separate monthly cost.'],
    ],
    link: ['#relationship-manager', 'Discuss a license'],
  },
  results: {
    title: 'Two winning trades can still add up to a loss.',
    intro: 'Imagine three trades. Two earn $40 each and one loses $100. The win rate is 67%, yet the account is down $20 before costs.',
    items: [
      ['Check the average loss', 'Multiply the win rate by the average gain, then subtract the loss rate times the average loss. Spread, commission and financing can reduce the result further.'],
      ['Follow the equity curve', 'Compare the deepest fall with the time it took to recover. Two strategies can finish at the same balance while exposing you to very different drawdowns.'],
      ['Inspect the individual trades', 'A return concentrated in a single trade is sensitive to execution. Look for clusters of losses, unusually large positions and periods with few trades.'],
    ],
    link: ['#trading-history', 'Browse the sample ledger'],
  },
  testimonials: {
    title: 'How to share a useful review',
    intro: 'A specific moment is often more useful to another trader than a star rating.',
    items: [
      ['Describe a trade that surprised you', 'Mention the instrument, timeframe and what the advisor did. A skipped entry during a spread spike can be just as informative as a completed order.'],
      ['Explain the test conditions', 'Say whether the account was live or demo, how long you ran the advisor and which settings you changed. Leave out account numbers and login details.'],
      ['Give a balanced assessment', 'Tell us what you would keep and what was difficult to configure. Include the steps you took to resolve any problem so the next user knows where to look.'],
    ],
    link: ['#faq', 'Read setup questions'],
  },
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
    title: 'What should I include?',
    intro: 'A precise description helps the team reproduce what you see in MetaTrader.',
    items: [
      ['Installation help', 'Include the terminal version, operating system, instrument and the exact message shown in the Experts tab.'],
      ['Questions about an order', 'Share the server time, symbol and relevant risk settings. Remove personal and account details from any screenshots.'],
      ['Custom strategy requests', 'Describe one example that should open a trade and one that should be skipped. Include how you would size and exit the position.'],
    ],
    link: ['#how', 'See the development process'],
  },
  backtesting: {
    title: 'Can the result be reproduced?',
    intro: 'A strategy test depends on more than its starting balance.',
    items: [
      ['Match the trading conditions', 'Check the historical data source, broker time zone, spread assumptions, commission and contract size. Save the exact advisor version and input settings.'],
      ['Reserve a separate test period', 'Evaluate the same settings on dates that were excluded during development. Look for changing behavior across fast and quiet markets.'],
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
