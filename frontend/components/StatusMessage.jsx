import { AlertCircleIcon, CheckCircleIcon } from "./Icons";

export default function StatusMessage({ type = "info", message }) {
  if (!message) {
    return null;
  }

  const icon =
    type === "success" ? (
      <CheckCircleIcon className="status-svg" />
    ) : (
      <AlertCircleIcon className="status-svg" />
    );

  return (
    <div className={`status-message ${type}`} role="status" aria-live="polite">
      <span className="status-icon">{icon}</span>
      <p>{message}</p>
    </div>
  );
}
