# DevBoard — Personal Developer Productivity Hub

A multi-page **task & habit tracker** built for developers who want a portfolio piece that speaks to tech hiring managers — not another generic todo app.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.8-764ABC?logo=redux)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)

## Features

- **Dashboard** — completion rate, overdue tasks, habit streaks, Recharts visualizations
- **Kanban tasks** — drag-and-drop board (To Do → Doing → Done) with `@dnd-kit`
- **Habit tracker** — LeetCode, GitHub commits, daily reading with streak UI
- **Markdown notes** — interview prep & system design notes with live preview
- **Auth flow** — protected routes, demo login, persisted session
- **Local persistence** — Redux state synced to `localStorage` (no backend required)

## Tech stack

| Layer | Tools |
|-------|--------|
| UI | React 19, Tailwind CSS, Lucide icons, Framer Motion |
| State | Redux Toolkit, React-Redux |
| Routing | React Router v7 |
| Charts | Recharts |
| DnD | @dnd-kit |
| Build | Vite |

## Project structure

```
src/
├── api/           # axios config & endpoints (ready for backend)
├── app/           # Redux store & typed hooks
├── components/    # Navbar, Sidebar, Layout, charts, etc.
├── features/      # auth, tasks, habits, notes, theme slices
├── pages/         # route-level views
├── hooks/         # useDebounce, useTaskStats, useTheme, useLocalStorage
├── styles/        # global Tailwind styles
└── utils/         # constants, date helpers
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — use **any email** or click **Use demo credentials**, then sign in.

```bash
npm run build    # production build
npm run preview  # preview production build
```

## Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Login (redirects if authenticated) |
| `/dashboard` | Protected | Stats, charts, today's overview |
| `/tasks` | Protected | Kanban board |
| `/habits` | Protected | Habit list & streaks |
| `/notes` | Protected | Markdown notes |
| `/settings` | Protected | Profile, theme, export/reset |

## Redux data flow (example)

1. User drags a task to **Done** → `dispatch(updateStatus({ id, status: 'done' }))`
2. `taskSlice` reducer updates state via Immer
3. `useSelector` in `KanbanColumn` triggers re-render
4. `store.subscribe` persists tasks to `localStorage`

## Portfolio tips

- Deploy to **Vercel** or **Netlify** (`npm run build`, publish `dist/`)
- Add a **demo GIF** and architecture screenshot to this README
- Link repo on LinkedIn with bullets: Redux Toolkit, feature folders, dnd-kit, Recharts

## License

MIT — use freely for learning and portfolios.
