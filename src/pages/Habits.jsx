import HabitList from "../features/habits/HabitList";

export default function Habits() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Habit tracker</h1>
        <p className="mt-1 text-sm text-dev-muted">
          LeetCode, GitHub commits, reading — streaks that impress hiring managers.
        </p>
      </div>
      <HabitList />
    </div>
  );
}
