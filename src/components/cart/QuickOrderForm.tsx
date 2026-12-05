"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "@/hooks/useCart";
import Input from "@/components/ui/Input";

export default function QuickOrderForm() {
  const { refresh } = useCart();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setSuccess("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku: values.sku, quantity: Number(values.quantity) }),
      });

      if (!response.ok) {
        const body: unknown = await response.json().catch(() => null);
        setError(body && typeof body === "object" && "error" in body && typeof body.error === "string" ? body.error : "The item could not be added.");
        return;
      }

      form.reset();
      setSuccess("Item added to your cart.");
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The item could not be added.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mt-6 grid max-w-md gap-5 rounded-lg border border-slate-200 bg-white p-6" onSubmit={submit}>
      <Input label="Product SKU" name="sku" required />
      <Input label="Quantity" min={1} max={100} name="quantity" required type="number" defaultValue={1} />
      {error && <p aria-live="polite" className="text-sm text-red-700">{error}</p>}
      {success && <p aria-live="polite" className="text-sm text-emerald-700">{success}</p>}
      <button className="rounded-md bg-[#075367] px-5 py-3 font-bold text-white disabled:opacity-60" disabled={pending}>{pending ? "Adding…" : "Add item to cart"}</button>
    </form>
  );
}
