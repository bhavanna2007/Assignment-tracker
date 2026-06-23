# 📋 College Assignment Submission Tracker

A React-based web application for college faculty to track assignment submissions across multiple subjects.

---

## 🚀 Features

| Feature | Description |
|---|---|
| **Add Assignments** | Form with title, subject, due date — validated before submission |
| **Dashboard Cards** | Live summary counts: Total / Submitted / Pending / Late |
| **Status Management** | Change status via dropdown (Submitted · Pending · Late) |
| **Subject Filter** | Pill buttons to filter by subject |
| **Search** | Filter assignments by title in real-time |
| **Sort** | Toggle due date ascending/descending |
| **Inline Edit** | Edit title, subject, and due date directly in the list |
| **Delete** | Remove assignments with one click |
| **Dark Mode** | Toggle with 🌙/☀️ — preference saved to localStorage |
| **Persistence** | All assignments survive page refreshes via localStorage |
| **Responsive** | Works on mobile, tablet, and desktop |

---

## 🗂️ Project Structure

```
assignment-tracker/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  ← App entry point
    ├── App.jsx                   ← Root component (global state)
    ├── App.css                   ← All styles (light + dark mode)
    └── components/
        ├── DashboardCards.jsx    ← Summary stat cards
        ├── AssignmentForm.jsx    ← Add assignment form
        ├── SubjectFilter.jsx     ← Subject pill filters
        └── AssignmentList.jsx    ← Cards list with edit/delete
```

---

## ⚙️ Setup & Run

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Steps

```bash
# 1. Navigate into the project folder
cd assignment-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for production

```bash
npm run build     # outputs to /dist
npm run preview   # preview the production build locally
```

---

## 🎨 Design Decisions

- **Color system:** Indigo brand header · Emerald = Submitted · Amber = Pending · Rose = Late
- **Typography:** Sora (headings) + Inter (body) — clean and academic-friendly
- **Status colors:** Applied to card left-border, status badge background, and select dropdown
- **Dark mode:** Full CSS custom-property theming, no JavaScript color switching needed
- **Accessibility:** `aria-label` on all interactive controls, visible focus rings, reduced-motion support

---

## 🧠 React Concepts Used

- `useState` — form state, filter state, edit mode, dark mode
- `useEffect` — localStorage sync, dark-mode attribute toggle
- `useMemo` — derived subject list, filtered/sorted assignment list, dashboard stats
- **Lifting state up** — assignments live in `App`, passed down via props
- **Controlled components** — all inputs fully controlled
- **Conditional rendering** — empty state, inline edit vs view mode

---

## 📦 Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Dev server + bundler |
| CSS Variables | Theming (light/dark) |
| localStorage | Client-side data persistence |
| Google Fonts | Sora + Inter typefaces |
