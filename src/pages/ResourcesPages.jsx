import { Explore } from './Covers';
import { useState } from 'react';
import { ArrowUpRight, ChartCandlestick, FolderOpen, Server, SlidersHorizontal } from 'lucide-react';

const lessons = [
  {
    icon: FolderOpen, name: 'Install the EA', title: 'Find the right Experts folder',
    steps: [
      'Open the MetaTrader desktop terminal you use for your demo account. Choose File → Open Data Folder. This matters if you have several terminals installed.',
      'For MT4, copy the .ex4 file to MQL4 / Experts. For MT5, copy the .ex5 file to MQL5 / Experts.',
      'Refresh Expert Advisors in the Navigator. Match the symbol in Market Watch to your broker’s chart name, including any suffix, before attaching the advisor.',
    ],
    link: ['#compare-eas', 'Check compatibility'],
  },
  {
    icon: SlidersHorizontal, name: 'Load a preset', title: 'Check the inputs on demo',
    steps: [
      'Open the chart for the instrument and timeframe in the EA specification. Keep automated trading off while you review the settings.',
      'Attach the advisor, open Inputs and choose Load. Select the .set file supplied for that advisor and version.',
      'Check the risk per trade, daily limit and trading window against your intended configuration. Save a copy with the advisor version and date so you can reproduce the test.',
    ],
    link: ['#risk-management', 'Preview risk controls'],
  },
  {
    icon: ChartCandlestick, name: 'Read the log', title: 'Investigate a skipped trade',
    steps: [
      'Record the symbol, timeframe and broker time of the candle you expected to trigger an entry. Check whether the rule uses a price touch or a closed candle.',
      'Find that time in the Experts tab. Check for messages about the trading window, spread limit, account exposure or trading permissions.',
      'If there is no EA message, check the Journal for connection or initialization errors. Remove account identifiers before sharing an excerpt with support.',
    ],
    link: ['#contact', 'Ask about an order'],
  },
  {
    icon: Server, name: 'Move to a VPS', title: 'Transfer a demo workspace',
    steps: [
      'Connect to the Windows VPS and install the matching terminal, advisor and preset. Confirm the demo account and broker server before enabling automation.',
      'Stop the local copy before starting the remote one. Check that only the intended chart has an active instance of the strategy.',
      'Disconnect from Remote Desktop and reconnect. Check the time of the latest quote and review the Journal for connection gaps. Repeat the check after a planned restart.',
    ],
    link: ['#vps', 'View hosting options'],
  },
];

export function TutorialsPage() {
  const [selected, setSelected] = useState(0);
  const lesson = lessons[selected];
  return <div className="page" data-page="tutorials">
    <section className="cover manuals">
      <div className="wrap">
        <div>
          <span className="imprint">Learning library　/　MT4 &amp; MT5</span>
          <h1>MetaTrader<br/> <em>field guides.</em></h1>
          <p>Choose a guide to open the instructions, from installing your first Expert Advisor to moving it to a hosted desktop.</p>
        </div>
        <div className="manual-set">
          {lessons.map(({name,icon:Icon},i)=><Explore key={name} className="manual" onSelect={()=>setSelected(i)}>
            <span>0{i+1}</span><b>{name}</b><Icon size={26}/>
          </Explore>)}
        </div>
      </div>
    </section>
    <section className="sec wrap lessons">
      <div>
        <span className="eyebrow">Tutorials · MT4 &amp; MT5</span>
        <h2>Setup tutorials</h2>
        <div role="group" aria-label="Select tutorial">
          {lessons.map(({ name, icon: Icon }, i) => <button key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <Icon size={19} />{name}
          </button>)}
        </div>
      </div>
      <article className="sh-panel" aria-live="polite">
        <span className="eyebrow">Lesson 0{selected + 1} / 04</span>
        <h2>{lesson.title}</h2>
        <ol>{lesson.steps.map((step, i) => <li key={step}><b>0{i + 1}</b>{step}</li>)}</ol>
        <a href={lesson.link[0]} className="tlink">{lesson.link[1]} <ArrowUpRight size={17} /></a>
      </article>
    </section>
  </div>;
}
