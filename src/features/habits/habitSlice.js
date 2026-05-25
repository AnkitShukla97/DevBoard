import { createSlice, nanoid } from "@reduxjs/toolkit";
import { SEED_HABITS } from "../../utils/constants";
import { todayKey } from "../../utils/dateUtils";

function recalcStreak(completedDates) {
  const sorted = [...completedDates].sort().reverse();
  let streak = 0;
  let cursor = new Date();
  for (let i = 0; i < sorted.length; i++) {
    const key = cursor.toISOString().slice(0, 10);
    if (sorted.includes(key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0 && key !== todayKey()) {
      break;
    } else {
      break;
    }
  }
  return streak;
}

const habitSlice = createSlice({
  name: "habits",
  initialState: {
    habits: SEED_HABITS,
    history: {},
  },
  reducers: {
    addHabit: {
      reducer: (state, action) => {
        state.habits.push(action.payload);
      },
      prepare: (habit) => ({
        payload: {
          id: nanoid(),
          streak: 0,
          bestStreak: 0,
          completedDates: [],
          color: "#22d3ee",
          icon: "code",
          ...habit,
        },
      }),
    },
    markToday: (state, action) => {
      const habit = state.habits.find((h) => h.id === action.payload);
      if (!habit) return;
      const today = todayKey();
      const idx = habit.completedDates.indexOf(today);
      if (idx >= 0) {
        habit.completedDates.splice(idx, 1);
      } else {
        habit.completedDates.push(today);
      }
      habit.streak = recalcStreak(habit.completedDates);
      habit.bestStreak = Math.max(habit.bestStreak, habit.streak);
    },
    deleteHabit: (state, action) => {
      state.habits = state.habits.filter((h) => h.id !== action.payload);
    },
    resetStreaks: (state) => {
      state.habits.forEach((h) => {
        h.completedDates = [];
        h.streak = 0;
      });
    },
    hydrateHabits: (state, action) => {
      state.habits = action.payload;
    },
  },
});

export const { addHabit, markToday, deleteHabit, resetStreaks, hydrateHabits } =
  habitSlice.actions;

export default habitSlice.reducer;
