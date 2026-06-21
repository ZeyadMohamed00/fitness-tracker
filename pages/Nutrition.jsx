import Button from "../components/Button";
import Card from "../components/Card";
import MacroBar from "../components/MacroBar";
import MealCard from "../components/MealCard";
import PageHeader from "../components/PageHeader";
import { addMeal, selectNutrition } from "../redux/nutritionSlice";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import "../styles/pages/nutrition.scss";

function Nutrition() {
  const dispatch = useAppDispatch();
  const { dailyMacros, meals } = useAppSelector(selectNutrition);

  const handleAddMeal = () => {
    dispatch(
      addMeal({
        name: "Greek Yogurt Bowl",
        type: "Snack",
        calories: 240,
        protein: 18,
        carbs: 20,
        fat: 8,
        time: "5:00 PM",
      }),
    );
  };

  return (
    <div className="page">
      <PageHeader
        title="Nutrition"
        subtitle="Track your daily calories and macronutrients."
        action={<Button onClick={handleAddMeal}>+ Add Meal</Button>}
      />

      <Card className="nutrition__summary">
        <h2>Today's Summary</h2>
        <div className="nutrition__macros">
          <MacroBar
            label="Calories"
            current={dailyMacros.calories.current}
            goal={dailyMacros.calories.goal}
            color="primary"
          />
          <MacroBar
            label="Protein"
            current={dailyMacros.protein.current}
            goal={dailyMacros.protein.goal}
            color="info"
          />
          <MacroBar
            label="Carbs"
            current={dailyMacros.carbs.current}
            goal={dailyMacros.carbs.goal}
            color="warning"
          />
          <MacroBar
            label="Fat"
            current={dailyMacros.fat.current}
            goal={dailyMacros.fat.goal}
            color="danger"
          />
        </div>
      </Card>

      <section className="nutrition__meals">
        <h2>Today's Meals</h2>
        <div className="grid grid--2">
          {meals.map((meal) => (
            <MealCard key={meal.id} {...meal} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Nutrition;
