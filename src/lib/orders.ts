import "server-only";

import { randomBytes } from "node:crypto";
import { revalidateTag } from "next/cache";
import { ApiError } from "@/lib/api";
import { getActiveCart } from "@/lib/cart";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import type { checkoutSchema } from "@/lib/validation";
import type { z } from "zod";

export async function createDemoOrder(
  input: z.infer<typeof checkoutSchema>,
) {
  const [cart, user] = await Promise.all([getActiveCart(), getCurrentUser()]);
  if (cart.items.length === 0) throw new ApiError("Your cart is empty.", 400);

  const orderNumber = `MS-${Date.now().toString(36).toUpperCase()}-${randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;
  const subtotalCents = cart.items.reduce(
    (subtotal, item) => subtotal + item.product.priceCents * item.quantity,
    0,
  );

  const order = await prisma.$transaction(async (transaction) => {
    for (const item of cart.items) {
      const reservation = await transaction.product.updateMany({
        where: {
          id: item.productId,
          active: true,
          stock: { gte: item.quantity },
        },
        data: { stock: { decrement: item.quantity } },
      });

      if (reservation.count !== 1) {
        throw new ApiError(
          `${item.product.name} no longer has enough stock. Please update your cart.`,
          409,
        );
      }
    }

    const order = await transaction.order.create({
      data: {
        orderNumber,
        userId: user?.id,
        email: input.email.toLowerCase(),
        customerName: input.customerName,
        addressLine1: input.addressLine1,
        addressLine2: input.addressLine2 || null,
        city: input.city,
        region: input.region,
        postalCode: input.postalCode,
        country: input.country,
        subtotalCents,
        totalCents: subtotalCents,
        paymentMethod: "DEMO",
        paymentStatus: "NOT_CHARGED",
        status: "PLACED",
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            sku: item.product.sku,
            name: item.product.name,
            unitPriceCents: item.product.priceCents,
            quantity: item.quantity,
          })),
        },
      },
      select: {
        id: true,
        orderNumber: true,
        totalCents: true,
        status: true,
        paymentStatus: true,
        createdAt: true,
      },
    });

    await transaction.cartItem.deleteMany({ where: { cartId: cart.id } });
    return order;
  });

  revalidateTag("catalog", "max");
  return order;
}

export async function getCurrentUserOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
}
