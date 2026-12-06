import { Prisma } from "@prisma/client";
import {
  apiErrorResponse,
  ApiError,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/db";
import { orderStatusSchema } from "@/lib/validation";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    assertSameOrigin(request);
    const { id } = await context.params;
    const input = await readJson(request, orderStatusSchema);
    const prisma = await getPrisma();
    const order = await prisma.$transaction(async (transaction) => {
      const current = await transaction.order.findUnique({
        where: { id },
        include: { items: { select: { productId: true, quantity: true } } },
      });
      if (!current) throw new ApiError("Order not found.", 404);
      const allowedTransitions: Record<string, readonly string[]> = {
        PLACED: ["PROCESSING", "CANCELED"],
        PROCESSING: ["SHIPPED", "CANCELED"],
        SHIPPED: [],
        CANCELED: [],
      };
      if (
        current.status !== input.status &&
        !allowedTransitions[current.status]?.includes(input.status)
      ) {
        throw new ApiError("That order status transition is not allowed.", 409);
      }

      if (current.status === input.status) {
        return {
          id: current.id,
          orderNumber: current.orderNumber,
          status: current.status,
        };
      }

      const updated = await transaction.order.updateMany({
        where: { id, status: current.status },
        data: { status: input.status },
      });
      if (updated.count !== 1) {
        throw new ApiError("The order changed. Refresh and try again.", 409);
      }

      if (input.status === "CANCELED") {
        for (const item of current.items) {
          if (item.productId) {
            await transaction.product.update({
              where: { id: item.productId },
              data: { stock: { increment: item.quantity } },
            });
          }
        }
      }

      return {
        id: current.id,
        orderNumber: current.orderNumber,
        status: input.status,
      };
    });
    return privateJson({ order });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return apiErrorResponse(new ApiError("Order not found.", 404));
    }
    return apiErrorResponse(error);
  }
}
