import {
  apiErrorResponse,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { createDemoOrder } from "@/lib/orders";
import { enforceRateLimit } from "@/lib/rate-limit";
import { checkoutSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "checkout", 5, 900);
    const input = await readJson(request, checkoutSchema);
    const order = await createDemoOrder(input);
    return privateJson(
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
