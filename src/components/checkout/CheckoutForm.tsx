"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import Container from "@/components/ui/Container";
import Input from "@/components/ui/Input";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

type OrderConfirmation = {
  orderNumber: string;
  totalCents: number;
};

export default function CheckoutForm() {
  const { items, subtotalCents, loading, error: cartError, refresh } = useCart();
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setFormError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        setFormError(
          body && typeof body === "object" && "error" in body && typeof body.error === "string"
            ? body.error
            : "Your order could not be placed.",
        );
        return;
      }

      if (
        !body ||
        typeof body !== "object" ||
        !("order" in body) ||
        !body.order ||
        typeof body.order !== "object" ||
        !("orderNumber" in body.order) ||
        typeof body.order.orderNumber !== "string" ||
        !("totalCents" in body.order) ||
        typeof body.order.totalCents !== "number"
      ) {
        setFormError("The order was submitted, but its confirmation could not be loaded. Check your account orders.");
        return;
      }

      setConfirmation({
        orderNumber: body.order.orderNumber,
        totalCents: body.order.totalCents,
      });
      await refresh();
    } catch (cause) {
      setFormError(cause instanceof Error ? cause.message : "Your order could not be placed.");
    } finally {
      setPending(false);
    }
  }

  if (confirmation) {
    return (
      <Container>
        <section className="mx-auto max-w-2xl rounded-lg border border-emerald-200 bg-white p-8">
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Demo order placed</p>
          <h1 className="mt-2 text-3xl font-bold">Thank you for your order</h1>
          <p className="mt-4 text-slate-600">Order number: <strong>{confirmation.orderNumber}</strong></p>
          <p className="mt-2 text-slate-600">Order total: <strong>{formatPrice(confirmation.totalCents / 100)}</strong></p>
          <p className="mt-4 rounded-md bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            This demo does not process payments. No payment information was requested or collected.
          </p>
          <Link className="mt-6 inline-block font-bold text-[#087b8c] underline" href="/products">Continue shopping</Link>
        </section>
      </Container>
    );
  }

  if (loading) return <Container><p>Loading checkout…</p></Container>;
  if (cartError) return <Container><p className="text-red-700">{cartError}</p></Container>;
  if (items.length === 0) {
    return (
      <Container>
        <div className="rounded-lg border border-slate-200 bg-white p-8">
          <p>Your cart is empty.</p>
          <Link className="mt-3 inline-block font-bold text-[#087b8c]" href="/products">Browse products</Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <form className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6" onSubmit={submit}>
          <h1 className="text-2xl font-bold">Shipping details</h1>
          <Input autoComplete="name" label="Full name" name="customerName" required />
          <Input autoComplete="email" label="Email address" name="email" required type="email" />
          <Input autoComplete="address-line1" label="Address line 1" name="addressLine1" required />
          <Input autoComplete="address-line2" label="Address line 2 (optional)" name="addressLine2" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input autoComplete="address-level2" label="City" name="city" required />
            <Input autoComplete="address-level1" label="State / region" name="region" required />
            <Input autoComplete="postal-code" label="Postal code" name="postalCode" required />
            <Input autoComplete="country" defaultValue="US" label="Country code" maxLength={2} name="country" required />
          </div>
          <p className="rounded-md bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            Demo checkout only: this creates an order record and reserves stock. It does not charge a payment method.
          </p>
          {formError && <p aria-live="polite" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{formError}</p>}
          <button className="rounded-md bg-[#075367] px-5 py-3 font-bold text-white hover:bg-[#087b8c] disabled:opacity-60" disabled={pending}>
            {pending ? "Placing order…" : "Place demo order"}
          </button>
        </form>
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold">Order summary</h2>
          <p className="mt-4 text-sm text-slate-600">{items.length} line item(s)</p>
          <p className="mt-4 flex justify-between border-t border-slate-200 pt-4 font-bold">
            <span>Order total</span><span>{formatPrice(subtotalCents / 100)}</span>
          </p>
        </aside>
      </div>
    </Container>
  );
}
