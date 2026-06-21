import { createSlice, nanoid } from "@reduxjs/toolkit";

import { dailyMacros, meals } from "../data/mockData";

const initialState = {
  meals,
  dailyMacros,
};

const nutritionSlice = createSlice({
  name: "nutrition",
  initialState,
  reducers: {
    addMeal: {
      reducer(state, action) {
        state.meals.unshift(action.payload);
      },
      prepare(meal) {
        return {
          payload: {
            id: nanoid(),
            ...meal,
          },
        };
      },
    },
    removeMeal(state, action) {
      state.meals = state.meals.filter((meal) => meal.id !== action.payload);
    },
    updateMacros(state, action) {
      state.dailyMacros = {
        ...state.dailyMacros,
        ...action.payload,
      };
    },
    resetNutrition(state) {
      state.meals = meals;
      state.dailyMacros = dailyMacros;
    },
  },
});

export const { addMeal, removeMeal, updateMacros, resetNutrition } =
  nutritionSlice.actions;

export const selectNutrition = (state) => state.nutrition;

export default nutritionSlice.reducer;
