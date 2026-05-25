export const STORAGE_KEY = "devboard_state_v1";

export const TASK_STATUSES = {
  TODO: "todo",
  DOING: "doing",
  DONE: "done",
};

export const TASK_STATUS_LABELS = {
  todo: "To Do",
  doing: "Doing",
  done: "Done",
};

export const TASK_PRIORITIES = ["low", "medium", "high"];

export const HABIT_ICONS = ["code", "github", "leetcode", "book", "terminal", "coffee"];

export const DEMO_USER = {
  id: "dev-1",
  name: "Alex Developer",
  email: "alex@devboard.app",
  role: "Full-Stack Engineer",
  github: "alexdev",
  targetRole: "Senior React Engineer",
};

export const SEED_TASKS = [
  {
    id: "t1",
    title: "Refactor Kanban drag-and-drop",
    description: "Migrate to @dnd-kit with accessible keyboard support",
    status: "doing",
    priority: "high",
    tags: ["react", "redux"],
    dueDate: new Date().toISOString().slice(0, 10),
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: "t2",
    title: "Polish portfolio README",
    description: "Add architecture diagram and demo GIF",
    status: "todo",
    priority: "medium",
    tags: ["career"],
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
    createdAt: Date.now() - 86400000,
  },
  {
    id: "t3",
    title: "Ship DevBoard v1.0",
    description: "Deploy to Vercel and link on LinkedIn",
    status: "todo",
    priority: "high",
    tags: ["react", "vite"],
    dueDate: new Date().toISOString().slice(0, 10),
    createdAt: Date.now(),
  },
  {
    id: "t4",
    title: "Review PR feedback on auth flow",
    status: "done",
    priority: "low",
    tags: ["code-review"],
    dueDate: new Date(Date.now() - 86400000).toISOString().slice(0, 10),
    createdAt: Date.now() - 86400000 * 4,
  },
];

export const SEED_HABITS = [
  {
    id: "h1",
    name: "LeetCode daily",
    icon: "leetcode",
    color: "#fbbf24",
    streak: 12,
    bestStreak: 21,
    completedDates: buildRecentDates(12),
  },
  {
    id: "h2",
    name: "GitHub commits",
    icon: "github",
    color: "#34d399",
    streak: 28,
    bestStreak: 45,
    completedDates: buildRecentDates(28),
  },
  {
    id: "h3",
    name: "Read tech docs",
    icon: "book",
    color: "#22d3ee",
    streak: 5,
    bestStreak: 14,
    completedDates: buildRecentDates(5),
  },
];

function buildRecentDates(count) {
  const dates = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

export const SEED_NOTES = [
  {
    id: "n1",
    title: "System design — URL shortener",
    content:
      "## Requirements\n- 100M URLs/day\n- Low latency redirects\n\n## Stack\n- Redis cache\n- PostgreSQL sharding",
    pinned: true,
    updatedAt: Date.now() - 3600000,
  },
  {
    id: "n2",
    title: "Interview talking points",
    content:
      "- Led Redux migration on team of 4\n- Built real-time dashboard with Recharts\n- Mentored juniors on React patterns",
    pinned: false,
    updatedAt: Date.now() - 86400000,
  },
];
