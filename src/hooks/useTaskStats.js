import { useMemo } from "react";
import { isOverdue, todayKey } from "../utils/dateUtils";
import { TASK_STATUSES } from "../utils/constants";

export function useTaskStats(tasks) {
  return useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === TASK_STATUSES.DONE).length;
    const doing = tasks.filter((t) => t.status === TASK_STATUSES.DOING).length;
    const todo = tasks.filter((t) => t.status === TASK_STATUSES.TODO).length;
    const overdue = tasks.filter(
      (t) => t.status !== TASK_STATUSES.DONE && isOverdue(t.dueDate)
    ).length;
    const today = tasks.filter(
      (t) => t.dueDate === todayKey() && t.status !== TASK_STATUSES.DONE
    );
    const completionRate = total ? Math.round((done / total) * 100) : 0;

    const byPriority = {
      high: tasks.filter((t) => t.priority === "high" && t.status !== TASK_STATUSES.DONE).length,
      medium: tasks.filter((t) => t.priority === "medium" && t.status !== TASK_STATUSES.DONE).length,
      low: tasks.filter((t) => t.priority === "low" && t.status !== TASK_STATUSES.DONE).length,
    };

    const weeklyActivity = [0, 0, 0, 0, 0, 0, 0];
    tasks.forEach((t) => {
      const day = new Date(t.createdAt).getDay();
      weeklyActivity[day] += 1;
    });

    return {
      total,
      done,
      doing,
      todo,
      overdue,
      today,
      completionRate,
      byPriority,
      weeklyActivity,
    };
  }, [tasks]);
}
