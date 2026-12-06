import { connection } from "next/server";
import { addCartItem, clearCart, getCartDTO } from "@/lib/cart";
import {
  apiErrorResponse,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { enforceRateLimit } from "@/lib/rate-limit";
import { addCartItemSchema } from "@/lib/validation";

export async function GET() {
  await connection();
  try {
    return privateJson(await getCartDTO());
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "cart-write", 90, 60);
    const input = await readJson(request, addCartItemSchema);
    return privateJson(await addCartItem(input), { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "cart-write", 90, 60);
    return privateJson(await clearCart());
  } catch (error) {
    return apiErrorResponse(error);
  }
}
