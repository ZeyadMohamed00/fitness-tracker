const dashboardStats = [
  {
    label: "Calories Today",
    value: "1,840",
    unit: "kcal",
    goal: "2,200",
    icon: "🔥",
  },
  { label: "Workouts", value: "4", unit: "this week", goal: "5", icon: "💪" },
  { label: "Steps", value: "8,420", unit: "today", goal: "10,000", icon: "👟" },
  { label: "Streak", value: "12", unit: "days", goal: "30", icon: "⚡" },
];

const progressStats = [
  {
    label: "Current Weight",
    value: "78.5",
    unit: "kg",
    goal: "75",
    icon: "⚖️",
  },
  { label: "Weight Lost", value: "3.5", unit: "kg", goal: "7.5", icon: "📉" },
  {
    label: "Workouts",
    value: "18",
    unit: "this month",
    goal: "20",
    icon: "💪",
  },
  { label: "Avg. Duration", value: "42", unit: "min", goal: "45", icon: "⏱️" },
];

export function useFitnessStats() {
  return {
    dashboardStats,
    homeStats: dashboardStats.slice(0, 2),
    progressStats,
  };
}
