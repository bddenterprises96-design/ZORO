import { apiErrorResponse, assertSameOrigin, privateJson } from "@/lib/api";
import { destroyUserSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await destroyUserSession();
    return privateJson({ success: true });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
