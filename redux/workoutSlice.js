import { createSlice, nanoid } from "@reduxjs/toolkit";

import { dashboardStats, exercises, recentWorkouts } from "../data/mockData";

const initialState = {
  exercises,
  recentWorkouts,
  dashboardStats,
  activeFilter: "All",
};

const workoutSlice = createSlice({
  name: "workout",
  initialState,
  reducers: {
    setActiveFilter(state, action) {
      state.activeFilter = action.payload;
    },
    addWorkout: {
      reducer(state, action) {
        state.recentWorkouts.unshift(action.payload);
      },
      prepare(workout) {
        return {
          payload: {
            id: nanoid(),
            ...workout,
          },
        };
      },
    },
    removeWorkout(state, action) {
      state.recentWorkouts = state.recentWorkouts.filter(
        (workout) => workout.id !== action.payload,
      );
    },
  },
});

export const { setActiveFilter, addWorkout, removeWorkout } =
  workoutSlice.actions;

export const selectWorkout = (state) => state.workout;

export default workoutSlice.reducer;
