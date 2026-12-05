"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";

export default function AddToCartButton({
  productSlug,
  disabled = false,
}: {
  productSlug: string;
  disabled?: boolean;
}) {
  const { addItem } = useCart();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleAdd() {
    setPending(true);
    setMessage("");
    try {
      await addItem(productSlug);
      setMessage("Added to cart");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not add this item.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <button
        className="w-full rounded-md bg-[#075367] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#087b8c] disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled || pending}
        onClick={handleAdd}
        type="button"
      >
        {pending ? "Adding..." : disabled ? "Out of stock" : "Add to cart"}
      </button>
      <p aria-live="polite" className="mt-1 min-h-4 text-xs text-slate-600">
        {message}
      </p>
    </div>
  );
}
