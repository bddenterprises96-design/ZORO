import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import { apiErrorResponse, ApiError, readJson } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { orderStatusSchema } from "@/lib/validation";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    const { id } = await context.params;
    const input = await readJson(request, orderStatusSchema);
    const order = await prisma.$transaction(async (transaction) => {
      const current = await transaction.order.findUnique({
        where: { id },
        include: { items: { select: { productId: true, quantity: true } } },
      });
      if (!current) throw new ApiError("Order not found.", 404);
      if (current.status === "CANCELED" && input.status !== "CANCELED") {
        throw new ApiError("A canceled order cannot be reopened.", 409);
      }
      if (current.status === "SHIPPED" && input.status === "CANCELED") {
        throw new ApiError("A shipped order cannot be canceled.", 409);
      }

      if (input.status === "CANCELED" && current.status !== "CANCELED") {
        for (const item of current.items) {
          if (item.productId) {
            await transaction.product.update({
              where: { id: item.productId },
              data: { stock: { increment: item.quantity } },
            });
          }
        }
      }

      return transaction.order.update({
        where: { id },
        data: { status: input.status },
        select: { id: true, orderNumber: true, status: true },
      });
    });
    if (input.status === "CANCELED") revalidateTag("catalog", "max");
    return NextResponse.json({ order });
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
