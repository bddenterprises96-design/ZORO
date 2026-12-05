"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

export default function CartView() {
  const { items, itemCount, subtotalCents, loading, error, refresh } = useCart();
  const [actionError, setActionError] = useState("");

  async function changeItem(productId: string, method: "PATCH" | "DELETE", quantity?: number) {
    setActionError("");
    try {
      const response = await fetch(`/api/cart/${encodeURIComponent(productId)}`, {
        method,
        headers: method === "PATCH" ? { "Content-Type": "application/json" } : undefined,
        body: method === "PATCH" ? JSON.stringify({ quantity }) : undefined,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setActionError(
          body && typeof body === "object" && "error" in body && typeof body.error === "string"
            ? body.error
            : "Your cart could not be updated.",
        );
        return;
      }

      await refresh();
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Your cart could not be updated.");
    }
  }

  if (loading) return <p className="py-12 text-slate-600">Loading your cart…</p>;

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        {error}
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <section>
        {actionError && (
          <p aria-live="polite" className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-800">
            {actionError}
          </p>
        )}
        {items.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-700">Your cart is empty.</p>
            <Link className="mt-4 inline-block font-bold text-[#087b8c]" href="/products">
              Browse products
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {items.map(({ product, quantity, lineTotalCents }) => (
              <li className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center" key={product.id}>
                <Link className="relative h-24 w-24 shrink-0 bg-slate-50" href={`/product/${product.slug}`}>
                  <Image alt={product.name} className="object-contain p-2" fill sizes="96px" src={product.image} />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link className="font-semibold text-slate-900 hover:text-[#087b8c]" href={`/product/${product.slug}`}>
                    {product.name}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500">SKU: {product.sku}</p>
                  <p className="mt-2 text-sm font-bold text-[#075367]">{formatPrice(product.price)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div aria-label={`Quantity for ${product.name}`} className="flex items-center gap-2">
                    <button
                      aria-label={`Decrease ${product.name} quantity`}
                      className="h-8 w-8 rounded border border-slate-300 disabled:opacity-40"
                      disabled={quantity <= 1}
                      onClick={() => void changeItem(product.id, "PATCH", quantity - 1)}
                      type="button"
                    >-</button>
                    <span className="min-w-5 text-center text-sm">{quantity}</span>
                    <button
                      aria-label={`Increase ${product.name} quantity`}
                      className="h-8 w-8 rounded border border-slate-300 disabled:opacity-40"
                      disabled={quantity >= product.stock}
                      onClick={() => void changeItem(product.id, "PATCH", quantity + 1)}
                      type="button"
                    >+</button>
                  </div>
                  <p className="w-20 text-right text-sm font-semibold">{formatPrice(lineTotalCents / 100)}</p>
                  <button
                    aria-label={`Remove ${product.name}`}
                    className="text-sm text-slate-500 underline hover:text-red-700"
                    onClick={() => void changeItem(product.id, "DELETE")}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-bold">Order summary</h2>
        <div className="mt-4 flex justify-between text-sm text-slate-600">
          <span>Items ({itemCount})</span><span>{formatPrice(subtotalCents / 100)}</span>
        </div>
        <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 font-bold">
          <span>Subtotal</span><span>{formatPrice(subtotalCents / 100)}</span>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-500">Shipping and applicable taxes are not included in this demo.</p>
        <Link
          aria-disabled={items.length === 0}
          className={`mt-5 block rounded-md px-4 py-3 text-center text-sm font-bold text-white ${items.length ? "bg-[#075367] hover:bg-[#087b8c]" : "pointer-events-none bg-slate-400"}`}
          href="/checkout"
        >
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
}
