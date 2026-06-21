import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import WorkoutItem from "../components/WorkoutItem";
import Card from "../components/Card";
import { addMeal } from "../redux/nutritionSlice";
import { addWorkout, selectWorkout } from "../redux/workoutSlice";
import { useFitnessStats } from "../hooks/useFitnessStats";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../styles/pages/dashboard.scss";

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const actionTimerRef = useRef(null);
  const [activeAction, setActiveAction] = useState(null);
  const { recentWorkouts } = useAppSelector(selectWorkout);
  const { dashboardStats } = useFitnessStats();

  useEffect(() => {
    return () => {
      if (actionTimerRef.current) {
        clearTimeout(actionTimerRef.current);
      }
    };
  }, []);

  const flashAction = (actionId, callback, redirectTo) => {
    if (activeAction) {
      return;
    }

    setActiveAction(actionId);
    callback();

    actionTimerRef.current = setTimeout(() => {
      setActiveAction(null);

      if (redirectTo) {
        navigate(redirectTo);
      }
    }, 850);
  };

  const handleQuickAddWorkout = () => {
    flashAction("workout", () => {
      dispatch(
        addWorkout({
          name: "Core Reset",
          duration: "20 min",
          calories: 140,
          date: "Today",
        }),
      );
    });
  };

  const handleQuickAddMeal = () => {
    flashAction(
      "meal",
      () => {
        dispatch(
          addMeal({
            name: "Protein Smoothie",
            type: "Snack",
            calories: 280,
            protein: 24,
            carbs: 20,
            fat: 8,
            time: "Now",
          }),
        );
      },
      "/nutrition",
    );
  };

  const handleLogWeight = () => {
    flashAction("weight", () => {}, "/profile");
  };

  return (
    <div className="page">
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's your fitness overview for today."
        action={<Button onClick={handleQuickAddWorkout}>Add Workout</Button>}
      />

      <div className="grid grid--4 dashboard__stats">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="dashboard__content">
        <section className="dashboard__recent">
          <h2>Recent Workouts</h2>
          <div className="dashboard__workout-list">
            {recentWorkouts.map((workout) => (
              <WorkoutItem key={workout.id} {...workout} />
            ))}
          </div>
        </section>

        <section className="dashboard__quick">
          <h2>Quick Actions</h2>
          <div className="dashboard__actions">
            <Card
              className={`dashboard__action-card ${activeAction === "workout" ? "dashboard__action-card--active" : ""}`}
              hover
              onClick={handleQuickAddWorkout}
            >
              <span className="dashboard__action-icon">💪</span>
              <h3>Log Workout</h3>
              <p>Record your training session</p>
              <strong>
                {activeAction === "workout" ? "Logged" : "Tap to add"}
              </strong>
            </Card>
            <Card
              className={`dashboard__action-card ${activeAction === "meal" ? "dashboard__action-card--active" : ""}`}
              hover
              onClick={handleQuickAddMeal}
            >
              <span className="dashboard__action-icon">🥗</span>
              <h3>Add Meal</h3>
              <p>Track your nutrition intake</p>
              <strong>
                {activeAction === "meal" ? "Added" : "Tap to add"}
              </strong>
            </Card>
            <Card
              className={`dashboard__action-card ${activeAction === "weight" ? "dashboard__action-card--active" : ""}`}
              hover
              onClick={handleLogWeight}
            >
              <span className="dashboard__action-icon">⚖️</span>
              <h3>Log Weight</h3>
              <p>Update your body metrics</p>
              <strong>
                {activeAction === "weight" ? "Opening" : "Tap to open"}
              </strong>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
