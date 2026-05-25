import { motion } from "framer-motion";
import { format, getWeekDays, isDateCompleted } from "../../utils/dateUtils";

export default function HabitStreak({ habit }) {
  const weekDays = getWeekDays();
  const pct = habit.bestStreak
    ? Math.min(100, Math.round((habit.streak / habit.bestStreak) * 100))
    : 0;

  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-xs text-dev-muted">
        <span>Streak progress</span>
        <span className="font-mono">
          {habit.streak} / {habit.bestStreak} best
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-dev-bg">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: habit.color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1">
        {weekDays.map((day) => {
          const done = isDateCompleted(habit.completedDates, day);
          return (
            <div key={day.toISOString()} className="text-center">
              <span className="text-[10px] text-dev-muted">{format(day, "EEE")}</span>
              <motion.div
                className={`mx-auto mt-1 h-6 w-6 rounded-md border ${
                  done ? "border-transparent" : "border-dev-border bg-dev-bg"
                }`}
                style={done ? { backgroundColor: habit.color } : {}}
                whileHover={{ scale: 1.1 }}
                title={format(day, "MMM d")}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
