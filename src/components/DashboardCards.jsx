/**
 * DashboardCards.jsx
 * Displays four summary stat cards: Total, Submitted, Pending, Late.
 * Receives `stats` object as a prop; updates automatically via parent state.
 */
export default function DashboardCards({ stats }) {
  const cards = [
    {
      label: "Total",
      value: stats.total,
      icon:  "📚",
      mod:   "total",
    },
    {
      label: "Submitted",
      value: stats.submitted,
      icon:  "✅",
      mod:   "submitted",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon:  "⏳",
      mod:   "pending",
    },
    {
      label: "Late",
      value: stats.late,
      icon:  "🚨",
      mod:   "late",
    },
  ];

  return (
    <section className="dashboard">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card stat-card--${card.mod}`}>
          <span className="stat-card__icon">{card.icon}</span>
          <div className="stat-card__body">
            <span className="stat-card__value">{card.value}</span>
            <span className="stat-card__label">{card.label}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
