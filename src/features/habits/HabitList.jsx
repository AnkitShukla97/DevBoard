import { useState } from "react";
import { Plus, Trash2, Code, Github, BookOpen, Terminal, Coffee, Flame } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addHabit, markToday, deleteHabit } from "./habitSlice";
import { todayKey } from "../../utils/dateUtils";
import HabitStreak from "./HabitStreak";
import EmptyState from "../../components/EmptyState";

const iconMap = {
  code: Code,
  github: Github,
  leetcode: Flame,
  book: BookOpen,
  terminal: Terminal,
  coffee: Coffee,
};

export default function HabitList() {
  const habits = useAppSelector((s) => s.habits.habits);
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const today = todayKey();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addHabit({ name: name.trim(), icon: "code" }));
    setName("");
  };

  if (habits.length === 0) {
    return (
      <EmptyState
        icon={Flame}
        title="No habits tracked"
        description="Start tracking LeetCode, GitHub commits, or daily reading."
      />
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="card flex gap-2">
        <input
          className="input flex-1"
          placeholder="New habit — e.g. LeetCode daily"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn-primary shrink-0">
          <Plus className="h-4 w-4" />
          Add
        </button>
      </form>

      <div className="grid gap-4 lg:grid-cols-2">
        {habits.map((habit) => {
          const Icon = iconMap[habit.icon] || Code;
          const doneToday = habit.completedDates.includes(today);

          return (
            <div key={habit.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="rounded-lg p-2"
                    style={{ backgroundColor: `${habit.color}22`, color: habit.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{habit.name}</h3>
                    <p className="font-mono text-2xl font-bold" style={{ color: habit.color }}>
                      {habit.streak}
                      <span className="ml-1 text-sm font-normal text-dev-muted">day streak</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(deleteHabit(habit.id))}
                  className="text-dev-muted hover:text-dev-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg border border-dev-border bg-dev-bg px-4 py-3 transition hover:border-dev-accent/40">
                <input
                  type="checkbox"
                  checked={doneToday}
                  onChange={() => dispatch(markToday(habit.id))}
                  className="h-4 w-4 rounded accent-dev-accent"
                />
                <span className="text-sm">
                  {doneToday ? "Completed today ✓" : "Mark done for today"}
                </span>
              </label>

              <HabitStreak habit={habit} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
