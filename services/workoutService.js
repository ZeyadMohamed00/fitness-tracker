import { dashboardStats, exercises, recentWorkouts } from "../data/mockData";
import { readJSON, writeJSON } from "./storage";

const WORKOUT_STORAGE_KEY = "fittrack-workout";

export function loadWorkoutState() {
  return readJSON(WORKOUT_STORAGE_KEY, {
    exercises,
    recentWorkouts,
    dashboardStats,
    activeFilter: "All",
  });
}

export function saveWorkoutState(workoutState) {
  writeJSON(WORKOUT_STORAGE_KEY, {
    exercises: workoutState.exercises,
    recentWorkouts: workoutState.recentWorkouts,
    dashboardStats: workoutState.dashboardStats,
    activeFilter: workoutState.activeFilter,
  });
}
