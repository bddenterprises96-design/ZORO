"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          result &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Your signup could not be saved. Please try again.";
        throw new Error(message);
      }

      if (
        !result ||
        typeof result !== "object" ||
        !("message" in result) ||
        typeof result.message !== "string"
      ) {
        throw new Error("The signup service returned an invalid response.");
      }

      setMessage(result.message);
      setEmail("");
      setConsent(false);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Your signup could not be saved. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mt-4 max-w-sm" onSubmit={submit}>
      <div className="flex">
        <label className="sr-only" htmlFor="footer-email">
          Email address
        </label>
        <input
          autoComplete="email"
          className="min-w-0 flex-1 rounded-l border border-white/20 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-[#087b8c]"
          id="footer-email"
          maxLength={254}
          name="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          required
          type="email"
          value={email}
        />
        <button
          className="rounded-r bg-[#60758f] px-4 text-xs font-bold text-white transition hover:bg-[#4b617b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending || !consent}
          type="submit"
        >
          {pending ? "Saving…" : "Sign up"}
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-white/70">
        <input
          checked={consent}
          className="mt-0.5 accent-[#087b8c]"
          name="consent"
          onChange={(event) => setConsent(event.target.checked)}
          required
          type="checkbox"
        />
        <span>
          I agree to receive product updates by email. My consent will be saved;
          automated newsletter emails are not enabled yet.
        </span>
      </label>
      {message && (
        <p aria-live="polite" className="mt-2 text-xs text-emerald-300" role="status">
          {message}
        </p>
      )}
      {error && (
        <p aria-live="assertive" className="mt-2 text-xs text-red-300" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
