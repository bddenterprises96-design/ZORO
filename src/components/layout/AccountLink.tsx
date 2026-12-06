"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AUTH_STATE_CHANGED_EVENT } from "@/lib/auth-events";

type AuthStatus = "loading" | "authenticated" | "anonymous" | "unavailable";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export default function AccountLink() {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setStatus("loading");

    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Account status request failed with HTTP ${response.status}.`);
      }

      const body: unknown = await response.json();
      if (
        !isRecord(body) ||
        !("user" in body) ||
        (body.user !== null &&
          (!isRecord(body.user) || typeof body.user.id !== "string"))
      ) {
        throw new Error("Account status response was invalid.");
      }

      if (currentRequestId === requestId.current) {
        setStatus(body.user ? "authenticated" : "anonymous");
      }
    } catch (error) {
      console.error("Could not load account status.", error);
      if (currentRequestId === requestId.current) {
        setStatus("unavailable");
      }
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(refresh);
    window.addEventListener(AUTH_STATE_CHANGED_EVENT, refresh);

    return () => {
      requestId.current += 1;
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, refresh);
    };
  }, [refresh]);

  const label =
    status === "authenticated"
      ? "My account"
      : status === "anonymous"
        ? "Sign in"
        : "Account";

  return (
    <Link
      aria-label={label}
      className="whitespace-nowrap hover:text-[#087b8c]"
      href="/account"
    >
      {label}
    </Link>
  );
}
