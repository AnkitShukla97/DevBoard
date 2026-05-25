import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Eye, FileText } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { saveNote } from "./noteSlice";
import { useDebounce } from "../../hooks/useDebounce";
import EmptyState from "../../components/EmptyState";

export default function NoteEditor() {
  const notes = useAppSelector((s) => s.notes.notes);
  const selectedId = useAppSelector((s) => s.notes.selectedNote);
  const note = notes.find((n) => n.id === selectedId);
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(false);

  const debouncedTitle = useDebounce(title, 500);
  const debouncedContent = useDebounce(content, 500);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note?.id]);

  useEffect(() => {
    if (!selectedId) return;
    dispatch(
      saveNote({
        id: selectedId,
        title: debouncedTitle || "Untitled note",
        content: debouncedContent,
      })
    );
  }, [debouncedTitle, debouncedContent, selectedId, dispatch]);

  if (!note) {
    return (
      <EmptyState
        icon={FileText}
        title="Select a note"
        description="Pick a note from the list or create a new one. Supports Markdown."
      />
    );
  }

  return (
    <div className="card flex h-full min-h-[500px] flex-col">
      <div className="mb-4 flex items-center gap-2 border-b border-dev-border pb-4">
        <input
          className="input flex-1 border-0 bg-transparent text-lg font-semibold focus:ring-0"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
        />
        <button
          type="button"
          className={`btn-ghost text-xs ${preview ? "border-dev-accent text-dev-accent" : ""}`}
          onClick={() => setPreview(!preview)}
        >
          <Eye className="h-4 w-4" />
          {preview ? "Edit" : "Preview"}
        </button>
      </div>

      {preview ? (
        <article className="prose prose-invert max-w-none flex-1 overflow-y-auto prose-headings:text-dev-text prose-p:text-dev-muted prose-code:font-mono prose-code:text-dev-accent prose-pre:bg-dev-bg">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>
      ) : (
        <textarea
          className="input min-h-[400px] flex-1 resize-none font-mono text-sm leading-relaxed"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write in Markdown — ## headings, **bold**, `code`..."
        />
      )}
    </div>
  );
}
