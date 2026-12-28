export const ruleExamples = {
  'ea-01': {
    label: 'Current spread in pips',
    context: 'Gold has just closed above the morning range. In this example, Gold Surge only considers an entry when the quoted spread is below 2.5 pips.',
    limit: 2.5, unit: ' pips', initial: 1.8,
    skip: 'The spread is too wide. Wait for a new quote before checking the signal again.',
    pass: 'The spread is inside the limit. The advisor can now check the trading session and the size of the position.',
  },
  'ea-02': {
    label: 'Daily risk already used',
    context: 'Jade Flow sees a GBPUSD pullback while EURUSD is already open. Here, each entry needs the full 2% shared budget. Any risk already used blocks a new entry.',
    limit: 0.1, unit: '%', initial: 0.8,
    skip: 'The two positions would exceed the shared dollar budget. The new entry is skipped.',
    pass: 'There is room in the shared budget. The advisor can check the hourly trend before entering.',
  },
  'ea-03': {
    label: 'Loss so far today',
    context: 'A breakout appears near the London open. This Onyx Guard example pauses new orders once the account reaches a 2% daily loss.',
    limit: 2, unit: '%', initial: 2.7,
    skip: 'The daily limit has been reached. The breakout is skipped until the next session.',
    pass: 'The daily pause is inactive. The advisor still needs to check how much risk the next order would add.',
  },
};
