"use client";

import Link from "next/link";
import { useState } from "react";

import AuthShell from "../../components/AuthShell";
import FormField from "../../components/FormField";
import PasswordField from "../../components/PasswordField";
import StatusMessage from "../../components/StatusMessage";
import { LockIcon, MailIcon, UserIcon } from "../../components/Icons";
import { postJson } from "../../lib/api";

const initialForm = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function SignupPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("info");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const showPasswordMatchHint = Boolean(form.password || form.confirmPassword);
  const passwordsMatch =
    form.password.length >= 8 &&
    form.confirmPassword.length > 0 &&
    form.password === form.confirmPassword;
  const confirmPasswordHint = showPasswordMatchHint
    ? passwordsMatch
      ? "Passwords match."
      : "Passwords must match."
    : "Enter the same password again.";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setErrors({});

    try {
      const nextErrors = {};

      if (!form.username.trim()) {
        nextErrors.username = "Enter your name or username.";
      }

      if (!form.email.trim()) {
        nextErrors.email = "Enter your email address.";
      }

      if (!form.password) {
        nextErrors.password = "Create a password.";
      } else if (form.password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters.";
      }

      if (!form.confirmPassword) {
        nextErrors.confirmPassword = "Confirm your password.";
      } else if (form.password !== form.confirmPassword) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }

      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        throw new Error("Please review the highlighted fields.");
      }

      await postJson("/auth/signup", {
        username: form.username,
        email: form.email,
        password: form.password,
      });
      setStatus("success");
      setMessage("Your account has been created. Check your inbox to verify your email.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Create account"
      title="Welcome to Allantech"
      subtitle="Sign up to continue. We will send a verification link to your email before you sign in."
      stats={[
        { value: "Verified", label: "Email required before login" },
        { value: "Secure", label: "Passwords are hashed" },
        { value: "Fast", label: "Simple setup flow" },
      ]}
      aside={
        <p>
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      }
    >
      <form className="stack" onSubmit={handleSubmit}>
        <div className="content-intro">
          <h2>Create your account</h2>
          <p>Use a valid email address so you can verify your account.</p>
        </div>

        <FormField
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Allan"
          autoComplete="username"
          icon={<UserIcon className="field-svg" />}
          error={errors.username}
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="allan@example.com"
          autoComplete="email"
          icon={<MailIcon className="field-svg" />}
          error={errors.email}
        />

        <PasswordField
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          icon={<LockIcon className="field-svg" />}
          hint="Use at least 8 characters."
          error={errors.password}
        />

        <PasswordField
          label="Confirm password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat your password"
          autoComplete="new-password"
          icon={<LockIcon className="field-svg" />}
          hint={confirmPasswordHint}
          error={errors.confirmPassword}
        />

        {showPasswordMatchHint && !errors.confirmPassword ? (
          <p className={`match-hint ${passwordsMatch ? "match" : "mismatch"}`}>
            {confirmPasswordHint}
          </p>
        ) : null}

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <StatusMessage type={status} message={message} />
    </AuthShell>
  );
}
