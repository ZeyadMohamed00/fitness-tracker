import Button from "../components/Button";
import ExerciseCard from "../components/ExerciseCard";
import PageHeader from "../components/PageHeader";
import {
  addWorkout,
  selectWorkout,
  setActiveFilter,
} from "../redux/workoutSlice";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { useNavigate } from "react-router-dom";
import "../styles/pages/workouts.scss";

const filters = ["All", "Chest", "Back", "Legs", "Shoulders", "Core"];

function Workouts() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { exercises, activeFilter } = useAppSelector(selectWorkout);

  const filtered =
    activeFilter === "All"
      ? exercises
      : exercises.filter((ex) => ex.muscle === activeFilter);

  const handleNewWorkout = () => {
    const starterExercise = filtered[0] ?? exercises[0];

    dispatch(
      addWorkout({
        name: `${activeFilter === "All" ? "Full Body" : activeFilter} Session`,
        duration: "30 min",
        calories: starterExercise ? 220 : 200,
        date: "Today",
      }),
    );

    navigate("/dashboard");
  };

  return (
    <div className="page page--wide">
      <PageHeader
        title="Workouts"
        subtitle="Browse exercises and log your training sessions."
        action={<Button onClick={handleNewWorkout}>+ New Workout</Button>}
      />

      <div className="workouts__filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`workouts__filter ${activeFilter === filter ? "workouts__filter--active" : ""}`}
            onClick={() => dispatch(setActiveFilter(filter))}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid--3 workouts__grid">
        {filtered.map((exercise) => (
          <ExerciseCard key={exercise.id} {...exercise} />
        ))}
      </div>
    </div>
  );
}

export default Workouts;
