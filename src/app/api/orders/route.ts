import { connection, NextResponse } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { getCurrentUserOrders } from "@/lib/orders";

export async function GET() {
  await connection();
  try {
    const user = await getCurrentUser();
    if (!user) throw new ApiError("Sign in to view your orders.", 401);
    return NextResponse.json({ orders: await getCurrentUserOrders(user.id) });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
