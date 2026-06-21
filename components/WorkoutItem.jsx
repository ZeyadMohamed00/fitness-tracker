import Button from "./Button";
import Card from "./Card";
import { useAppDispatch } from "../hooks/useRedux";
import { removeWorkout } from "../redux/workoutSlice";
import "../styles/components/workout-item.scss";

function WorkoutItem({ id, name, duration, calories, date }) {
  const dispatch = useAppDispatch();

  const handleDelete = () => {
    dispatch(removeWorkout(id));
  };

  return (
    <Card className="workout-item">
      <div className="workout-item__info">
        <h4>{name}</h4>
        <span className="workout-item__date">{date}</span>
      </div>
      <div className="workout-item__stats">
        <span>{duration}</span>
        <span className="workout-item__calories">{calories} kcal</span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="workout-item__delete"
        onClick={handleDelete}
      >
        Delete
      </Button>
    </Card>
  );
}

export default WorkoutItem;
