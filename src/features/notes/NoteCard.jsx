import { Pin, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useAppDispatch } from "../../app/hooks";
import { selectNote, deleteNote, pinNote } from "./noteSlice";

export default function NoteCard({ note, selected }) {
  const dispatch = useAppDispatch();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => dispatch(selectNote(note.id))}
      onKeyDown={(e) => e.key === "Enter" && dispatch(selectNote(note.id))}
      className={`group cursor-pointer rounded-lg border p-3 transition ${
        selected
          ? "border-dev-accent bg-dev-accent/10"
          : "border-dev-border bg-dev-bg hover:border-dev-accent/40"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            {note.pinned && <Pin className="h-3 w-3 shrink-0 text-dev-warning" />}
            <h4 className="truncate font-medium text-sm">{note.title}</h4>
          </div>
          <p className="mt-1 line-clamp-2 text-xs text-dev-muted">
            {note.content.replace(/[#*`]/g, "").slice(0, 80) || "Empty note"}
          </p>
          <p className="mt-2 text-[10px] text-dev-muted">
            {format(note.updatedAt, "MMM d, h:mm a")}
          </p>
        </div>
        <div className="flex flex-col gap-1 opacity-0 transition group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(pinNote(note.id));
            }}
            className="text-dev-muted hover:text-dev-warning"
          >
            <Pin className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(deleteNote(note.id));
            }}
            className="text-dev-muted hover:text-dev-danger"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
