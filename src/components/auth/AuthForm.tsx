"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import { useCart } from "@/hooks/useCart";
import { announceAuthStateChanged } from "@/lib/auth-events";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const { refresh } = useCart();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const isRegister = mode === "register";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          body && typeof body === "object" && "error" in body && typeof body.error === "string"
            ? body.error
            : "Your request could not be completed.";
        setError(message);
        return;
      }

      announceAuthStateChanged();
      await refresh();
      router.push("/account");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your request could not be completed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={submit}>
      {isRegister && <Input autoComplete="name" label="Full name" name="name" required />}
      <Input autoComplete="email" label="Email address" name="email" required type="email" />
      <Input
        autoComplete={isRegister ? "new-password" : "current-password"}
        label="Password"
        minLength={isRegister ? 10 : 1}
        name="password"
        required
        type="password"
      />
      {isRegister && (
        <p className="-mt-3 text-xs text-slate-500">
          Use at least 10 characters, including uppercase, lowercase, and a number.
        </p>
      )}
      {error && <p aria-live="polite" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <button className="rounded-md bg-[#075367] px-5 py-3 font-bold text-white hover:bg-[#087b8c] disabled:opacity-60" disabled={pending}>
        {pending ? "Please wait…" : isRegister ? "Create account" : "Sign in"}
      </button>
      <p className="text-sm text-slate-600">
        {isRegister ? "Already have an account?" : "New to My Store?"}{" "}
        <Link className="font-semibold text-[#087b8c] underline" href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
