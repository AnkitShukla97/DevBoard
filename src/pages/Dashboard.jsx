import { Link } from "react-router-dom";
import { CheckCircle2, Flame, AlertTriangle, ListTodo, ArrowRight } from "lucide-react";
import { useAppSelector } from "../app/hooks";
import { useTaskStats } from "../hooks/useTaskStats";
import DashboardCard from "../components/DashboardCard";
import { TaskStatusChart, WeeklyActivityChart } from "../components/DashboardCharts";
import { TASK_STATUS_LABELS } from "../utils/constants";
import { todayKey } from "../utils/dateUtils";

export default function Dashboard() {
  const tasks = useAppSelector((s) => s.tasks.tasks);
  const habits = useAppSelector((s) => s.habits.habits);
  const user = useAppSelector((s) => s.auth.user);
  const stats = useTaskStats(tasks);

  const today = todayKey();
  const habitsDoneToday = habits.filter((h) => h.completedDates.includes(today)).length;
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);

  const pieData = [
    { name: TASK_STATUS_LABELS.todo, value: stats.todo },
    { name: TASK_STATUS_LABELS.doing, value: stats.doing },
    { name: TASK_STATUS_LABELS.done, value: stats.done },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-dev-text">
          Hey, <span className="font-mono text-dev-accent">{user?.name?.split(" ")[0]}</span>
        </h1>
        <p className="mt-1 text-dev-muted">
          Building toward <span className="text-dev-text">{user?.targetRole}</span> — here&apos;s
          today&apos;s snapshot.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Completion rate"
          value={`${stats.completionRate}%`}
          subtitle={`${stats.done} of ${stats.total} tasks done`}
          icon={CheckCircle2}
          accent="text-dev-success"
        />
        <DashboardCard
          title="Due today"
          value={stats.today.length}
          subtitle="Active tasks with today's deadline"
          icon={ListTodo}
        />
        <DashboardCard
          title="Habits today"
          value={`${habitsDoneToday}/${habits.length}`}
          subtitle={`${totalStreak} combined streak days`}
          icon={Flame}
          accent="text-dev-warning"
        />
        <DashboardCard
          title="Overdue"
          value={stats.overdue}
          subtitle="Needs attention before standup"
          icon={AlertTriangle}
          accent="text-dev-danger"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {pieData.length > 0 ? (
          <TaskStatusChart data={pieData} />
        ) : (
          <div className="card flex h-72 items-center justify-center text-dev-muted">
            Add tasks to see charts
          </div>
        )}
        <WeeklyActivityChart data={stats.weeklyActivity} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Today&apos;s tasks</h2>
            <Link to="/tasks" className="flex items-center gap-1 text-xs text-dev-accent hover:underline">
              Kanban <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <ul className="space-y-2">
            {stats.today.length === 0 ? (
              <p className="text-sm text-dev-muted">No tasks due today — nice work.</p>
            ) : (
              stats.today.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center justify-between rounded-lg bg-dev-bg px-3 py-2 text-sm"
                >
                  <span>{t.title}</span>
                  <span className="font-mono text-xs text-dev-accent">#{t.priority}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Coding streaks</h2>
            <Link to="/habits" className="flex items-center gap-1 text-xs text-dev-accent hover:underline">
              Habits <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <ul className="space-y-3">
            {habits.map((h) => (
              <li key={h.id} className="flex items-center justify-between">
                <span className="text-sm">{h.name}</span>
                <span className="font-mono font-bold" style={{ color: h.color }}>
                  {h.streak}🔥
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
