import "../styles/components/input.scss";

function Input({ label, id, error, className = "", ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <input id={inputId} className={error ? "input--error" : ""} {...props} />
      {error && <span className="input-group__error">{error}</span>}
    </div>
  );
}

export default Input;
