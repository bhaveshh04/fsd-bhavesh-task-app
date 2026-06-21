# Task Management Application

Full-stack CRUD app — **Express** backend + **Next.js / React** frontend
(Material UI + Bootstrap), built to satisfy the assessment requirements.

```
task-manager-app/
├── backend/        Node.js + Express API (tasks.json as data store)
└── frontend/       Next.js app (MUI + Bootstrap)
```

## 1. Open in VS Code

Unzip the project, then in VS Code: `File → Open Folder...` → select `task-manager-app`.
Open two integrated terminals (Terminal → Split Terminal) — one for backend, one for frontend.

## 2. Run the backend

```bash
cd backend
npm install
npm run dev      # or: npm start
```

Server runs at **http://localhost:5000**. It reads/writes `tasks.json` so data persists
between restarts.

### API Endpoints
| Method | Endpoint        | Description       |
|--------|-----------------|--------------------|
| GET    | `/tasks`        | Get all tasks      |
| GET    | `/tasks/:id`    | Get one task       |
| POST   | `/tasks`        | Create a task      |
| PUT    | `/tasks/:id`    | Update a task      |
| DELETE | `/tasks/:id`    | Delete a task      |

Test these with Postman or `curl` once the server is running, e.g.:
```bash
curl http://localhost:5000/tasks
```

## 3. Run the frontend

In a second terminal:
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**. `.env.local` already points the frontend at
`http://localhost:5000` (edit `NEXT_PUBLIC_API_URL` there if you change the backend port).

## 4. What's implemented

- **Backend**: Express server, full CRUD on `/tasks`, file-based persistence, validation,
  CORS enabled, JSON error responses.
- **Frontend**: Next.js pages router, task list (MUI Table) with checkbox/priority chips,
  Add/Edit via an MUI Dialog (modal — no separate page), delete confirmation via a Bootstrap
  modal, MUI Snackbar feedback on create/update/delete, Bootstrap navbar, fully responsive
  (Bootstrap grid + MUI), completed tasks shown with strikethrough styling, priority shown
  as colored badges (Chip).
- **Task model**: `id`, `title`, `description`, `completed`, `priority`, `dueDate`.

### Design & UX additions

- **Custom visual identity** — not default MUI blue. Dark-first palette (violet primary,
  teal for completed, coral for overdue), Space Grotesk + Inter + JetBrains Mono type
  pairing, light/dark mode toggle persisted to `localStorage` (`styles/theme.js`,
  `styles/ColorModeContext.js`).
- **Animations (Framer Motion)** — staggered page-load sequence, animated row enter/exit
  on the task table (`AnimatePresence`), scale-fade modal transition, spring-physics FAB,
  and an animated SVG "focus ring" that draws in on load.
- **Stats dashboard** (`components/StatsHeader.js`) — total / completed / overdue counts
  plus a circular "focus ring" showing completion %, the page's signature visual element.
- **Search, filter & sort** (`components/SearchFilterBar.js`) — search by title/description,
  filter by All/Active/Completed, sort by newest/priority/due date/alphabetical.
- **Due dates & overdue detection** — date picker in the task form; overdue tasks get a
  red "Overdue" chip in the list and count toward the dashboard.
- **Undo delete** — deleting a task shows a snackbar with an "Undo" action that re-creates it.
- **Mobile FAB** — floating add button appears on small screens for quick task creation.

These were added specifically to round out the assessment submission with production-style
polish (visual design system, motion, UX safety nets) beyond the base CRUD requirements.

## 5. Git & Deployment notes

```bash
git init
git add .
git commit -m "Initial commit: full-stack task manager"
```
- Deploy `backend/` to **Render** (Build: `npm install`, Start: `npm start`).
- Deploy `frontend/` to **Vercel** or **Netlify**; set `NEXT_PUBLIC_API_URL` env var
  to your deployed backend URL.
