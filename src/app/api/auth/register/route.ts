import { hash } from "bcryptjs";
import { Prisma } from "@prisma/client";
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
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "auth-register", 5, 3600);
    const input = await readJson(request, registerSchema);
    const prisma = await getPrisma();
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        passwordHash: await hash(input.password, 12),
      },
      select: { id: true, name: true, email: true, role: true },
    });

    await createUserSession(user.id);
    await attachGuestCartToUser(user.id);
    return privateJson({ user }, { status: 201 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return apiErrorResponse(new ApiError("An account with that email already exists.", 409));
    }
    return apiErrorResponse(error);
  }
}
