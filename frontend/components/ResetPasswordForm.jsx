"use client";

import Link from "next/link";
import { useState } from "react";

import AuthShell from "./AuthShell";
import PasswordField from "./PasswordField";
import StatusMessage from "./StatusMessage";
import { LockIcon } from "./Icons";
import { postJson } from "../lib/api";

export default function ResetPasswordForm({ token }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("info");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setErrors({});

    try {
      if (!token) {
        throw new Error("Missing reset token in the URL.");
      }

      const nextErrors = {};

      if (!password) {
        nextErrors.password = "Enter a new password.";
      } else if (password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters.";
      }

      if (password !== confirmPassword) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }

      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        throw new Error("Please review the highlighted fields.");
      }

      const response = await postJson("/auth/reset-password", { token, password });
      setStatus("success");
      setMessage("Your password has been updated. You can now sign in.");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Reset password"
      title="Choose a new password"
      subtitle="Set a new password for your account. For security, the reset link only works for a limited time."
      stats={[
        { value: "8+", label: "Recommended characters" },
        { value: "Secure", label: "Token-based reset" },
        { value: "Quick", label: "Finish in one step" },
      ]}
      aside={
        <p>
          Need a new link? <Link href="/forgot-password">Request another reset email</Link>
        </p>
      }
    >
      <form className="stack" onSubmit={handleSubmit}>
        <div className="content-intro">
          <h2>Create a strong password</h2>
          <p>Choose something memorable to you and hard for others to guess.</p>
        </div>

        <PasswordField
          label="New password"
          name="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          icon={<LockIcon className="field-svg" />}
          hint="Password must be at least 8 characters."
          error={errors.password}
        />

        <PasswordField
          label="Confirm password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Repeat your new password"
          autoComplete="new-password"
          icon={<LockIcon className="field-svg" />}
          error={errors.confirmPassword}
        />

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Resetting password..." : "Reset password"}
        </button>
      </form>

      <StatusMessage type={status} message={message} />
    </AuthShell>
  );
}
