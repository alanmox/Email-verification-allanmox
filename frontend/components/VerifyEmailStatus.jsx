"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import AuthShell from "./AuthShell";
import StatusMessage from "./StatusMessage";
import { getJson } from "../lib/api";

export default function VerifyEmailStatus({ token }) {
  const [status, setStatus] = useState("info");
  const [message, setMessage] = useState("We are checking your verification link.");
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        if (!token) {
          throw new Error("Missing verification token in the URL.");
        }

        const response = await getJson(`/auth/verify-email?token=${token}`);
        setStatus("success");
        setVerified(true);
        setMessage(
          "Your verification was successful. Click the link below to log in to your account."
        );
      } catch (error) {
        setStatus("error");
        setVerified(false);
        setMessage(error.message);
      }
    };

    verify();
  }, [token]);

  return (
    <AuthShell
      eyebrow="Email verification"
      title="Verify your email"
      subtitle="This page confirms your email address so your account is ready to use."
      stats={[
        { value: "One click", label: "Verification flow" },
        { value: "Protected", label: "Required before login" },
        { value: "Ready", label: "Continue to sign in" },
      ]}
      aside={
        <p>
          Ready to continue? <Link href="/login">Go to sign in</Link>
        </p>
      }
    >
      <div className="stack">
        <StatusMessage type={status} message={message} />
        {verified ? (
          <div className="verification-card">
            <h2>Email verified successfully</h2>
            <p>
              Your account is now active. Click the link below to log in to your
              account.
            </p>
            <Link className="primary-link" href="/login">
              Go to sign in
            </Link>
          </div>
        ) : null}
      </div>
    </AuthShell>
  );
}
