import { compare } from "bcryptjs";
import {
  apiErrorResponse,
  ApiError,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { attachGuestCartToUser } from "@/lib/cart";
import { createUserSession } from "@/lib/auth";
import { getPrisma } from "@/lib/db";
import { enforceRateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "auth-login", 10, 900);
    const input = await readJson(request, loginSchema);
    const prisma = await getPrisma();
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    if (!user || !(await compare(input.password, user.passwordHash))) {
      throw new ApiError("Email or password is incorrect.", 401);
    }

    await createUserSession(user.id);
    await attachGuestCartToUser(user.id);
    return privateJson({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
