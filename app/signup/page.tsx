"use client";

import { FormEvent, useState } from "react";
import styles from "./signup.module.css";

interface SignupSuccessResponse {
  ok: true;
  user: {
    name: string;
    email: string;
  };
}

interface SignupErrorResponse {
  ok: false;
  error: string;
}

type SignupResponse = SignupSuccessResponse | SignupErrorResponse;

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setConfirmation(null);
    setError(null);

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const rawText = await response.text();
      let data: SignupResponse | null = null;
      try {
        data = JSON.parse(rawText) as SignupResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        const message =
          (data && !data.ok && data.error) ||
          rawText ||
          `Signup failed with status ${response.status}.`;
        setError(message);
        return;
      }

      setConfirmation(`Account created for ${data.user.email}`);
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Network error while signing up.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <h1 className={styles.title}>Create your account</h1>
        <p className={styles.subtitle}>
          Enter your details below to register a demo account.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.field}>
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ada Lovelace"
              required
            />
          </label>

          <label className={styles.field}>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ada@example.com"
              required
            />
          </label>

          <label className={styles.field}>
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              minLength={8}
              required
            />
          </label>

          <button
            type="submit"
            className={styles.button}
            disabled={submitting}
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        {confirmation && (
          <p role="status" className={styles.success}>
            {confirmation}
          </p>
        )}

        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}
      </section>
    </main>
  );
}
