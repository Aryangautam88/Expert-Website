// Each page has a short, independently usable set of examples and exercises.
const contrast = (title, first, second) => ({ kind: 'compare', title, first, second });
const sequence = (title, ...steps) => ({ kind: 'sequence', title, steps });
const quiz = (title, answers, correct, reason) => ({ kind: 'quiz', title, answers, correct, reason });
const checks = (title, ...steps) => ({ kind: 'checks', title, steps });
const ticket = (title, caption, ...rows) => ({ kind: 'ticket', title, caption, rows });
const terms = (title, ...entries) => ({ kind: 'terms', title, entries });
const note = (title, quote, detail) => ({ kind: 'note', title, quote, detail });
const equation = (title, calculation, explanation) => ({ kind: 'equation', title, calculation, explanation });

export const chapters = {
  pricing: [
    ticket('What is included in a quote?', 'Use these lines to check a proposal before you approve it.', ['Advisor', 'Name and platform'], ['License', 'Account and renewal date'], ['Hosting', 'Provider and billing cycle'], ['Support', 'Setup and updates']),
    contrast('Who keeps the terminal online?', ['Your computer', 'You control updates and restarts. Check whether sleep settings interrupt a session or prevent the EA from managing a trade.'], ['A hosted desktop', 'Budget for the server separately. Ask who restores the workspace after a reboot and whether backups are included.']),
    terms('Read the small print', ['Activation', 'Confirm whether billing starts on the payment date or when the license is first attached.'], ['Account changes', 'Ask how to move an activation when switching brokers or replacing a demo account.'], ['Renewal', 'Check the renewal date, cancellation process and what happens to a running advisor at expiry.']),
  ],
  results: [
    equation('Why win rate needs context', '2 × $40 − $100 = −$20', 'Two wins and one loss can leave an account down. This example excludes costs.'),
    terms('Know the source', ['Backtest', 'A strategy replayed against historical data.'], ['Demo', 'Orders sent to a practice account during a market session.'], ['Live', 'Orders on a funded account. Verification requires evidence of the account type and reporting period.']),
    checks('Before you compare two EAs', 'Match the starting balance and test period.', 'Check the preset and risk per trade.', 'Compare the number of trades and the longest losing streak.'),
  ],
  testimonials: [
    terms('What can the desk check?', ['An unexpected entry', 'Share the symbol, timeframe and broker time of the candle that triggered the order.'], ['A skipped trade', 'Include the relevant line from the Experts tab and the spread shown at that moment.'], ['An installation issue', 'Give the terminal build and the exact wording of the error.']),
    sequence('Find the session record', ['Open','In MetaTrader, open the Terminal or Toolbox panel.'], ['Locate','Select Experts and find the timestamp closest to the event.'], ['Extract','Copy only the relevant message. Remove any identifying information.']),
    checks('Before sharing a screenshot', 'Crop out your name, balance and account number.', 'Hide notifications and unrelated positions.', 'Make sure the symbol and server time are still legible.'),
  ],
  'relationship-manager': [
    ticket('Put a timestamp on the issue', 'Example support reference. Replace these details with the ones shown in your terminal.', ['Platform', 'MT5 · demo'], ['Symbol', 'XAUUSD.m · M15'], ['Broker time', '09:15'], ['Observation', 'Entry skipped']),
    quiz('Which attachment helps with a setup problem?', ['A cropped error message', 'An account login screen'], 0, 'The exact message identifies the event. Crop out names, account numbers and any access details.'),
    checks('Keep the conversation together', 'Save the original email subject for follow-ups.', 'Record any setting you change after contacting the desk.', 'Include the outcome of your next demo run in the same thread.'),
  ],
  'ea-01': [
    sequence('When the morning range ends', ['Mark', 'Take the highest price inside the example window.'], ['Wait', 'Watch the first completed M15 candle outside that window.'], ['Validate', 'Check whether the close remained above the high after the intrabar move.']),
    equation('A trailing stop in price units', '2.50 × 1.2 = 3.00', 'If average true range is 2.50 and the example multiplier is 1.2, the trailing distance is 3.00 price units. The distance varies as volatility changes.'),
    quiz('The example spread limit is strictly below 2.5 pips. Does 2.5 pass?', ['Yes, it is at the limit', 'No, it must be lower'], 1, 'A strict comparison excludes an exact match. This boundary is worth testing when you review a preset.'),
  ],
  'ea-02': [
    ticket('Read the dollar side', 'Illustrative long positions. Read the currency on each side of the pair before combining exposures.', ['EURUSD', 'Buy EUR · sell USD'], ['GBPUSD', 'Buy GBP · sell USD'], ['USDJPY', 'Buy USD · sell JPY']),
    equation('Room in a shared budget', '1.0% − 0.6% = 0.4%', 'In this simplified example, a position using 0.6% leaves 0.4% for other positions inside the same risk budget.'),
    note('When one pair stays quiet', 'A missing signal can start with the symbol name.', 'If the broker lists EURUSD with a suffix, the advisor may be looking for a different symbol. A missing hourly series can also leave the trend filter waiting.'),
  ],
  'ea-03': [
    contrast('Which floor applies?', ['Fixed threshold', 'The reference level stays at the agreed amount through the example session.'], ['Trailing threshold', 'The reference moves with a qualifying new high. Confirm whether the account uses open equity or a closing balance to set it.']),
    ticket('A daily limit in practice', 'Illustrative account with a fixed daily floor. Open losses count in this example.', ['Starting equity', '$10,000'], ['Daily limit', '2.5% · $250'], ['Equity floor', '$9,750'], ['Current equity', '$9,730 · paused']),
    quiz('Does a new calendar day on your phone reset the limit?', ['Always', 'Only if the reset clocks match'], 1, 'Check the account’s reset time, the broker clock and any cooldown still active in the preset.'),
  ],
  how: [
    note('The missing line in a strategy brief', '“Cancel the setup if the signal is more than two bars old.”', 'A time limit tells the advisor what to do when an interruption delays an entry.'),
    ticket('One acceptance test', 'Agree on the expected decision before running a replay.', ['Case', 'Repeated signal'], ['Existing position', 'Same symbol · same EA'], ['Rule', 'One position at a time'], ['Expected result', 'No second order']),
    checks('What belongs in a handover', 'Save the exact compiled build and its matching preset.', 'Keep a copy of the test inputs and expected decisions.', 'Record how to pause the advisor and check any remaining positions.'),
  ],
  backtesting: [
    sequence('Keep a period in reserve', ['Develop', 'Choose rules using the first portion of history.'], ['Freeze', 'Save the version before looking at the remaining dates.'], ['Replay', 'Run the unchanged settings on those untouched dates.']),
    equation('The cost of frequent entries', '80 × $2.50 = $200', 'An extra $2.50 of round-trip cost on each of 80 trades would reduce the example net result by $200.'),
    quiz('A report includes commission. Should you subtract it again?', ['Yes', 'No'], 1, 'Check the definition of net profit first. Charging an expense twice distorts the comparison.'),
  ],
  'verified-records': [
    ticket('Separate deposits from gains', 'A cash transfer changes the closing balance. This example isolates the dollar change due to trading.', ['Opening balance', '$5,000'], ['Deposit', '+$500'], ['Closing balance', '$5,440'], ['Trading change', '−$60']),
    contrast('A blank cell or a flat month?', ['Missing period', 'No complete figure is available. Leave the month out of an average until the data is supplied.'], ['Zero return', 'A reported 0% belongs in the series. It describes an observed month.']),
    equation('Two months in sequence', '1.10 × 0.90 = 0.99', 'A 10% gain followed by a 10% decline leaves 99% of the original balance before other cash flows.'),
  ],
  accuracy: [
    equation('Expected value in a simple example', '0.6 × $50 − 0.4 × $90 = −$6', 'With these average wins and losses, a 60% win rate implies a loss of $6 per trade before costs.'),
    quiz('Which sample contains more information about a 60% win rate?', ['6 wins from 10', '120 wins from 200'], 1, 'The second contains more observations. Check how many independent sessions and market conditions those trades cover.'),
    terms('Define a closed trade', ['Partial exits', 'One position can generate several closing deals. State whether you count deals or complete positions.'], ['Break-even', 'A zero result can be counted separately or included in the denominator.'], ['Costs', 'A small gross gain can become a net loss after fees. Use one convention throughout.']),
  ],
  'trading-history': [
    sequence('Match the ticket to the journal', ['Locate', 'Start with the deal identifier and broker time.'], ['Trace', 'Find the entry request and the broker response.'], ['Reconcile', 'Match every closing deal to the original position.']),
    contrast('Requested price and fill price', ['Requested', 'The price recorded at the time the instruction was sent.'], ['Filled', 'The price recorded when the broker executed it. The difference can go in either direction.']),
    note('Keep the reason for the exit', '“Closed by session rule at 16:00 broker time.”', 'A short reason helps distinguish a scheduled exit from a stop, target or manual action when reviewing the log.'),
  ],
  'risk-management': [
    quiz('A news pause starts while a trade is open. What does the entry filter do?', ['Closes every trade', 'Blocks new entries'], 1, 'An entry restriction governs new orders. The open position follows its own exit and stop settings.'),
    contrast('Which limit was reached?', ['Trade limit', 'A stop belongs to an individual position. Its trigger depends on the price of that instrument.'], ['Account limit', 'A daily loss rule can depend on several positions, including unrealized losses across symbols.']),
    checks('Run a controlled demo test', 'Record the account state before the test.', 'Change a single guard and replay the same setup.', 'Restore the original inputs and check the journal for the reason code.'),
  ],
  calculator: [
    terms('Check the contract first', ['Tick size', 'The smallest price increment used in the contract specification.'], ['Tick value', 'The cash value of one tick for a stated volume and currency.'], ['Volume step', 'The increment a broker accepts between two order sizes.']),
    ticket('When rounding matters', 'Example volume increments. Rounding up changes the intended exposure.', ['Calculated volume', '0.127 lots'], ['Volume step', '0.01 lots'], ['Rounded down', '0.12 lots'], ['Rounded up', '0.13 lots']),
    quiz('A calculated volume is below the broker minimum. Does the minimum preserve the estimate?', ['Yes', 'No'], 1, 'The smallest accepted order is larger than the calculated volume. Recheck the cash exposure before relying on the estimate.'),
  ],
  'return-calculator': [
    contrast('Two paths to the same balance', ['A smooth model', 'A constant monthly rate is useful for checking the arithmetic of a scenario. It hides the sequence of wins and losses.'], ['An uneven path', 'Withdrawals taken after a decline leave less capital available for a later recovery. The order of returns can change the outcome.']),
    checks('Make a second scenario', 'Keep the starting amount and time horizon unchanged.', 'Try a lower monthly rate and record the ending amount.', 'Compare the difference with any recurring costs excluded from the model.'),
    note('Label each assumption', '“This model uses a fixed rate, with no deposits after month one.”', 'A clear label makes it easier to tell whether a later change came from the rate, the time horizon or a cash flow.'),
  ],
  timeframes: [
    ticket('One hour, three chart views', 'For one uninterrupted hour of quotes, using aligned intervals.', ['Five minutes', '12 bars'], ['Fifteen minutes', '4 bars'], ['One hour', '1 bar']),
    sequence('Follow an hourly filter', ['09:00', 'The new hourly candle begins.'], ['09:45', 'Three M15 bars have closed inside it.'], ['10:00', 'The final M15 bar and the hour finish together.']),
    quiz('Your local clock moved forward. Has your broker moved too?', ['Check the server clock', 'Assume the same shift'], 0, 'The two clocks may change on different dates. Compare a recent terminal timestamp with UTC before reviewing session inputs.'),
  ],
  vps: [
    contrast('A connection problem or a busy terminal?', ['Slow network', 'Compare the broker connection time from the server and a second location during the same minutes.'], ['Busy desktop', 'If the connection is steady but the terminal freezes, watch CPU and memory while the same charts are open.']),
    checks('Before a planned restart', 'Save the profile and active preset outside the terminal folder.', 'Record open positions and pending orders on the demo account.', 'Check the Experts tab after login and confirm only one copy resumed.'),
    ticket('Keep a recovery record', 'Example maintenance log. Store passwords and access codes separately.', ['Workspace', 'MT5 · demo'], ['Last backup', 'Friday · 18:00 UTC'], ['Profile', 'London test'], ['After restart', 'Quotes updating']),
  ],
  tutorials: [
    quiz('You have two installations. Which Experts folder should receive the file?', ['The first folder found', 'The one opened by the target terminal'], 1, 'The terminal’s own data folder identifies the correct workspace even when several installations share a computer.'),
    note('Make each preset recognizable', 'Gold_M15_demo_v03.set', 'A short filename can preserve the instrument, timeframe, account type and revision. Keep the matching EA build with it.'),
    terms('Where to look in the terminal', ['Navigator', 'Find installed advisors and indicators.'], ['Market Watch', 'Check the exact symbol spelling and contract details.'], ['Journal', 'Review terminal events such as logins and connection changes.']),
  ],
  faq: [
    terms('A quick MetaTrader glossary', ['EA', 'An Expert Advisor is a program that applies trading rules inside the terminal.'], ['Preset', 'A saved set of input values for an advisor.'], ['Magic number', 'An identifier an EA can assign to distinguish its orders from others on the account.']),
    sequence('An advisor is missing', ['File', 'Confirm that the extension matches the terminal.'], ['Folder', 'Check the active data folder for this installation.'], ['Refresh', 'Refresh Navigator and read any initialization message.']),
    ticket('Send a question we can reproduce', 'Example of the details that make a support question easier to investigate.', ['Build', 'MT4 · demo'], ['Advisor', 'Jade Dragon'], ['Timeframe', 'M15'], ['Question', 'Which pair blocked entry?']),
  ],
  terms: [
    ticket('Read a license description', 'Example fields for a written agreement. The actual terms come from your quotation.', ['Product', 'EA name and version'], ['Permitted use', 'Accounts and terminals'], ['Effective period', 'Start and end dates']),
    quiz('Where should a special arrangement be recorded?', ['In the written order', 'Only in a demo setting'], 0, 'Ask the desk to include the agreed arrangement in your quotation so both parties can refer to the same wording.'),
    contrast('Two different deliverables', ['Compiled file', 'The file the terminal runs. Check which platform and version the order covers.'], ['Source file', 'The editable program. Ask whether delivery and modification rights are part of the agreed scope.']),
  ],
  disclosure: [
    note('Read a stop as an instruction', '“The trigger price and the execution price can differ.”', 'A gap between available quotes can leave an order filled at a different level from its trigger.'),
    contrast('Two kinds of interruption', ['Price feed', 'An advisor may receive no new ticks during a connection loss. Check the last quote time.'], ['Terminal', 'A closed terminal cannot evaluate local logic. Check which instructions the broker already holds.']),
    checks('Questions for a demo review', 'Can you identify every open position and pending order?', 'Do you know which conditions pause only new entries?', 'Can you find the broker’s procedure for an interrupted connection?'),
  ],
  login: [
    terms('Which sign-in are you looking for?', ['Client area', 'A place for license and support information when access is enabled. This form is a preview.'], ['Trading terminal', 'Your broker manages the account and server used by MetaTrader.'], ['Remote desktop', 'Your hosting provider supplies access to a separate Windows workspace.']),
    note('Keep access details private', '“I need help finding my activation email.”', 'You can describe the problem without including a password, trading login or one-time code.'),
    checks('Prepare an access request', 'Identify the product on the order.', 'Note the email address used for the request.', 'Include the exact message you encountered, with personal details removed.'),
  ],
  register: [
    sequence('Map out a demo workspace', ['Platform', 'Identify your desktop terminal version.'], ['Market', 'Find the contract in Market Watch.'], ['Strategy', 'Choose one rule to observe in a practice session.']),
    quiz('Does this preview open a broker account?', ['Yes', 'No'], 1, 'This form demonstrates the profile layout. It creates no trading account and sends no verification email.'),
    ticket('A sample trader profile', 'Use fictional details when exploring the preview.', ['Display name', 'Demo trader'], ['Platform', 'MT5'], ['First instrument', 'EURUSD']),
  ],
};
