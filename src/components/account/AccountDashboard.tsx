"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/hooks/useCart";
import Container from "@/components/ui/Container";
import { announceAuthStateChanged } from "@/lib/auth-events";

type User = { id: string; name: string; email: string; role: string };

function isUser(value: unknown): value is User {
  return (
    value !== null &&
    typeof value === "object" &&
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "role" in value &&
    typeof value.role === "string"
  );
}

export default function AccountDashboard() {
  const router = useRouter();
  const { refresh } = useCart();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Your account could not be loaded.");
        const body: unknown = await response.json();
        if (body && typeof body === "object" && "user" in body && isUser(body.user)) {
          setUser(body.user);
        }
      })
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : "Your account could not be loaded.");
      })
      .finally(() => setLoading(false));
  }, []);

  async function signOut() {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        setError("Sign out could not be completed. Please try again.");
        return;
      }
      announceAuthStateChanged();
      await refresh().catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : "The cart could not be refreshed.");
      });
      router.refresh();
      router.push("/");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign out could not be completed.");
    }
  }

  return (
    <Container>
      {loading ? (
        <p>Loading your account…</p>
      ) : user ? (
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-[#087b8c]">My Store account</p>
          <h1 className="mt-2 text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="mt-2 text-slate-600">{user.email}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="rounded-md bg-[#075367] px-4 py-2.5 font-semibold text-white" href="/account/orders">View order history</Link>
            {user.role === "ADMIN" && <Link className="rounded-md border border-[#075367] px-4 py-2.5 font-semibold text-[#075367]" href="/admin">Admin dashboard</Link>}
            <button className="rounded-md border border-slate-300 px-4 py-2.5 font-semibold" onClick={signOut} type="button">Sign out</button>
          </div>
        </section>
      ) : (
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <h1 className="text-3xl font-bold">Your account</h1>
          <p className="mt-3 text-slate-600">Sign in to view your orders and manage your account.</p>
          <div className="mt-6 flex gap-3">
            <Link className="rounded-md bg-[#075367] px-4 py-2.5 font-semibold text-white" href="/login">Sign in</Link>
            <Link className="rounded-md border border-[#075367] px-4 py-2.5 font-semibold text-[#075367]" href="/register">Create account</Link>
          </div>
        </section>
      )}
      {error && <p aria-live="polite" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    </Container>
  );
}
