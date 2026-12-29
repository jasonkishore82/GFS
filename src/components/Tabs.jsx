// The one tab bar of the site: plain words, the chosen one underlined in gold.
// tabs: [[id, label, count?], ...]
export default function Tabs({ label, tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map(([id, text, count]) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={value === id}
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
