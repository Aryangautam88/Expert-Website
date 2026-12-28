import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function InstallGuide({stepsRef}) {
  const [version,setVersion] = useState(5);
  const mt5 = version === 5;
  const toggle = mt5 ? 'Algo Trading' : 'AutoTrading';
  const docs = mt5 ? 'https://www.metatrader5.com/en/terminal/help/algotrading/trade_robots_indicators' :
    'https://www.metatrader4.com/en/trading-platform/help/autotrading/experts/experts_launch';
  const steps = [
    ['Choose a compatible EA', mt5 ? 'Gold Surge, Jade Flow and Onyx Guard are planned for MT5. Check that your broker offers the symbols the EA needs.' :
      'Gold Surge and Jade Flow are planned for MT4. Onyx Guard requires MT5. Check the symbol names with your broker.'],
    ['Download the right file', 'Once your licensed build is released, use the download link in your delivery instructions. Extract the ZIP if needed. Look for the .ex'+version+' file and any matching .set preset. Changing the file extension won’t convert an EA between platforms.'],
    ['Install in the desktop terminal', 'Open MetaTrader '+version+' on your computer. Choose File → Open Data Folder, then MQL'+version+' → Experts. Copy the .ex'+version+' file there. Restart MetaTrader and look under Navigator → Expert Advisors.'],
    ['Test on historical prices', 'Sign in to a demo account. In View → Strategy Tester, select your EA, symbol, timeframe and date range. Set the inputs, run the test and review drawdown and individual orders. Historical results cannot predict your returns.'],
    ['Attach it to a demo chart', 'Open the chart specified in the guide. For example, Gold Surge uses XAUUSD on M15. Drag the EA from Navigator onto the chart. In Inputs, use Load for its .set preset, then check position size, loss limits and trading hours.'],
    ['Enable and monitor automation', 'Confirm the account is still a demo. In Common, enable “'+(mt5?'Allow Algo Trading':'Allow live trading')+'” and click OK. Turn on '+toggle+' in the toolbar. Keep the terminal connected. In '+(mt5?'Toolbox':'Terminal')+' → Experts and Journal, check for initialization messages or errors. The EA waits for a valid signal.'],
    ['Know how to stop', 'Switch off '+toggle+' to block automated trade requests across the terminal. Inspect open positions and pending orders separately. They can remain active and the EA cannot adjust stops while trading is disabled.'],
  ];
  return <section className="sg-section install-guide">
    <div className="sg-width">
      <div>
        <span className="imprint">Desktop installation</span>
        <h2>Set up your <em>first EA.</em></h2>
        <p>Choose your MetaTrader version. Shenron EAs are in development. These instructions apply once you receive the files.</p>
        <div className="sg-switch" role="group" aria-label="MetaTrader version">
          {[4,5].map(v=><button key={v} aria-pressed={v===version} onClick={()=>setVersion(v)}>MetaTrader {v}</button>)}
        </div>
        <div className="guide-path" aria-live="polite">
          <strong>MT{version} · .ex{version}</strong>
          <p>File → Open Data Folder → MQL{version} → Experts</p>
          <a className="tlink" href={docs} target="_blank" rel="noopener noreferrer">Official MT{version} instructions <ArrowUpRight size={16}/></a>
        </div>
        <a className="tlink" href="#compare-eas">Compare EA requirements <ArrowUpRight size={16}/></a>
      </div>
      <div className="vsteps" ref={stepsRef}>
        <div className="vrail"><i/></div>
        {steps.map(([title,copy],i)=><div className="step" key={title}>
          <div className="n">0{i+1}</div><h3>{title}</h3><p>{copy}</p>
        </div>)}
      </div>
    </div>
  </section>;
}
