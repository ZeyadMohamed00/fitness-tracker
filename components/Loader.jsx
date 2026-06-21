import "../styles/components/loader.scss";

function Loader({ label = "Loading", size = "md", className = "" }) {
  const classes = ["loader", `loader--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <span className="loader__ring" aria-hidden="true" />
      <span className="loader__text">{label}</span>
    </div>
  );
}

export default Loader;
