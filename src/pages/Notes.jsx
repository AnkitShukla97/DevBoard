import { Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { createNote } from "../features/notes/noteSlice";
import NoteCard from "../features/notes/NoteCard";
import NoteEditor from "../features/notes/NoteEditor";

export default function Notes() {
  const notes = useAppSelector((s) => s.notes.notes);
  const selectedId = useAppSelector((s) => s.notes.selectedNote);
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dev notes</h1>
          <p className="mt-1 text-sm text-dev-muted">
            System design prep, interview talking points — Markdown supported.
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => dispatch(createNote())}>
          <Plus className="h-4 w-4" />
          New note
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="max-h-[calc(100vh-12rem)] space-y-2 overflow-y-auto">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} selected={note.id === selectedId} />
          ))}
        </div>
        <NoteEditor />
      </div>
    </div>
  );
}
