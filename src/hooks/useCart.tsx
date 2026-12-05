"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItemDTO = {
  product: {
    id: string;
    sku: string;
    slug: string;
    name: string;
    description: string;
    brand: string;
    price: number;
    priceCents: number;
    image: string;
    stock: number;
    categorySlug: string;
    categoryName: string;
  };
  quantity: number;
  lineTotalCents: number;
};

export type CartDTO = {
  items: CartItemDTO[];
  itemCount: number;
  subtotalCents: number;
};

type CartContextValue = CartDTO & {
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  addItem: (productSlug: string, quantity?: number) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

async function getError(response: Response) {
  const body: unknown = await response.json().catch(() => null);
  if (
    body &&
    typeof body === "object" &&
    "error" in body &&
    typeof body.error === "string"
  ) {
    return body.error;
  }
  return "The cart could not be updated. Please try again.";
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartDTO>({
    items: [],
    itemCount: 0,
    subtotalCents: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const response = await fetch("/api/cart", { cache: "no-store" });
    if (!response.ok) throw new Error(await getError(response));
    setCart((await response.json()) as CartDTO);
    setError(null);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve()
      .then(refresh)
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "The cart could not be loaded.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refresh]);

  const addItem = useCallback(async (productSlug: string, quantity = 1) => {
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productSlug, quantity }),
    });
    if (!response.ok) throw new Error(await getError(response));
    setCart((await response.json()) as CartDTO);
    setError(null);
  }, []);

  const value = useMemo(
    () => ({ ...cart, loading, error, refresh, addItem }),
    [cart, loading, error, refresh, addItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider.");
  return context;
}
