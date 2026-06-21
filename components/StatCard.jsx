import Card from "./Card";
import "../styles/components/stat-card.scss";

function StatCard({ label, value, unit, goal, icon, progress }) {
  const progressPercent = progress ?? (goal ? Math.min(100, (parseInt(value.replace(/,/g, "")) / parseInt(goal.replace(/,/g, ""))) * 100) : null);

  return (
    <Card className="stat-card" hover>
      <div className="stat-card__top">
        <span className="stat-card__icon">{icon}</span>
        {goal && <span className="stat-card__goal">Goal: {goal}</span>}
      </div>
      <p className="stat-card__label">{label}</p>
      <div className="stat-card__value">
        <span>{value}</span>
        {unit && <small>{unit}</small>}
      </div>
      {progressPercent !== null && (
        <div className="stat-card__bar">
          <div
            className="stat-card__bar-fill"
            style={{ width: `${Math.min(progressPercent, 100)}%` }}
          />
        </div>
      )}
    </Card>
  );
}

export default StatCard;
