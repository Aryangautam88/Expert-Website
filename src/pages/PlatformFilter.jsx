export function PlatformFilter({ platform, onChange }) {
  return <div className="compare-platform" role="group" aria-label="Filter by MetaTrader platform">
    {['All', 'MT4', 'MT5'].map(option =>
      <button type="button" key={option} aria-pressed={option === platform} onClick={()=>onChange(option)}>
        {option === 'All' ? 'All platforms' : option}
      </button>
    )}
  </div>;
}
