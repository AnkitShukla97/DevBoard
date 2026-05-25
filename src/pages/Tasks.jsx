import KanbanBoard from "../features/tasks/KanbanBoard";

export default function Tasks() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Task board</h1>
        <p className="mt-1 text-sm text-dev-muted">
          Kanban for dev work — drag cards between To Do, Doing, and Done.
        </p>
      </div>
      <KanbanBoard />
    </div>
  );
}
