/**
 * AssignmentList.jsx
 * Renders the list of assignments as cards.
 * Supports inline editing, status change, and deletion.
 */
import { useState } from "react";

const STATUS_OPTIONS = ["Submitted", "Pending", "Late"];

/** Returns the CSS modifier class for a given status */
function statusMod(status) {
  return status === "Submitted"
    ? "submitted"
    : status === "Late"
    ? "late"
    : "pending";
}

/** Format ISO date string for readable display */
function formatDate(isoDate) {
  if (!isoDate) return "—";
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

export default function AssignmentList({
  assignments,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  // Track which assignment id is currently being edited
  const [editingId, setEditingId] = useState(null);
  const [editForm,  setEditForm]  = useState({});

  /** Open the inline editor pre-filled with current values */
  function startEdit(assignment) {
    setEditingId(assignment.id);
    setEditForm({
      title:   assignment.title,
      subject: assignment.subject,
      dueDate: assignment.dueDate,
    });
  }

  /** Commit the edit */
  function commitEdit(id) {
    if (!editForm.title.trim() || !editForm.subject.trim() || !editForm.dueDate) return;
    onEdit(id, editForm);
    setEditingId(null);
  }

  /** Discard edits */
  function cancelEdit() {
    setEditingId(null);
  }

  // ── Empty state ────────────────────────────────────────────────────────────
  if (assignments.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon">📭</span>
        <p className="empty-state__text">No assignments found.</p>
        <p className="empty-state__hint">
          Add your first assignment using the form above, or try a different filter.
        </p>
      </div>
    );
  }

  // ── List ───────────────────────────────────────────────────────────────────
  return (
    <ul className="assignment-list" aria-label="Assignment list">
      {assignments.map((assignment) => {
        const isEditing = editingId === assignment.id;
        const mod       = statusMod(assignment.status);

        return (
          <li key={assignment.id} className={`assignment-card assignment-card--${mod}`}>
            {isEditing ? (
              /* ── Inline Edit Mode ── */
              <div className="assignment-card__edit">
                <input
                  className="field__input"
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, title: e.target.value }))
                  }
                  placeholder="Assignment title"
                />
                <input
                  className="field__input"
                  value={editForm.subject}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, subject: e.target.value }))
                  }
                  placeholder="Subject"
                />
                <input
                  type="date"
                  className="field__input"
                  value={editForm.dueDate}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, dueDate: e.target.value }))
                  }
                />
                <div className="edit-actions">
                  <button
                    className="btn btn--primary btn--sm"
                    onClick={() => commitEdit(assignment.id)}
                  >
                    Save
                  </button>
                  <button className="btn btn--outline btn--sm" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              /* ── View Mode ── */
              <div className="assignment-card__view">
                <div className="assignment-card__info">
                  <span className="assignment-card__title">{assignment.title}</span>
                  <span className="assignment-card__subject">{assignment.subject}</span>
                  <span className="assignment-card__date">
                    📅 Due: {formatDate(assignment.dueDate)}
                  </span>
                </div>

                <div className="assignment-card__controls">
                  {/* Status selector */}
                  <select
                    className={`status-select status-select--${mod}`}
                    value={assignment.status}
                    onChange={(e) => onStatusChange(assignment.id, e.target.value)}
                    aria-label={`Status for ${assignment.title}`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  {/* Action buttons */}
                  <button
                    className="btn-icon"
                    onClick={() => startEdit(assignment)}
                    title="Edit assignment"
                    aria-label={`Edit ${assignment.title}`}
                  >
                    ✏️
                  </button>
                  <button
                    className="btn-icon btn-icon--danger"
                    onClick={() => onDelete(assignment.id)}
                    title="Delete assignment"
                    aria-label={`Delete ${assignment.title}`}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
