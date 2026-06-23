/**
 * App.jsx — Root component
 * Manages global state: assignments, dark mode, active subject filter
 */
import { useState, useEffect, useMemo } from "react";
import DashboardCards from "./components/DashboardCards";
import AssignmentForm from "./components/AssignmentForm";
import SubjectFilter from "./components/SubjectFilter";
import AssignmentList from "./components/AssignmentList";
import "./App.css";

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Read assignments from localStorage (returns [] on first visit) */
function loadAssignments() {
  try {
    const raw = localStorage.getItem("assignments");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** Persist assignments array to localStorage */
function saveAssignments(assignments) {
  localStorage.setItem("assignments", JSON.stringify(assignments));
}

/** Generate a simple unique id */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [assignments, setAssignments] = useState(loadAssignments);
  const [darkMode, setDarkMode]       = useState(
    () => localStorage.getItem("darkMode") === "true"
  );
  const [filterSubject, setFilterSubject] = useState("All");
  const [searchQuery, setSearchQuery]     = useState("");
  const [sortOrder, setSortOrder]         = useState("asc"); // asc | desc

  // ── Side-effects ───────────────────────────────────────────────────────────
  // Sync assignments → localStorage whenever they change
  useEffect(() => saveAssignments(assignments), [assignments]);

  // Sync dark-mode preference
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // ── Derived data ───────────────────────────────────────────────────────────
  /** All unique subjects present in the assignment list */
  const subjects = useMemo(
    () => ["All", ...new Set(assignments.map((a) => a.subject))],
    [assignments]
  );

  /** Filtered + searched + sorted view of assignments */
  const visibleAssignments = useMemo(() => {
    let list = [...assignments];

    if (filterSubject !== "All")
      list = list.filter((a) => a.subject === filterSubject);

    if (searchQuery.trim())
      list = list.filter((a) =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase())
      );

    list.sort((a, b) => {
      const diff = new Date(a.dueDate) - new Date(b.dueDate);
      return sortOrder === "asc" ? diff : -diff;
    });

    return list;
  }, [assignments, filterSubject, searchQuery, sortOrder]);

  /** Dashboard counts — always computed from the full list */
  const stats = useMemo(() => {
    const total     = assignments.length;
    const submitted = assignments.filter((a) => a.status === "Submitted").length;
    const pending   = assignments.filter((a) => a.status === "Pending").length;
    const late      = assignments.filter((a) => a.status === "Late").length;
    return { total, submitted, pending, late };
  }, [assignments]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  /** Add a brand-new assignment (called by AssignmentForm) */
  function handleAdd(formData) {
    const newAssignment = {
      id:       uid(),
      title:    formData.title.trim(),
      subject:  formData.subject.trim(),
      dueDate:  formData.dueDate,
      status:   "Pending",           // default status
      createdAt: new Date().toISOString(),
    };
    setAssignments((prev) => [newAssignment, ...prev]);
  }

  /** Update status for a single assignment */
  function handleStatusChange(id, newStatus) {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
  }

  /** Replace an assignment with edited data (called by inline edit) */
  function handleEdit(id, updatedFields) {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updatedFields } : a))
    );
  }

  /** Remove an assignment by id */
  function handleDelete(id) {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="header__inner">
          <div className="header__brand">
            <span className="header__icon">📋</span>
            <div>
              <h1 className="header__title">Assignment Tracker</h1>
              <p className="header__sub">College Submission Management System</p>
            </div>
          </div>
          <button
            className="btn-icon dark-toggle"
            onClick={() => setDarkMode((d) => !d)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main className="main">
        {/* ── Dashboard ── */}
        <DashboardCards stats={stats} />

        {/* ── Add Assignment ── */}
        <section className="section">
          <h2 className="section__heading">Add New Assignment</h2>
          <AssignmentForm onAdd={handleAdd} />
        </section>

        {/* ── Filters & Search ── */}
        <section className="section">
          <div className="toolbar">
            <SubjectFilter
              subjects={subjects}
              active={filterSubject}
              onChange={setFilterSubject}
            />
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                type="text"
                placeholder="Search by title…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
            <button
              className="btn btn--outline sort-btn"
              onClick={() =>
                setSortOrder((s) => (s === "asc" ? "desc" : "asc"))
              }
              title="Toggle sort by due date"
            >
              {sortOrder === "asc" ? "📅 Due ↑" : "📅 Due ↓"}
            </button>
          </div>
        </section>

        {/* ── Assignment List ── */}
        <section className="section">
          <div className="list-header">
            <h2 className="section__heading">
              Assignments
              <span className="badge">{visibleAssignments.length}</span>
            </h2>
          </div>
          <AssignmentList
            assignments={visibleAssignments}
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} College Assignment Tracker · Built with React</p>
      </footer>
    </div>
  );
}
