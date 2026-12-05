import { connection, NextResponse } from "next/server";
import { addCartItem, clearCart, getCartDTO } from "@/lib/cart";
import { apiErrorResponse, readJson } from "@/lib/api";
import { addCartItemSchema } from "@/lib/validation";

export async function GET() {
  await connection();
  try {
    return NextResponse.json(await getCartDTO());
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = await readJson(request, addCartItemSchema);
    return NextResponse.json(await addCartItem(input), { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE() {
  try {
    return NextResponse.json(await clearCart());
  } catch (error) {
    return apiErrorResponse(error);
  }
}
