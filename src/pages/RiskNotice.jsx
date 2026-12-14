import { useEffect, useRef } from 'react';
import { ArrowUpRight, ShieldAlert, X } from 'lucide-react';

export default function RiskNotice() {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  const dismiss = () => dialog.current.close();
  return (
    <dialog ref={dialog} className="risk-notice" aria-labelledby="notice-title" data-lenis-prevent="">
      <button className="notice-close" aria-label="Close risk notice" onClick={dismiss}><X /></button>
      <div className="notice-mark"><ShieldAlert size={36} /></div>
      <span className="eyebrow">Risk &amp; security notice</span>
      <h2 id="notice-title">Protect your <span className="grad">account.</span></h2>
      <p>Automated trading can lose money. A backtest or calculator shows a scenario. Your actual results can differ, and you could lose your entire deposit.</p>
      <p>Look out for impersonators promising guaranteed profits or asking for deposits, passwords or one-time codes. Check unexpected requests with Shenron before you pay.</p>
      <a href="#disclosure" onClick={dismiss}>Read the risk disclosure <ArrowUpRight size={18} /></a>
      <a href="#relationship-manager" onClick={dismiss}>Contact Shenron <ArrowUpRight size={18} /></a>
      <button className="btn btn-gold" onClick={dismiss}>I understand</button>
    </dialog>
  );
}
