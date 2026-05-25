import { GripVertical, Trash2, Flag } from "lucide-react";
import { useAppDispatch } from "../../app/hooks";
import { deleteTask, togglePriority } from "./taskSlice";
import { formatDate, isOverdue } from "../../utils/dateUtils";

const priorityColors = {
  low: "text-dev-muted",
  medium: "text-dev-warning",
  high: "text-dev-danger",
};

export default function TaskCard({ task, dragHandleProps }) {
  const dispatch = useAppDispatch();
  const overdue = isOverdue(task.dueDate);

  return (
    <div className="card group cursor-grab active:cursor-grabbing">
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 text-dev-muted opacity-50 hover:opacity-100"
          {...dragHandleProps}
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium text-dev-text">{task.title}</h4>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs text-dev-muted">{task.description}</p>
          )}
          <div className="mt-2 flex flex-wrap gap-1">
            {task.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded bg-dev-bg px-1.5 py-0.5 font-mono text-[10px] text-dev-accent"
              >
                #{tag}
              </span>
            ))}
          </div>
          {task.dueDate && (
            <p
              className={`mt-2 text-xs ${overdue ? "text-dev-danger" : "text-dev-muted"}`}
            >
              Due {formatDate(task.dueDate)}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1 opacity-0 transition group-hover:opacity-100">
          <button
            type="button"
            onClick={() => dispatch(togglePriority(task.id))}
            className={priorityColors[task.priority]}
            title="Toggle priority"
          >
            <Flag className="h-3.5 w-3.5 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => dispatch(deleteTask(task.id))}
            className="text-dev-muted hover:text-dev-danger"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
