import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Kanban,
  Flame,
  StickyNote,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useAppDispatch } from "../app/hooks";
import { logoutAsync } from "../features/auth/authSlice";

const links = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/tasks", icon: Kanban, label: "Tasks" },
  { to: "/habits", icon: Flame, label: "Habits" },
  { to: "/notes", icon: StickyNote, label: "Notes" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar({ open, onClose }) {
  const dispatch = useAppDispatch();

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 p-4">
      {links.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-dev-accent/15 text-dev-accent"
                : "text-dev-muted hover:bg-dev-surface hover:text-dev-text"
            }`
          }
        >
          <Icon className="h-4 w-4" />
          {label}
        </NavLink>
      ))}
      <button
        type="button"
        onClick={() => dispatch(logoutAsync())}
        className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-dev-danger transition hover:bg-dev-danger/10"
      >
        <LogOut className="h-4 w-4" />
        Log out
      </button>
    </nav>
  );

  return (
    <>
      <aside className="hidden w-56 shrink-0 flex-col border-r border-dev-border bg-dev-surface md:flex">
        <div className="border-b border-dev-border p-4">
          <p className="font-mono text-xs text-dev-muted">// navigation</p>
        </div>
        {nav}
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
            aria-label="Close menu"
          />
          <aside className="relative flex h-full w-64 flex-col bg-dev-surface shadow-xl">
            <div className="flex items-center justify-between border-b border-dev-border p-4">
              <span className="font-mono text-sm text-dev-accent">devboard</span>
              <button type="button" onClick={onClose} className="p-1 text-dev-muted">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
}
