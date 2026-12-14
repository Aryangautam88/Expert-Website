import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Feather } from 'lucide-react';

const chapters = [
  ['The first draft', 'Buy when gold breaks the morning high.', 'It fits on one line.', 'Imagine writing that sentence in the margin of a chart. A few minutes later, gold ticks above the line and slips straight back. One trader is already in. Another is still waiting. Both read the same sentence.'],
  ['The edit', 'Wait for a candle to close above the line.', 'One word changes the trade.', 'At Shenron, this is where the conversation gets interesting. Together we mark the candle that should count and the one that almost did. In our example, the word “close” keeps the advisor out of the first trade.'],
  ['The exception', 'Skip the entry if the spread is too wide.', 'The next candle closes higher.', 'This time the price qualifies, but the gap between the buy and sell prices has widened. We ask what cost would make you walk away. Now the advisor has a second decision to make, even when the chart looks right.'],
  ['The replay', 'Could I explain this decision tomorrow?', 'Back to the chart.', 'We bring the rule to a demo terminal and read the journal alongside the chart. If an order is missing, we want to be able to point to the exact candle, the spread and the condition that stopped it. That’s the standard we build our Dragons around.'],
];

function Chapter({ number, chapter }) {
  const [visible, setVisible] = useState(() => !window.IntersectionObserver);
  const element = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { rootMargin: '0px 0px -10%' });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  const [label, note, title, story] = chapter;
  return <article className={visible ? 'chapter written' : 'chapter'}>
    <div className="margin-note" ref={element}>
      <span className="eyebrow">0{number} &nbsp; / &nbsp; {label}</span>
      <blockquote>
        {note.split(' ').map((word, i) =>
          <Fragment key={i}><span style={{ '--word': i }}>{word}</span>{' '}</Fragment>
        )}
      </blockquote>
      <svg viewBox="0 0 340 20" aria-hidden="true">
        <path className="ink-stroke" pathLength="1" d="M3 15Q104 1 334 6Q130 6 75 18" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
    <div className="chapter-copy">
      <h3>{title}</h3>
      <p>{story}</p>
    </div>
  </article>;
}

export function Story() {
  return <>
    <section className="wrap manuscript">
      <div className="manuscript-heading"><Feather size={22} /> Shenron Global &nbsp; / &nbsp; Field notes</div>
      {chapters.map((chapter, i) => <Chapter key={chapter[0]} number={i+1} chapter={chapter} />)}
    </section>
    <section className="sec wrap story-end">
      <span className="eyebrow">The next page</span>
      <h2>What would <span className="grad">you write?</span></h2>
      <p className="lede">Show us a setup you look for and the reason you’d let it pass. We’ll help you decide whether one of our three Dragons fits or a custom rule makes more sense.</p>
      <a className="btn btn-gold" href="#contact">Share your idea <ArrowUpRight size={18} /></a>
      <a className="tlink" href="#bots">Meet the Dragons <ArrowUpRight size={18} /></a>
    </section>
  </>;
}
