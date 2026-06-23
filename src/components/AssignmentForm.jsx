/**
 * AssignmentForm.jsx
 * Controlled form to add a new assignment.
 * Validates all fields before calling `onAdd` prop.
 */
import { useState } from "react";

const EMPTY = { title: "", subject: "", dueDate: "" };

export default function AssignmentForm({ onAdd }) {
  const [form,   setForm]   = useState(EMPTY);
  const [errors, setErrors] = useState({});

  /** Update a single field in the form state */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error as soon as user starts typing
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  /** Validate and submit */
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};

    if (!form.title.trim())   newErrors.title   = "Assignment title is required.";
    if (!form.subject.trim()) newErrors.subject  = "Subject is required.";
    if (!form.dueDate)        newErrors.dueDate  = "Due date is required.";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    onAdd(form);        // Lift data up to App
    setForm(EMPTY);     // Reset form
    setErrors({});
  }

  return (
    <form className="assignment-form" onSubmit={handleSubmit} noValidate>
      {/* Title */}
      <div className={`field ${errors.title ? "field--error" : ""}`}>
        <label className="field__label" htmlFor="title">
          Assignment Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          className="field__input"
          placeholder="e.g. Data Structures Lab Report"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title && <p className="field__error">{errors.title}</p>}
      </div>

      {/* Subject */}
      <div className={`field ${errors.subject ? "field--error" : ""}`}>
        <label className="field__label" htmlFor="subject">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          className="field__input"
          placeholder="e.g. Computer Science"
          value={form.subject}
          onChange={handleChange}
        />
        {errors.subject && <p className="field__error">{errors.subject}</p>}
      </div>

      {/* Due Date */}
      <div className={`field ${errors.dueDate ? "field--error" : ""}`}>
        <label className="field__label" htmlFor="dueDate">
          Due Date
        </label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          className="field__input"
          value={form.dueDate}
          onChange={handleChange}
        />
        {errors.dueDate && <p className="field__error">{errors.dueDate}</p>}
      </div>

      <button type="submit" className="btn btn--primary">
        + Add Assignment
      </button>
    </form>
  );
}
