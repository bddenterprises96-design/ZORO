"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        setError(
          body && typeof body === "object" && "error" in body && typeof body.error === "string"
            ? body.error
            : "Your message could not be sent.",
        );
        return;
      }

      setMessage("Thanks for reaching out. Your message has been received.");
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your message could not be sent.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mt-6 grid max-w-xl gap-5" onSubmit={submit}>
      <Input autoComplete="name" label="Name" name="name" required />
      <Input autoComplete="email" label="Email" name="email" required type="email" />
      <Input label="Subject" name="subject" required />
      <label className="grid gap-2 text-sm font-medium">
        Message
        <textarea className="min-h-36 rounded-lg border border-slate-300 px-4 py-3" minLength={10} name="message" required />
      </label>
      {message && <p aria-live="polite" className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
      {error && <p aria-live="polite" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <button className="w-fit rounded-md bg-[#075367] px-5 py-3 font-bold text-white hover:bg-[#087b8c] disabled:opacity-60" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
      <p className="text-xs text-slate-500">Your message is saved securely for our support team. No email delivery service is configured yet.</p>
    </form>
  );
}
