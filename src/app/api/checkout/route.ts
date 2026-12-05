import { NextResponse } from "next/server";
import { apiErrorResponse, readJson } from "@/lib/api";
import { createDemoOrder } from "@/lib/orders";
import { checkoutSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const input = await readJson(request, checkoutSchema);
    const order = await createDemoOrder(input);
    return NextResponse.json(
      {
        order,
        message: "Order placed in demo mode. No payment was collected.",
      },
      { status: 201 },
    );
  } catch (error) {
    return apiErrorResponse(error);
  }
}
