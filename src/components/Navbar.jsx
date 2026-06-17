import { Menu, Terminal } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
// import ThemeToggle from "./ThemeToggle";

export default function Navbar({ onMenuClick }) {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-dev-border bg-dev-bg/90 px-4 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-dev-muted hover:bg-dev-surface md:hidden"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 font-mono text-sm font-semibold text-dev-accent">
          <Terminal className="h-4 w-4" />
          <span className="hidden sm:inline">devboard</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {/* <ThemeToggle /> */}
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-dev-muted">{user?.targetRole}</p>
        </div>
        <NavLink to="/settings">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-dev-accent/20 font-mono text-sm font-bold text-dev-accent">
            {user?.name?.charAt(0) ?? "D"}
          </div>
        </NavLink>
      </div>
    </header>
  );
}
