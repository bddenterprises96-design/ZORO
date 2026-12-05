import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { apiErrorResponse, ApiError, readJson } from "@/lib/api";
import { attachGuestCartToUser } from "@/lib/cart";
import { createUserSession } from "@/lib/auth";
import { getPrisma } from "@/lib/db";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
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
    return NextResponse.json({ user }, { status: 201 });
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
