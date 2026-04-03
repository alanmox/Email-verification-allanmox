import { ShieldIcon } from "./Icons";

export default function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  aside,
  stats = [],
}) {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="brand-mark">
          <span className="brand-mark-icon">
            <ShieldIcon className="brand-svg" />
          </span>
          <div>
            <strong>Allantech</strong>
            <p>Secure account access for your team</p>
          </div>
        </div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-copy">{subtitle}</p>
        <div className="hero-note">
          <p>
            Protected sign-in, email confirmation, and password recovery in one
            consistent experience.
          </p>
        </div>
        {stats.length ? (
          <div className="hero-stat-grid">
            {stats.map((item) => (
              <div className="hero-stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <section className="form-panel">
        <div className="auth-card">
          {children}
          {aside ? <div className="auth-footer">{aside}</div> : null}
        </div>
      </section>
    </main>
  );
}
