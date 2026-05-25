import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import taskReducer from "../features/tasks/taskSlice";
import habitReducer from "../features/habits/habitSlice";
import noteReducer from "../features/notes/noteSlice";
import themeReducer from "../features/theme/themeSlice";
import { STORAGE_KEY } from "../utils/constants";
import { hydrateTasks } from "../features/tasks/taskSlice";
import { hydrateHabits } from "../features/habits/habitSlice";
import { hydrateNotes } from "../features/notes/noteSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: taskReducer,
    habits: habitReducer,
    notes: noteReducer,
    theme: themeReducer,
  },
});

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.tasks?.length) store.dispatch(hydrateTasks(data.tasks));
    if (data.habits?.length) store.dispatch(hydrateHabits(data.habits));
    if (data.notes?.length) {
      store.dispatch(
        hydrateNotes({ notes: data.notes, selectedNote: data.selectedNote })
      );
    }
  } catch {
    /* ignore corrupt storage */
  }
}

loadPersistedState();

store.subscribe(() => {
  const { tasks, habits, notes } = store.getState();
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        tasks: tasks.tasks,
        habits: habits.habits,
        notes: notes.notes,
        selectedNote: notes.selectedNote,
      })
    );
  } catch {
    /* quota */
  }
});

export default store;
