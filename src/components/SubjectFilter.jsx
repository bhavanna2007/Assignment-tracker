/**
 * SubjectFilter.jsx
 * Renders a row of pill buttons — one per unique subject plus "All".
 * Calls `onChange(subject)` when a pill is clicked.
 */
export default function SubjectFilter({ subjects, active, onChange }) {
  return (
    <div className="subject-filter" role="group" aria-label="Filter by subject">
      {subjects.map((subject) => (
        <button
          key={subject}
          className={`pill ${active === subject ? "pill--active" : ""}`}
          onClick={() => onChange(subject)}
        >
          {subject}
        </button>
      ))}
    </div>
  );
}
