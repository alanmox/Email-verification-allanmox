export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  icon,
  hint,
  error,
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <div className={`input-shell${error ? " has-error" : ""}`}>
        {icon ? <span className="input-icon">{icon}</span> : null}
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? `${name}-help` : undefined}
        />
      </div>
      {error ? (
        <span className="field-help error-text" id={`${name}-help`}>
          {error}
        </span>
      ) : hint ? (
        <span className="field-help" id={`${name}-help`}>
          {hint}
        </span>
      ) : null}
    </label>
  );
}
