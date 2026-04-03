import Link from "next/link";

import AuthShell from "../../components/AuthShell";

export default function WelcomePage({ searchParams }) {
  const name = searchParams?.name?.trim() || "friend";

  return (
    <AuthShell
      eyebrow="Welcome"
      title={`Welcome to Allantech, ${name}`}
      subtitle="Your account is ready. Thanks for signing in and being part of the community."
      stats={[
        { value: "Follow", label: "Stay connected" },
        { value: "Share", label: "Help others find us" },
        { value: "Support", label: "More content coming" },
      ]}
      aside={
        <>
          <p>
            Back to home? <Link href="/">Go to homepage</Link>
          </p>
          <p>
            Need account help? <Link href="/forgot-password">Reset your password</Link>
          </p>
        </>
      }
    >
      <div className="stack">
        <div className="welcome-card">
          <h2>You are welcome to Allantech</h2>
          <p>
            Please follow, share, comment, and like for more videos and support.
          </p>
        </div>

        <div className="welcome-card">
          <h2>Need a website?</h2>
          <p>
            Contact me on WhatsApp at{" "}
            <a href="https://wa.me/255629360383" target="_blank" rel="noreferrer">
              +255 629 360 383
            </a>
            .
          </p>
        </div>

        <Link className="primary-link" href="https://wa.me/255629360383">
          Contact on WhatsApp
        </Link>
      </div>
    </AuthShell>
  );
}
