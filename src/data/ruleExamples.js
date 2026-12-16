export const ruleExamples = {
  'ea-01': {
    label: 'Current spread in pips',
    context: 'Gold has just closed above the morning range. In this example, Gold Dragon only considers an entry when the quoted spread is below 2.5 pips.',
    limit: 2.5, unit: ' pips', initial: 1.8,
    skip: 'The spread is too wide. Wait for a new quote before checking the signal again.',
    pass: 'The spread is inside the limit. The advisor can now check the trading session and the size of the position.',
  },
  'ea-02': {
    label: 'Existing dollar exposure',
    context: 'Jade Dragon sees a GBPUSD pullback while EURUSD is already open. Here, the new trade needs 0.4% of risk and the combined budget is 1%.',
    limit: 0.7, unit: '%', initial: 0.8,
    skip: 'The two positions would exceed the shared dollar budget. The new entry is skipped.',
    pass: 'There is room in the shared budget. The advisor can check the hourly trend before entering.',
  },
  'ea-03': {
    label: 'Loss so far today',
    context: 'A breakout appears near the London open. This Shadow Dragon example pauses new orders once the account reaches a 2.5% daily loss.',
    limit: 2.5, unit: '%', initial: 2.7,
    skip: 'The daily limit has been reached. The breakout is skipped until the next session.',
    pass: 'The daily pause is inactive. The advisor still needs to check how much risk the next order would add.',
  },
};
