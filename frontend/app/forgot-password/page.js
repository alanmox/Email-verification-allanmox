"use client";

import Link from "next/link";
import { useState } from "react";

import AuthShell from "../../components/AuthShell";
import FormField from "../../components/FormField";
import StatusMessage from "../../components/StatusMessage";
import { MailIcon } from "../../components/Icons";
import { postJson } from "../../lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("info");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (!email.trim()) {
        setError("Enter your email address.");
        throw new Error("Please enter the email address linked to your account.");
      }

      const response = await postJson("/auth/forgot-password", { email });
      setStatus("success");
      setMessage(response.message);
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Password recovery"
      title="Reset your password"
      subtitle="Enter your email to reset your password. We will send you a secure link if your account exists."
      stats={[
        { value: "30 min", label: "Reset link expiry" },
        { value: "Email", label: "Delivery to your inbox" },
        { value: "Safe", label: "Secure reset flow" },
      ]}
      aside={
        <p>
          Remembered it? <Link href="/login">Back to sign in</Link>
        </p>
      }
    >
      <form className="stack" onSubmit={handleSubmit}>
        <div className="content-intro">
          <h2>Need a new password?</h2>
          <p>Use the email address connected to your account.</p>
        </div>

        <FormField
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="allan@example.com"
          autoComplete="email"
          icon={<MailIcon className="field-svg" />}
          error={error}
        />

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Sending link..." : "Send reset link"}
        </button>
      </form>

      <StatusMessage type={status} message={message} />
    </AuthShell>
  );
}
