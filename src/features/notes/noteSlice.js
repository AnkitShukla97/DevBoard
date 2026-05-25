import { createSlice, nanoid } from "@reduxjs/toolkit";
import { SEED_NOTES } from "../../utils/constants";

const noteSlice = createSlice({
  name: "notes",
  initialState: {
    notes: SEED_NOTES,
    selectedNote: SEED_NOTES[0]?.id ?? null,
  },
  reducers: {
    saveNote: (state, action) => {
      const { id, title, content } = action.payload;
      const existing = state.notes.find((n) => n.id === id);
      if (existing) {
        existing.title = title;
        existing.content = content;
        existing.updatedAt = Date.now();
      } else {
        const newNote = {
          id: id || nanoid(),
          title,
          content,
          pinned: false,
          updatedAt: Date.now(),
        };
        state.notes.unshift(newNote);
        state.selectedNote = newNote.id;
      }
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
      if (state.selectedNote === action.payload) {
        state.selectedNote = state.notes[0]?.id ?? null;
      }
    },
    selectNote: (state, action) => {
      state.selectedNote = action.payload;
    },
    pinNote: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload);
      if (note) note.pinned = !note.pinned;
      state.notes.sort((a, b) => Number(b.pinned) - Number(a.pinned));
    },
    createNote: (state) => {
      const note = {
        id: nanoid(),
        title: "Untitled note",
        content: "",
        pinned: false,
        updatedAt: Date.now(),
      };
      state.notes.unshift(note);
      state.selectedNote = note.id;
    },
    hydrateNotes: (state, action) => {
      state.notes = action.payload.notes;
      state.selectedNote = action.payload.selectedNote;
    },
  },
});

export const { saveNote, deleteNote, selectNote, pinNote, createNote, hydrateNotes } =
  noteSlice.actions;

export default noteSlice.reducer;
