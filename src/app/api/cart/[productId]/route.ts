import {
  apiErrorResponse,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { removeCartItem, updateCartItem } from "@/lib/cart";
import { enforceRateLimit } from "@/lib/rate-limit";
import { updateCartItemSchema } from "@/lib/validation";

type RouteContext = { params: Promise<{ productId: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "cart-write", 90, 60);
    const { productId } = await context.params;
    const { quantity } = await readJson(request, updateCartItemSchema);
    return privateJson(await updateCartItem(productId, quantity));
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "cart-write", 90, 60);
    const { productId } = await context.params;
    return privateJson(await removeCartItem(productId));
  } catch (error) {
    return apiErrorResponse(error);
  }
}
