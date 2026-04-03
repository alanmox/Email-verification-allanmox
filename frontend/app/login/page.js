"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import AuthShell from "../../components/AuthShell";
import FormField from "../../components/FormField";
import PasswordField from "../../components/PasswordField";
import StatusMessage from "../../components/StatusMessage";
import { LockIcon, MailIcon } from "../../components/Icons";
import { postJson } from "../../lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("info");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setErrors({});

    try {
      const nextErrors = {};

      if (!form.email.trim()) {
        nextErrors.email = "Enter your email address.";
      }

      if (!form.password) {
        nextErrors.password = "Enter your password.";
      }

      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        throw new Error("Please review the highlighted fields.");
      }

      const response = await postJson("/auth/login", form);
      setStatus("success");
      setMessage("You are signed in successfully.");
      const username = response?.data?.user?.username || "friend";
      router.push(`/welcome?name=${encodeURIComponent(username)}`);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Account access"
      title="Sign in to Allantech"
      subtitle="Use your verified email address and password to access your account."
      stats={[
        { value: "JWT", label: "Issued after login" },
        { value: "Email", label: "Verification enforced" },
        { value: "Protected", label: "Password reset available" },
      ]}
      aside={
        <>
          <p>
            Need an account? <Link href="/signup">Sign up</Link>
          </p>
          <p>
            Forgot your password? <Link href="/forgot-password">Reset it</Link>
          </p>
        </>
      }
    >
      <form className="stack" onSubmit={handleSubmit}>
        <div className="content-intro">
          <h2>Welcome back</h2>
          <p>Sign in with the account you verified by email.</p>
        </div>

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
          placeholder="Enter your password"
          autoComplete="current-password"
          icon={<LockIcon className="field-svg" />}
          error={errors.password}
        />

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <StatusMessage type={status} message={message} />
    </AuthShell>
  );
}
