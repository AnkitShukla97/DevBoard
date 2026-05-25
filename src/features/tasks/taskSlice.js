import { createSlice, nanoid } from "@reduxjs/toolkit";
import { SEED_TASKS, TASK_STATUSES } from "../../utils/constants";

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: SEED_TASKS,
    filter: "all",
  },
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload);
      },
      prepare: (task) => ({
        payload: {
          id: nanoid(),
          status: TASK_STATUSES.TODO,
          priority: "medium",
          tags: [],
          createdAt: Date.now(),
          ...task,
        },
      }),
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.status = status;
    },
    updateTask: (state, action) => {
      const idx = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.tasks[idx] = { ...state.tasks[idx], ...action.payload };
    },
    togglePriority: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (!task) return;
      const order = ["low", "medium", "high"];
      const i = order.indexOf(task.priority);
      task.priority = order[(i + 1) % order.length];
    },
    clearCompleted: (state) => {
      state.tasks = state.tasks.filter((t) => t.status !== TASK_STATUSES.DONE);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    hydrateTasks: (state, action) => {
      state.tasks = action.payload;
    },
  },
});

export const {
  addTask,
  deleteTask,
  updateStatus,
  updateTask,
  togglePriority,
  clearCompleted,
  setFilter,
  hydrateTasks,
} = taskSlice.actions;

export default taskSlice.reducer;
