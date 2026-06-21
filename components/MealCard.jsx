import Button from "./Button";
import Card from "./Card";
import { useAppDispatch } from "../hooks/useRedux";
import { removeMeal } from "../redux/nutritionSlice";
import "../styles/components/meal-card.scss";

function MealCard({ id, name, type, calories, protein, carbs, fat, time }) {
  const dispatch = useAppDispatch();

  const handleDelete = () => {
    dispatch(removeMeal(id));
  };

  return (
    <Card className="meal-card" hover>
      <div className="meal-card__header">
        <div>
          <span className="meal-card__type">{type}</span>
          <h3 className="meal-card__name">{name}</h3>
        </div>
        <span className="meal-card__time">{time}</span>
      </div>
      <div className="meal-card__calories">
        <span>{calories}</span>
        <small>kcal</small>
      </div>
      <div className="meal-card__macros">
        <div className="meal-card__macro">
          <span className="meal-card__macro-value">{protein}g</span>
          <span className="meal-card__macro-label">Protein</span>
        </div>
        <div className="meal-card__macro">
          <span className="meal-card__macro-value">{carbs}g</span>
          <span className="meal-card__macro-label">Carbs</span>
        </div>
        <div className="meal-card__macro">
          <span className="meal-card__macro-value">{fat}g</span>
          <span className="meal-card__macro-label">Fat</span>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="meal-card__delete"
        onClick={handleDelete}
      >
        Delete
      </Button>
    </Card>
  );
}

export default MealCard;
