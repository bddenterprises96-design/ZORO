import "server-only";

import type { Prisma } from "@prisma/client";
import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import { ApiError } from "@/lib/api";
import { getCurrentUser, hashToken } from "@/lib/auth";
import { getPrisma } from "@/lib/db";
import {
  MAX_CART_ITEM_QUANTITY,
  type addCartItemSchema,
} from "@/lib/validation";
import type { z } from "zod";

const CART_COOKIE = "my_store_cart";
const CART_COOKIE_AGE = 60 * 60 * 24 * 365;

async function mergeGuestCartItems(
  transaction: Prisma.TransactionClient,
  guestCartId: string,
  userCartId: string,
) {
  const guestItems = await transaction.cartItem.findMany({
    where: { cartId: guestCartId },
    include: { product: { select: { active: true, stock: true } } },
  });

  for (const item of guestItems) {
    if (!item.product.active || item.product.stock < 1) continue;

    const existing = await transaction.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: userCartId,
          productId: item.productId,
        },
      },
      select: { quantity: true },
    });
    const quantity = Math.min(
      item.product.stock,
      MAX_CART_ITEM_QUANTITY,
      (existing?.quantity ?? 0) + item.quantity,
    );

    await transaction.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: userCartId,
          productId: item.productId,
        },
      },
      update: { quantity },
      create: {
        cartId: userCartId,
        productId: item.productId,
        quantity,
      },
    });
  }
}

async function getOrCreateCartId() {
  const prisma = await getPrisma();
  const cookieStore = await cookies();
  const user = await getCurrentUser();
  const guestToken = cookieStore.get(CART_COOKIE)?.value;
  const guestCart = guestToken
    ? await prisma.cart.findUnique({
        where: { guestTokenHash: hashToken(guestToken) },
        select: { id: true },
      })
    : null;

  if (user) {
    const userCart = await prisma.cart.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });
    let cartId: string;

    if (!userCart && guestCart) {
      const cart = await prisma.cart.update({
        where: { id: guestCart.id },
        data: { userId: user.id, guestTokenHash: null },
        select: { id: true },
      });
      cartId = cart.id;
    } else {
      const cart =
        userCart ??
        (await prisma.cart.create({
          data: { userId: user.id },
          select: { id: true },
        }));
      cartId = cart.id;

      if (guestCart && guestCart.id !== cartId) {
        await prisma.$transaction(async (transaction) => {
          await mergeGuestCartItems(transaction, guestCart.id, cartId);
          await transaction.cart.delete({ where: { id: guestCart.id } });
        });
      }
    }

    if (guestToken) cookieStore.delete(CART_COOKIE);
    return cartId;
  }

  if (guestToken && guestCart) return guestCart.id;

  const token = randomBytes(32).toString("base64url");
  const cart = await prisma.cart.create({
    data: { guestTokenHash: hashToken(token) },
    select: { id: true },
  });

  cookieStore.set(CART_COOKIE, token, {
    httpOnly: true,
    maxAge: CART_COOKIE_AGE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return cart.id;
}

export async function attachGuestCartToUser(userId: string) {
  const cookieStore = await cookies();
  const guestToken = cookieStore.get(CART_COOKIE)?.value;
  if (!guestToken) return;

  const prisma = await getPrisma();
  const guestCart = await prisma.cart.findUnique({
    where: { guestTokenHash: hashToken(guestToken) },
    select: { id: true },
  });
  if (!guestCart) {
    cookieStore.delete(CART_COOKIE);
    return;
  }

  await prisma.$transaction(async (transaction) => {
    const userCart = await transaction.cart.findUnique({
      where: { userId },
      select: { id: true },
    });

    if (!userCart) {
      await transaction.cart.update({
        where: { id: guestCart.id },
        data: { userId, guestTokenHash: null },
      });
      return;
    }

    if (userCart.id !== guestCart.id) {
      await mergeGuestCartItems(transaction, guestCart.id, userCart.id);
      await transaction.cart.delete({ where: { id: guestCart.id } });
    }
  });

  cookieStore.delete(CART_COOKIE);
}

export async function getActiveCart() {
  const id = await getOrCreateCartId();
  const prisma = await getPrisma();
  const cart = await prisma.cart.findUnique({
    where: { id },
    include: {
      items: {
        include: {
          product: {
            include: { category: { select: { slug: true, name: true } } },
          },
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!cart) throw new ApiError("Your cart could not be loaded.", 500);
  return cart;
}

function toCartDTO(cart: Awaited<ReturnType<typeof getActiveCart>>) {
  const items = cart.items.map(({ product, quantity }) => ({
    product: {
      id: product.id,
      sku: product.sku,
      slug: product.slug,
      name: product.name,
      description: product.description,
      brand: product.brand,
      price: product.priceCents / 100,
      priceCents: product.priceCents,
      image: product.image,
      stock: product.stock,
      categorySlug: product.category.slug,
      categoryName: product.category.name,
    },
    quantity,
    lineTotalCents: product.priceCents * quantity,
  }));

  return {
    items,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    subtotalCents: items.reduce((subtotal, item) => subtotal + item.lineTotalCents, 0),
  };
}

export async function getCartDTO() {
  return toCartDTO(await getActiveCart());
}

export async function addCartItem(
  input: z.infer<typeof addCartItemSchema>,
) {
  const prisma = await getPrisma();
  const productLookup = input.productSlug
    ? { slug: input.productSlug }
    : input.sku
      ? { sku: input.sku }
      : null;
  if (!productLookup) throw new ApiError("A product slug or SKU is required.", 400);

  const product = await prisma.product.findFirst({
    where: {
      active: true,
      ...productLookup,
    },
    select: { id: true, stock: true },
  });

  if (!product) throw new ApiError("That product is no longer available.", 404);
  if (product.stock < input.quantity) {
    throw new ApiError("There is not enough stock to add that quantity.", 409);
  }

  const cartId = await getOrCreateCartId();
  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId, productId: product.id } },
    select: { quantity: true },
  });
  const quantity = (existing?.quantity ?? 0) + input.quantity;

  if (quantity > product.stock) {
    throw new ApiError("There is not enough stock for that cart quantity.", 409);
  }

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId, productId: product.id } },
    update: { quantity },
    create: { cartId, productId: product.id, quantity },
  });

  return getCartDTO();
}

export async function updateCartItem(productId: string, quantity: number) {
  const prisma = await getPrisma();
  const cartId = await getOrCreateCartId();
  const item = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId, productId } },
    include: { product: { select: { stock: true, active: true } } },
  });

  if (!item) throw new ApiError("That item is not in your cart.", 404);
  if (!item.product.active || quantity > item.product.stock) {
    throw new ApiError("The requested quantity is not available.", 409);
  }

  await prisma.cartItem.update({
    where: { id: item.id },
    data: { quantity },
  });

  return getCartDTO();
}

export async function removeCartItem(productId: string) {
  const prisma = await getPrisma();
  const cartId = await getOrCreateCartId();
  const result = await prisma.cartItem.deleteMany({
    where: { cartId, productId },
  });
  if (result.count === 0) throw new ApiError("That item is not in your cart.", 404);
  return getCartDTO();
}

export async function clearCart() {
  const prisma = await getPrisma();
  const cartId = await getOrCreateCartId();
  await prisma.cartItem.deleteMany({ where: { cartId } });
  return getCartDTO();
}
