import { NextResponse } from "next/server";
import { apiErrorResponse, readJson } from "@/lib/api";
import { removeCartItem, updateCartItem } from "@/lib/cart";
import { updateCartItemSchema } from "@/lib/validation";

type RouteContext = { params: Promise<{ productId: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { productId } = await context.params;
    const { quantity } = await readJson(request, updateCartItemSchema);
    return NextResponse.json(await updateCartItem(productId, quantity));
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { productId } = await context.params;
    return NextResponse.json(await removeCartItem(productId));
  } catch (error) {
    return apiErrorResponse(error);
  }
}
