"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Container from "@/components/ui/Container";
import { formatPrice } from "@/lib/utils";

type AdminProduct = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  priceCents: number;
  stock: number;
  active: boolean;
  category: { name: string; slug: string };
};

type AdminOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  status: string;
  paymentStatus: string;
  totalCents: number;
  createdAt: string;
};

async function responseError(response: Response) {
  const body: unknown = await response.json().catch(() => null);
  return body && typeof body === "object" && "error" in body && typeof body.error === "string"
    ? body.error
    : "The request could not be completed.";
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadData = useCallback(async () => {
    const [productResponse, orderResponse] = await Promise.all([
      fetch("/api/admin/products", { cache: "no-store" }),
      fetch("/api/admin/orders", { cache: "no-store" }),
    ]);

    if (!productResponse.ok) throw new Error(await responseError(productResponse));
    if (!orderResponse.ok) throw new Error(await responseError(orderResponse));

    const [productBody, orderBody]: [unknown, unknown] = await Promise.all([
      productResponse.json(),
      orderResponse.json(),
    ]);
    if (
      productBody && typeof productBody === "object" && "products" in productBody && Array.isArray(productBody.products) &&
      orderBody && typeof orderBody === "object" && "orders" in orderBody && Array.isArray(orderBody.orders)
    ) {
      setProducts(productBody.products as AdminProduct[]);
      setOrders(orderBody.orders as AdminOrder[]);
    } else {
      throw new Error("The dashboard returned an invalid response.");
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve()
      .then(loadData)
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "The dashboard could not be loaded.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadData]);

  async function createProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        priceCents: Number(data.priceCents),
        stock: Number(data.stock),
        active: true,
      }),
    });

    if (!response.ok) {
      setError(await responseError(response));
      setPending(false);
      return;
    }
    form.reset();
    setNotice("Product added to the catalog.");
    await loadData();
    setPending(false);
  }

  async function changeOrderStatus(orderId: string, status: string) {
    setError("");
    const response = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      setError(await responseError(response));
      return;
    }
    await loadData();
  }

  async function deactivateProduct(product: AdminProduct) {
    setError("");
    const response = await fetch(`/api/admin/products/${encodeURIComponent(product.id)}`, { method: "DELETE" });
    if (!response.ok) {
      setError(await responseError(response));
      return;
    }
    await loadData();
  }

  return (
    <Container>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#087b8c]">Store operations</p>
        <h1 className="mt-2 text-3xl font-bold">Admin dashboard</h1>
      </div>
      {error && <p aria-live="polite" className="mb-5 rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {notice && <p aria-live="polite" className="mb-5 rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
      {loading ? <p>Loading dashboard…</p> : (
        <div className="grid gap-8">
          <section className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold">Add a product</h2>
            <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={createProduct}>
              <Input label="SKU" name="sku" required />
              <Input label="URL slug" name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" required />
              <Input label="Product name" name="name" required />
              <Input label="Brand" name="brand" required />
              <Input label="Price (cents)" min={1} name="priceCents" required type="number" />
              <Input label="Stock" min={0} name="stock" required type="number" />
              <Input label="Image path (e.g. /images/products/item.svg)" name="image" required />
              <Input label="Category slug" name="categorySlug" required />
              <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                Description
                <textarea className="min-h-24 rounded-md border border-slate-300 px-3 py-2" minLength={10} name="description" required />
              </label>
              <button className="w-fit rounded-md bg-[#075367] px-5 py-3 font-semibold text-white disabled:opacity-60" disabled={pending}>
                {pending ? "Saving…" : "Create product"}
              </button>
            </form>
          </section>

          <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-6">
            <div>
              <h2 className="text-xl font-bold">Newsletter signups</h2>
              <p className="mt-1 text-sm text-slate-600">
                Export addresses that explicitly consented to product updates. Automated emails are not enabled.
              </p>
            </div>
            <a
              className="rounded-md bg-[#075367] px-5 py-3 text-sm font-semibold text-white hover:bg-[#063f4e]"
              href="/api/admin/newsletter/export"
            >
              Download CSV
            </a>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Recent orders</h2>
            {orders.length === 0 ? <p className="text-sm text-slate-600">No orders have been placed.</p> : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead><tr className="border-b text-xs uppercase text-slate-500"><th className="py-3">Order</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr className="border-b last:border-0" key={order.id}>
                        <td className="py-3"><strong>{order.orderNumber}</strong><br /><span className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</span></td>
                        <td>{order.customerName}<br /><span className="text-xs text-slate-500">{order.email}</span></td>
                        <td>{formatPrice(order.totalCents / 100)}</td>
                        <td>{order.paymentStatus.replaceAll("_", " ")}</td>
                        <td>
                          <select aria-label={`Status for ${order.orderNumber}`} className="rounded border border-slate-300 px-2 py-1" onChange={(event) => void changeOrderStatus(order.id, event.target.value)} value={order.status}>
                            {order.status === "PLACED" && (
                              <>
                                <option value="PLACED" disabled>Placed</option>
                                <option value="PROCESSING">Processing</option>
                                <option value="CANCELED">Canceled</option>
                              </>
                            )}
                            {order.status === "PROCESSING" && (
                              <>
                                <option value="PROCESSING" disabled>Processing</option>
                                <option value="SHIPPED">Shipped</option>
                                <option value="CANCELED">Canceled</option>
                              </>
                            )}
                            {order.status === "SHIPPED" && (
                              <option value="SHIPPED" disabled>Shipped</option>
                            )}
                            {order.status === "CANCELED" && (
                              <option value="CANCELED" disabled>Canceled</option>
                            )}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Catalog</h2>
            <div className="divide-y divide-slate-200">
              {products.map((product) => (
                <div className="flex flex-wrap items-center justify-between gap-3 py-4" key={product.id}>
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{product.sku} · {product.category.name} · {product.stock} in stock</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold uppercase ${product.active ? "text-emerald-700" : "text-slate-500"}`}>{product.active ? "Active" : "Inactive"}</span>
                    {product.active && <button className="text-xs font-semibold text-red-700 underline" onClick={() => void deactivateProduct(product)} type="button">Deactivate</button>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </Container>
  );
}
