import { connection } from "next/server";
import { apiErrorResponse, ApiError, privateJson } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    const prisma = await getPrisma();
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return privateJson({ orders });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
