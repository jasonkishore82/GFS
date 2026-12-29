import { onArrows } from '../lib/arrows.js';

// The one tab bar of the site: plain words, the chosen one underlined in gold.
// tabs: [[id, label, count?], ...]
export default function Tabs({ label, tabs, value, onChange }) {
  return (
    <div
      className="tabs"
      role="tablist"
      aria-label={label}
      onKeyDown={(e) => onArrows(e, tabs.length, tabs.findIndex(([id]) => id === value), (n) => onChange(tabs[n][0]))}
    >
      {tabs.map(([id, text, count]) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={value === id}
          tabIndex={value === id ? 0 : -1}
          className="tabs__tab"
          onClick={() => onChange(id)}
        >
          {text}
          {count !== undefined && <span className="tabs__count">{count}</span>}
        </button>
      ))}
    </div>
  );
}
