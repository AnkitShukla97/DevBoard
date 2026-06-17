import { Download, Trash2, User } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { useTheme } from "../hooks/useTheme";
import { resetStreaks } from "../features/habits/habitSlice";
import { clearCompleted } from "../features/tasks/taskSlice";
import { STORAGE_KEY } from "../utils/constants";
import ThemeToggle from "../components/ThemeToggle";

export default function Settings() {
  const user = useAppSelector((s) => s.auth.user);
  const tasks = useAppSelector((s) => s.tasks.tasks);
  const habits = useAppSelector((s) => s.habits.habits);
  const notes = useAppSelector((s) => s.notes.notes);
  const dispatch = useAppDispatch();
  const { mode } = useTheme();

  const exportData = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          { tasks, habits, notes, exportedAt: new Date().toISOString() },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "devboard-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetAll = () => {
    if (!window.confirm("Clear all local data? This cannot be undone.")) return;
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-dev-muted">
          Profile, theme, and data management.
        </p>
      </div>

      <div className="card">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-dev-accent/20">
            <User className="h-7 w-7 text-dev-accent" />
          </div>
          <div>
            <h2 className="font-semibold">{user?.name}</h2>
            <p className="text-sm text-dev-muted">{user?.email}</p>
            <p className="mt-1 font-mono text-xs text-dev-accent">
              {user?.role}
            </p>
          </div>
        </div>
        <dl className="mt-4 grid gap-2 border-t border-dev-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-dev-muted">GitHub</dt>
            <dd className="font-mono">@{user?.github}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-dev-muted">Target role</dt>
            <dd>{user?.targetRole}</dd>
          </div>
        </dl>
      </div>

      {/* <div className="card flex items-center justify-between">
        <div>
          <h3 className="font-medium">Appearance</h3>
          <p className="text-sm text-dev-muted">Current: {mode} mode</p>
        </div>
        <ThemeToggle />
      </div> */}

      <div className="card space-y-3">
        <h3 className="font-medium">Data</h3>
        <button
          type="button"
          className="btn-ghost w-full justify-start"
          onClick={exportData}
        >
          <Download className="h-4 w-4" />
          Export JSON backup
        </button>
        <button
          type="button"
          className="btn-ghost w-full justify-start"
          onClick={() => dispatch(clearCompleted())}
        >
          Clear completed tasks
        </button>
        <button
          type="button"
          className="btn-ghost w-full justify-start"
          onClick={() => dispatch(resetStreaks())}
        >
          Reset all habit streaks
        </button>
        <button
          type="button"
          className="btn-ghost w-full justify-start text-dev-danger hover:border-dev-danger/50"
          onClick={resetAll}
        >
          <Trash2 className="h-4 w-4" />
          Reset all local data
        </button>
      </div>
    </div>
  );
}
