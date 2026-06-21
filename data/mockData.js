export const dashboardStats = [
  { label: "Calories Today", value: "1,840", unit: "kcal", goal: "2,200", icon: "🔥" },
  { label: "Workouts", value: "4", unit: "this week", goal: "5", icon: "💪" },
  { label: "Steps", value: "8,420", unit: "today", goal: "10,000", icon: "👟" },
  { label: "Streak", value: "12", unit: "days", goal: "30", icon: "⚡" },
];

export const recentWorkouts = [
  { id: 1, name: "Upper Body Strength", duration: "45 min", calories: 320, date: "Today" },
  { id: 2, name: "Morning Run", duration: "30 min", calories: 280, date: "Yesterday" },
  { id: 3, name: "Core & Abs", duration: "25 min", calories: 180, date: "2 days ago" },
];

export const exercises = [
  {
    id: 1,
    name: "Bench Press",
    muscle: "Chest",
    sets: 4,
    reps: 10,
    weight: "60 kg",
    difficulty: "Intermediate",
  },
  {
    id: 2,
    name: "Squats",
    muscle: "Legs",
    sets: 5,
    reps: 8,
    weight: "80 kg",
    difficulty: "Advanced",
  },
  {
    id: 3,
    name: "Deadlift",
    muscle: "Back",
    sets: 4,
    reps: 6,
    weight: "100 kg",
    difficulty: "Advanced",
  },
  {
    id: 4,
    name: "Pull-ups",
    muscle: "Back",
    sets: 3,
    reps: 12,
    weight: "Bodyweight",
    difficulty: "Intermediate",
  },
  {
    id: 5,
    name: "Shoulder Press",
    muscle: "Shoulders",
    sets: 4,
    reps: 10,
    weight: "30 kg",
    difficulty: "Beginner",
  },
  {
    id: 6,
    name: "Plank",
    muscle: "Core",
    sets: 3,
    reps: "60 sec",
    weight: "Bodyweight",
    difficulty: "Beginner",
  },
];

export const meals = [
  {
    id: 1,
    name: "Oatmeal with Berries",
    type: "Breakfast",
    calories: 350,
    protein: 12,
    carbs: 55,
    fat: 8,
    time: "8:00 AM",
  },
  {
    id: 2,
    name: "Grilled Chicken Salad",
    type: "Lunch",
    calories: 480,
    protein: 42,
    carbs: 18,
    fat: 22,
    time: "12:30 PM",
  },
  {
    id: 3,
    name: "Protein Shake",
    type: "Snack",
    calories: 220,
    protein: 30,
    carbs: 12,
    fat: 4,
    time: "3:00 PM",
  },
  {
    id: 4,
    name: "Salmon with Rice",
    type: "Dinner",
    calories: 620,
    protein: 38,
    carbs: 45,
    fat: 28,
    time: "7:00 PM",
  },
];

export const dailyMacros = {
  calories: { current: 1840, goal: 2200 },
  protein: { current: 122, goal: 150 },
  carbs: { current: 130, goal: 250 },
  fat: { current: 62, goal: 70 },
};

export const weightChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  values: [82, 81.2, 80.5, 79.8, 79.2, 78.5],
};

export const workoutVolumeData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  values: [45, 0, 60, 30, 75, 90, 0],
};

export const homeFeatures = [
  {
    title: "Track Workouts",
    description: "Log exercises, sets, reps, and monitor your training volume.",
    icon: "💪",
    link: "/workouts",
  },
  {
    title: "Monitor Nutrition",
    description: "Count calories and macros to stay on top of your diet goals.",
    icon: "🥗",
    link: "/nutrition",
  },
  {
    title: "View Progress",
    description: "Visualize weight trends and workout consistency over time.",
    icon: "📈",
    link: "/progress",
  },
];

export const userProfile = {
  name: "Alex Johnson",
  email: "alex@example.com",
  memberSince: "January 2025",
  goalCalories: 2200,
  goalWeight: 75,
  currentWeight: 78.5,
  height: 178,
  age: 28,
};
