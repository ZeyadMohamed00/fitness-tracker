import "../styles/components/macro-bar.scss";

function MacroBar({ label, current, goal, color = "primary" }) {
  const percent = Math.min(100, (current / goal) * 100);

  return (
    <div className="macro-bar">
      <div className="macro-bar__header">
        <span className="macro-bar__label">{label}</span>
        <span className="macro-bar__values">
          {current} / {goal}
          {label === "Calories" ? " kcal" : "g"}
        </span>
      </div>
      <div className="macro-bar__track">
        <div
          className={`macro-bar__fill macro-bar__fill--${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default MacroBar;
