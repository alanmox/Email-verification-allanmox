"use client";

import { useState } from "react";

import { EyeIcon, EyeOffIcon } from "./Icons";

export default function PasswordField({
  label,
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
  icon,
  hint,
  error,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <div className={`input-shell${error ? " has-error" : ""}`}>
        {icon ? <span className="input-icon">{icon}</span> : null}
        <input
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? `${name}-help` : undefined}
        />
        <button
          className="icon-button"
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOffIcon className="field-svg" /> : <EyeIcon className="field-svg" />}
        </button>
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
