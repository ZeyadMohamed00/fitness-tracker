import Card from "./Card";
import { useAppDispatch } from "../hooks/useRedux";
import { addWorkout } from "../redux/workoutSlice";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../styles/components/exercise-card.scss";

function ExerciseCard({ name, muscle, sets, reps, weight, difficulty }) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const redirectTimerRef = useRef(null);
  const [isLogging, setIsLogging] = useState(false);
  const difficultyClass =
    difficulty?.toLowerCase().replace(/\s+/g, "-") ?? "beginner";

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleLogExercise = () => {
    if (isLogging) {
      return;
    }

    dispatch(
      addWorkout({
        name: `${name} Session`,
        duration: `${Math.max(sets * reps, 15)} min`,
        calories: Math.round(Number(weight) * Number(sets) * 0.5) || 150,
        date: "Today",
      }),
    );

    setIsLogging(true);

    redirectTimerRef.current = setTimeout(() => {
      navigate("/dashboard");
    }, 850);
  };

  return (
    <Card className="exercise-card" hover>
      <div className="exercise-card__header">
        <span
          className={`exercise-card__badge exercise-card__badge--${difficultyClass}`}
        >
          {difficulty}
        </span>
        <span className="exercise-card__muscle">{muscle}</span>
      </div>
      <h3 className="exercise-card__name">{name}</h3>
      <div className="exercise-card__stats">
        <div className="exercise-card__stat">
          <span className="exercise-card__stat-value">{sets}</span>
          <span className="exercise-card__stat-label">Sets</span>
        </div>
        <div className="exercise-card__stat">
          <span className="exercise-card__stat-value">{reps}</span>
          <span className="exercise-card__stat-label">Reps</span>
        </div>
        <div className="exercise-card__stat">
          <span className="exercise-card__stat-value">{weight}</span>
          <span className="exercise-card__stat-label">Weight</span>
        </div>
      </div>
      <button
        type="button"
        className={`exercise-card__btn ${isLogging ? "exercise-card__btn--logging" : ""}`}
        aria-busy={isLogging}
        aria-live="polite"
        onClick={handleLogExercise}
      >
        {isLogging ? "Logged" : "Log Exercise"}
      </button>
    </Card>
  );
}

export default ExerciseCard;
