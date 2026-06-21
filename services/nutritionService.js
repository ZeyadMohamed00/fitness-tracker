import { dailyMacros, meals } from "../data/mockData";
import { readJSON, writeJSON } from "./storage";

const NUTRITION_STORAGE_KEY = "fittrack-nutrition";

export function loadNutritionState() {
  return readJSON(NUTRITION_STORAGE_KEY, {
    meals,
    dailyMacros,
  });
}

export function saveNutritionState(nutritionState) {
  writeJSON(NUTRITION_STORAGE_KEY, {
    meals: nutritionState.meals,
    dailyMacros: nutritionState.dailyMacros,
  });
}
