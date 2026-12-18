import { LICENSE_PLANS, VPS_PLANS } from './siteData';

const single = LICENSE_PLANS[0].monthly;
const hosting = VPS_PLANS[0].monthly;
const contrast = (title, first, second) => ({ kind: 'compare', title, first, second });
const scenario = (title, caption, control, initial, max, unit, output, calculate) =>
  ({ kind:'scenario', title, caption, control, initial, max, unit, output, calculate });
const ticket = (title, caption, ...rows) => ({ kind: 'ticket', title, caption, rows });
const terms = (title, ...entries) => ({ kind: 'terms', title, entries });
const note = (title, quote, detail) => ({ kind: 'note', title, quote, detail });
const equation = (title, calculation, explanation) => ({ kind: 'equation', title, calculation, explanation });

export const chapters = {
  'relationship-manager': [
    ticket('Put a timestamp on the issue', 'Example support reference. Replace these details with the ones shown in your terminal.', ['Platform', 'MT5 · demo'], ['Symbol', 'XAUUSD.m · M15'], ['Broker time', '09:15'], ['Observation', 'Entry skipped']),
    note('What helps us trace an order?', '“My chart crossed the level at 09:15, but the EA stayed flat.”', 'With the chart’s server time and a redacted Experts log we can distinguish a spread filter from a missed signal. Leave account details out of screenshots.'),
  ],
  'ea-01': [
    ticket('A breakout that faded', 'An illustrative M15 candle crossed the morning high but closed back inside the range. The closing rule kept Gold out.', ['Morning high','2,640.00'],['Intrabar high','2,642.10'],['M15 close','2,639.80']),
    equation('A trailing stop in price units', '2.50 × 1.2 = 3.00', 'If average true range is 2.50 and the example multiplier is 1.2, the trailing distance is 3.00 price units. The distance varies as volatility changes.'),
  ],
  'ea-02': [
    ticket('Read the dollar side', 'Illustrative long positions. Read the currency on each side of the pair before combining exposures.', ['EURUSD', 'Buy EUR · sell USD'], ['GBPUSD', 'Buy GBP · sell USD'], ['USDJPY', 'Buy USD · sell JPY']),
    equation('Room in a shared budget', '1.0% − 0.6% = 0.4%', 'In this simplified example, a position using 0.6% leaves 0.4% for other positions inside the same risk budget.'),
    note('When one pair stays quiet', 'A missing signal can start with the symbol name.', 'If the broker lists EURUSD with a suffix, the advisor may be looking for a different symbol. A missing hourly series can also leave the trend filter waiting.'),
  ],
  'ea-03': [
    contrast('Which floor applies?', ['Fixed threshold', 'The reference level stays at the agreed amount through the example session.'], ['Trailing threshold', 'The reference moves with a qualifying new high. Confirm whether the account uses open equity or a closing balance to set it.']),
    ticket('A daily limit in practice', 'Illustrative account with a fixed daily floor. Open losses count in this example.', ['Starting equity', '$10,000'], ['Daily limit', '2.5% · $250'], ['Equity floor', '$9,750'], ['Current equity', '$9,730 · paused']),
  ],
  how: [
    note('The missing line in a strategy brief', '“Cancel the setup if the signal is more than two bars old.”', 'A time limit tells the advisor what to do when an interruption delays an entry.'),
    ticket('One acceptance test', 'Agree on the expected decision before running a replay.', ['Case', 'Repeated signal'], ['Existing position', 'Same symbol · same EA'], ['Rule', 'One position at a time'], ['Expected result', 'No second order']),
    contrast('What changes with a preset?', ['EA build', 'The program defines how the advisor detects a setup and places an order. A new signal rule usually needs a new build.'], ['Preset', 'A .set file stores inputs for that build. Two charts can use the same program with different trading hours or risk limits.']),
  ],
  backtesting: [
    contrast('Which price came first?', ['Stop first', 'A simulated long trade opens at 100. Price drops to the stop at 98 before climbing to 104. The trade is already closed at a loss.'], ['Target first', 'With the same high and low, price could reach the target at 104 before dropping to 98. A candle alone cannot show that sequence. The replay needs the individual ticks.']),
    scenario('How much do fills change a backtest?', 'Suppose each completed trade costs $2.50 more than the replay assumes. Change the trade count to see the cumulative difference.', 'Completed trades', 80, 200, '', 'Extra cost', count=>count*2.5),
  ],
  'verified-records': [
    ticket('Separate deposits from gains', 'A cash transfer changes the closing balance. This example isolates the dollar change due to trading.', ['Opening balance', '$5,000'], ['Deposit', '+$500'], ['Closing balance', '$5,440'], ['Trading change', '−$60']),
    contrast('A blank cell or a flat month?', ['Missing period', 'No complete figure is available. Leave the month out of an average until the data is supplied.'], ['Zero return', 'A reported 0% belongs in the series. It describes an observed month.']),
    equation('Two months in sequence', '1.10 × 0.90 = 0.99', 'A 10% gain followed by a 10% decline leaves 99% of the original balance before other cash flows.'),
  ],
  accuracy: [
    scenario('When does a win rate break even?', 'In this example a winner earns $50 and a loss costs $90. Move the win rate to see the average per trade before fees.', 'Winning trades', 60, 100, '%', 'Average per trade', rate=>rate/100*140-90),
    terms('Define a closed trade', ['Partial exits', 'One position can generate several closing deals. State whether you count deals or complete positions.'], ['Break-even', 'A zero result can be counted separately or included in the denominator.'], ['Costs', 'A small gross gain can become a net loss after fees. Use one convention throughout.']),
  ],
  'trading-history': [
    ticket('Why one position has two exits', 'An illustrative partial close. Both exit deals belong to the original 0.30-lot position.', ['09:15 · Entry','0.30 lots'],['09:40 · First exit','0.10 lots'],['10:05 · Final exit','0.20 lots']),
    contrast('Requested price and fill price', ['Requested', 'The price recorded at the time the instruction was sent.'], ['Filled', 'The price recorded when the broker executed it. The difference can go in either direction.']),
    note('Keep the reason for the exit', '“Closed by session rule at 16:00 broker time.”', 'A short reason helps distinguish a scheduled exit from a stop, target or manual action when reviewing the log.'),
  ],
  'risk-management': [
    contrast('Which limit was reached?', ['Trade limit', 'A stop belongs to an individual position. Its trigger depends on the price of that instrument.'], ['Account limit', 'A daily loss rule can depend on several positions, including unrealized losses across symbols.']),
    scenario('How much room is left today?', 'This example counts open losses toward a $300 daily limit. Closed trades have already lost $190. Move the open loss to see when the remaining budget runs out.', 'Open loss', 70, 110, '$', 'Room left', loss=>110-loss),
  ],
  calculator: [
    terms('Check the contract first', ['Tick size', 'The smallest price increment used in the contract specification.'], ['Tick value', 'The cash value of one tick for a stated volume and currency.'], ['Volume step', 'The increment a broker accepts between two order sizes.']),
    ticket('When rounding matters', 'Example volume increments. Rounding up changes the intended exposure.', ['Calculated volume', '0.127 lots'], ['Volume step', '0.01 lots'], ['Rounded down', '0.12 lots'], ['Rounded up', '0.13 lots']),
  ],
  'return-calculator': [
    contrast('Two paths to the same balance', ['A smooth model', 'A constant monthly rate is useful for checking the arithmetic of a scenario. It hides the sequence of wins and losses.'], ['An uneven path', 'Withdrawals taken after a decline leave less capital available for a later recovery. The order of returns can change the outcome.']),
    scenario('What remains after monthly costs?', 'This example subtracts a $'+single+' Single Advisor license and $'+hosting+' Starter Node from a hypothetical monthly result after trading costs, before taxes.', 'Trading result', 120, 400, '$', 'After software and VPS', result=>result-single-hosting),
    note('Label each assumption', '“This model uses a fixed rate, with no deposits after month one.”', 'A clear label makes it easier to tell whether a later change came from the rate, the time horizon or a cash flow.'),
  ],
  timeframes: [
    ticket('One hour, three chart views', 'For one uninterrupted hour of quotes, using aligned intervals.', ['Five minutes', '12 bars'], ['Fifteen minutes', '4 bars'], ['One hour', '1 bar']),
    note('Why an hourly filter can wait', 'At 09:45 the 09:00 hourly candle is still open.', 'Three 15-minute candles have closed. The last quarter of the hour can still change the hourly signal before 10:00.'),
  ],
  vps: [
    contrast('A connection problem or a busy terminal?', ['Slow network', 'Compare the broker connection time from the server and a second location during the same minutes.'], ['Busy desktop', 'If the connection is steady but the terminal freezes, watch CPU and memory while the same charts are open.']),
    contrast('What keeps running during a restart?', ['On the broker’s server', 'A stop already accepted by the broker can remain active during a VPS restart. Execution still depends on market conditions.'], ['Inside MetaTrader', 'An EA that recalculates a trailing stop needs the terminal to be running and connected to send its next update.']),
    ticket('A gap in the log', 'In this example the connection returns before the advisor starts. That gap helps explain a missed entry.', ['Terminal reconnected','08:57'],['Signal expired','09:00'],['EA initialized','09:02']),
  ],
  tutorials: [
    note('Make each preset recognizable', 'Gold_M15_demo_v03.set', 'A short filename can preserve the instrument, timeframe, account type and revision. Keep the matching EA build with it.'),
    terms('Where to look in the terminal', ['Navigator', 'Find installed advisors and indicators.'], ['Market Watch', 'Check the exact symbol spelling and contract details.'], ['Journal', 'Review terminal events such as logins and connection changes.']),
  ],
  faq: [
    terms('A quick MetaTrader glossary', ['EA', 'An Expert Advisor is a program that applies trading rules inside the terminal.'], ['Preset', 'A saved set of input values for an advisor.'], ['Magic number', 'An identifier an EA can assign to distinguish its orders from others on the account.']),
    contrast('Where did my EA go?', ['Missing from Navigator', 'A second MetaTrader installation can have its own data folder. Open the data folder from the terminal you use and look inside its Experts directory.'], ['Visible but inactive', 'An advisor can load successfully and still wait for a session or trading permission. Its Experts log can explain the last decision.']),
    ticket('Send a question we can reproduce', 'Example of the details that make a support question easier to investigate.', ['Build', 'MT4 · demo'], ['Advisor', 'Jade Dragon'], ['Timeframe', 'M15'], ['Question', 'Which pair blocked entry?']),
  ],
  terms: [
    ticket('Read a license description', 'Example fields for a written agreement. The actual terms come from your quotation.', ['Product', 'EA name and version'], ['Permitted use', 'Accounts and terminals'], ['Effective period', 'Start and end dates']),
    contrast('Two different deliverables', ['Compiled file', 'The file the terminal runs. Check which platform and version the order covers.'], ['Source file', 'The editable program. Ask whether delivery and modification rights are part of the agreed scope.']),
  ],
  disclosure: [
    note('Read a stop as an instruction', '“The trigger price and the execution price can differ.”', 'A gap between available quotes can leave an order filled at a different level from its trigger.'),
    contrast('Two kinds of interruption', ['Price feed', 'An advisor may receive no new ticks during a connection loss. Check the last quote time.'], ['Terminal', 'A closed terminal cannot evaluate local logic. Check which instructions the broker already holds.']),
    equation('The cost of recovering a loss', '$8,000 × 1.25 = $10,000', 'A fall from $10,000 to $8,000 is a 20% decline. Recovering the $2,000 from a smaller base takes a 25% gain, before costs.'),
  ],
  login: [
    note('Keep access details private', '“I need help finding my activation email.”', 'You can describe the problem without including a password, trading login or one-time code.'),
    contrast('Which login is this?', ['Shenron access', 'The email used for a license request helps the desk locate your order. Support can work from a redacted error message.'], ['Broker access', 'Your broker manages your trading account and its credentials. Never send a trading password to the Shenron desk.']),
  ],
  register: [
    note('What this preview creates', 'A sample profile for exploring the site.', 'No account is opened with a broker and no verification email is sent. Use example information here.'),
    ticket('A sample trader profile', 'Use fictional details when exploring the preview.', ['Display name', 'Demo trader'], ['Platform', 'MT5'], ['First instrument', 'EURUSD']),
  ],
};
