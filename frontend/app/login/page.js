"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import AuthShell from "../../components/AuthShell";
import FormField from "../../components/FormField";
import PasswordField from "../../components/PasswordField";
import StatusMessage from "../../components/StatusMessage";
import { ArrowLeftIcon, LockIcon, MailIcon } from "../../components/Icons";
import { postJson } from "../../lib/api";

const RESEND_COOLDOWN_SECONDS = 30;

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState("credentials");
  const [form, setForm] = useState({ email: "", password: "", code: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("info");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (!resendCooldown) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setResendCooldown((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [resendCooldown]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const storeSession = (response) => {
    if (typeof window === "undefined") {
      return;
    }

    const token = response?.data?.token;
    const user = response?.data?.user;

    if (token) {
      window.localStorage.setItem("allantech_token", token);
    }

    if (user) {
      window.localStorage.setItem("allantech_user", JSON.stringify(user));
    }
  };

  const handleCredentialsSubmit = async (event) => {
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

      const response = await postJson("/auth/login", {
        email: form.email,
        password: form.password,
      });

      setForm((current) => ({
        ...current,
        email: response?.data?.email || current.email.trim().toLowerCase(),
        code: "",
      }));
      setStep("code");
      setStatus("info");
      setMessage(response.message);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCodeSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setErrors({});

    try {
      const nextErrors = {};

      if (!form.code.trim()) {
        nextErrors.code = "Enter the verification code sent to your email.";
      } else if (form.code.trim().length < 8) {
        nextErrors.code = "Verification code must be at least 8 characters.";
      }

      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        throw new Error("Please review the highlighted fields.");
      }

      const response = await postJson("/auth/login/verify-code", {
        email: form.email,
        code: form.code.trim().toUpperCase(),
      });

      storeSession(response);
      setStatus("success");
      setMessage("Verification successful. Redirecting you into the app.");
      const username = response?.data?.user?.username || "friend";
      router.push(`/welcome?name=${encodeURIComponent(username)}`);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setResending(true);
    setMessage("");
    setErrors({});

    try {
      const response = await postJson("/auth/login/resend-code", {
        email: form.email,
      });

      setStatus("info");
      setMessage(response.message);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      setForm((current) => ({ ...current, code: "" }));
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    } finally {
      setResending(false);
    }
  };

  const handleBackToCredentials = () => {
    setStep("credentials");
    setMessage("");
    setErrors({});
    setStatus("info");
    setForm((current) => ({ ...current, code: "" }));
    setResendCooldown(0);
  };

  return (
    <AuthShell
      eyebrow="Account access"
      title="Sign in to Allantech"
      subtitle="Use your verified email address, password, and email verification code to access your account."
      stats={[
        { value: "2-Step", label: "Password plus email code" },
        { value: "5 Min", label: "Code expiry window" },
        { value: "8 Chars", label: "Minimum code length" },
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
      {step === "credentials" ? (
        <form className="stack" onSubmit={handleCredentialsSubmit}>
          <div className="content-intro">
            <h2>Welcome back</h2>
            <p>Enter your email and password to receive your sign-in code.</p>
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
            {loading ? "Sending code..." : "Continue"}
          </button>
        </form>
      ) : (
        <form className="stack" onSubmit={handleCodeSubmit}>
          <button
            className="text-button"
            onClick={handleBackToCredentials}
            type="button"
          >
            <ArrowLeftIcon className="field-svg" />
            Back
          </button>

          <div className="content-intro">
            <h2>Enter your verification code</h2>
            <p>
              We sent a code to <strong>{form.email}</strong>. Enter it below to
              complete your sign in.
            </p>
          </div>

          <FormField
            label="Verification code"
            name="code"
            type="text"
            value={form.code}
            onChange={handleChange}
            placeholder="AB12CD34"
            autoComplete="one-time-code"
            icon={<MailIcon className="field-svg" />}
            hint="Codes expire after 5 minutes and are removed after successful use."
            error={errors.code}
          />

          <button className="primary-button" disabled={loading} type="submit">
            {loading ? "Verifying..." : "Verify and sign in"}
          </button>

          <button
            className="secondary-button"
            disabled={resending || resendCooldown > 0}
            onClick={handleResendCode}
            type="button"
          >
            {resending
              ? "Resending..."
              : resendCooldown > 0
                ? `Resend in ${resendCooldown}s`
                : "Resend code"}
          </button>
        </form>
      )}

      <StatusMessage type={status} message={message} />
    </AuthShell>
  );
}
