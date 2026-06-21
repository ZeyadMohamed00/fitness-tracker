import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import nutritionReducer from "./nutritionSlice";
import workoutReducer from "./workoutSlice";
import { loadAuthState, saveAuthState } from "../services/authService";
import {
  loadNutritionState,
  saveNutritionState,
} from "../services/nutritionService";
import { loadWorkoutState, saveWorkoutState } from "../services/workoutService";

const preloadedState = {
  auth: loadAuthState(),
  nutrition: loadNutritionState(),
  workout: loadWorkoutState(),
};

const store = configureStore({
  reducer: {
    auth: authReducer,
    nutrition: nutritionReducer,
    workout: workoutReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();
  saveAuthState(state.auth);
  saveNutritionState(state.nutrition);
  saveWorkoutState(state.workout);
});

export default store;
