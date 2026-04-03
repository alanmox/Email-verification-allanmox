import Link from "next/link";
import AuthShell from "../components/AuthShell";

export default function HomePage() {
  return (
    <AuthShell
      eyebrow="Secure authentication"
      title="Welcome to Allantech"
      subtitle="Create your account, confirm your email address, and manage password recovery with a clean and reliable sign-in flow."
      stats={[
        { value: "5", label: "Core account flows" },
        { value: "JWT", label: "Login response ready" },
        { value: "MySQL", label: "Backed by local data" },
      ]}
      aside={
        <>
          <p>
            New here? <Link href="/signup">Create an account</Link>
          </p>
          <p>
            Already registered? <Link href="/login">Sign in</Link>
          </p>
        </>
      }
    >
      <div className="stack">
        <div className="content-intro">
          <h2>Get started</h2>
          <p>Choose the page you want to test first.</p>
        </div>
        <Link className="primary-link" href="/signup">
          Sign up
        </Link>
        <Link className="secondary-link" href="/login">
          Sign in
        </Link>
      </div>
    </AuthShell>
  );
}
