import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { updateStatus } from "./taskSlice";
import { TASK_STATUSES, TASK_STATUS_LABELS } from "../../utils/constants";
import TaskCard from "./TaskCard";
import TaskFormModal from "./TaskFormModal";
import EmptyState from "../../components/EmptyState";
import { Kanban } from "lucide-react";

const columns = [
  TASK_STATUSES.TODO,
  TASK_STATUSES.DOING,
  TASK_STATUSES.DONE,
];

function SortableTask({ task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="mb-3">
      <TaskCard task={task} dragHandleProps={{ ...attributes, ...listeners }} />
    </div>
  );
}

function KanbanColumn({ status, tasks }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const ids = tasks.map((t) => t.id);

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[400px] w-full flex-col rounded-xl border bg-dev-bg/50 min-w-[300px] ${
        isOver ? "border-dev-accent" : "border-dev-border"
      }`}
    >
      <div className="border-b border-dev-border px-4 py-3">
        <h3 className="font-mono text-sm font-semibold text-dev-text">
          {TASK_STATUS_LABELS[status]}
          <span className="ml-2 text-dev-muted">({tasks.length})</span>
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <SortableTask key={task.id} task={task} />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <p className="py-8 text-center text-xs text-dev-muted">Drop tasks here</p>
        )}
      </div>
    </div>
  );
}

export default function KanbanBoard() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((s) => s.tasks.tasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const getColumnTasks = (status) => tasks.filter((t) => t.status === status);

  const handleDragStart = (event) => {
    const task = tasks.find((t) => t.id === event.active.id);
    setActiveTask(task);
  };

  const handleDragEnd = (event) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    let newStatus = over.id;

    if (!columns.includes(newStatus)) {
      const overTask = tasks.find((t) => t.id === over.id);
      if (overTask) newStatus = overTask.status;
      else return;
    }

    const task = tasks.find((t) => t.id === taskId);
    if (task && task.status !== newStatus) {
      dispatch(updateStatus({ id: taskId, status: newStatus }));
    }
  };

  if (tasks.length === 0) {
    return (
      <>
        <EmptyState
          icon={Kanban}
          title="No tasks yet"
          description="Ship your side projects faster — add your first dev task."
          action={
            <button type="button" className="btn-primary" onClick={() => setModalOpen(true)}>
              <Plus className="h-4 w-4" />
              Create task
            </button>
          }
        />
        <TaskFormModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button type="button" className="btn-primary" onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          New task
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex flex-col gap-4 md:flex-row">
          {columns.map((status) => (
            <div key={status} id={status} data-status={status}>
              <KanbanColumn status={status} tasks={getColumnTasks(status)} />
            </div>
          ))}
        </div>
        <DragOverlay>
          {activeTask ? <TaskCard task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>

      <TaskFormModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
