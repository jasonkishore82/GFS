import TermList from './TermList.jsx';

export default function NumberCard({ number }) {
  return (
    <article className="card">
      <div className="card__art card__art--number tint-paper" aria-label={`${number.value}, Roman numeral ${number.roman}`}>
        <span className="numeral">{number.value}</span>
        <span className="roman">{number.roman}</span>
      </div>
      <div className="card__body">
        <TermList entry={number} />
      </div>
    </article>
  );
}
