"use client";

import { useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import { formatPrice } from "@/lib/utils";

type Order = {
  id: string;
  orderNumber: string;
  totalCents: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
  items: Array<{
    id: string;
    sku: string;
    name: string;
    unitPriceCents: number;
    quantity: number;
  }>;
};

export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/orders", { cache: "no-store" })
      .then(async (response) => {
        const body: unknown = await response.json();
        if (!response.ok) {
          const message =
            body && typeof body === "object" && "error" in body && typeof body.error === "string"
              ? body.error
              : "Order history could not be loaded.";
          throw new Error(message);
        }
        if (
          body &&
          typeof body === "object" &&
          "orders" in body &&
          Array.isArray(body.orders)
        ) {
          setOrders(body.orders as Order[]);
        }
      })
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : "Order history could not be loaded.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container>
      <h1 className="mb-6 text-3xl font-bold">Order history</h1>
      {loading ? <p>Loading orders…</p> : error ? (
        <p className="rounded-md bg-amber-50 p-4 text-amber-900">{error} <a className="underline" href="/login">Sign in</a></p>
      ) : orders.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">You haven’t placed any orders yet.</p>
      ) : (
        <div className="grid gap-5">
          {orders.map((order) => (
            <article className="rounded-lg border border-slate-200 bg-white p-5" key={order.id}>
              <div className="flex flex-wrap justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="font-bold">{order.orderNumber}</h2>
                  <p className="mt-1 text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{formatPrice(order.totalCents / 100)}</p>
                  <p className="mt-1 text-xs uppercase text-slate-500">{order.status} · {order.paymentStatus.replaceAll("_", " ")}</p>
                </div>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700">
                {order.items.map((item) => (
                  <li className="flex justify-between gap-3" key={item.id}>
                    <span>{item.name} <span className="text-slate-500">× {item.quantity}</span></span>
                    <span>{formatPrice((item.unitPriceCents * item.quantity) / 100)}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}
